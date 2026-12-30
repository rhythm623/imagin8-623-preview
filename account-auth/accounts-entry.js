import {createClient} from '@supabase/supabase-js';

const config = window.IMAGIN8_AUTH_CONFIG;
if (config) window.IMAGIN8Accounts = configure(config);

function configure({url, publishableKey}) {
 const client = createClient(url, publishableKey);
 const proof = client.storage.from('imagin8-studio-proofs');
 const profiles = client.from('imagin8_profiles');
 const applications = client.from('imagin8_studio_applications');
 const redirect = new URL('./', location.href).href;
 function checked(result) {
  if (result.error) throw result.error;
  return result.data;
 }
 return {
  async signUp(email, password, role, name, studioName) {
   return checked(await client.auth.signUp({email, password, options:{
    emailRedirectTo: redirect,
    data:{imagin8_role:role, display_name:name, studio_name:studioName}
   }}));
  },
  async signIn(email, password) {
   checked(await client.auth.signInWithPassword({email,password}));
   return this.current();
  },
  async current() {
   const {data:{session}} = await client.auth.getSession();
   if (!session) return null;
   const {user} = checked(await client.auth.getUser());
   const profile = checked(await profiles.select().eq('user_id',user.id).single());
   const application = profile.account_role === 'studio'
    ? checked(await applications.select('state').eq('user_id',user.id).maybeSingle()) : null;
   return {profile, application};
  },
  async signOut() { checked(await client.auth.signOut()); },
  onSignOut(callback) {
   client.auth.onAuthStateChange(event => {if (event === 'SIGNED_OUT') callback();});
  },
  async submitProof(file) {
   const account = await this.current();
   if (account?.profile.account_role !== 'studio' || account.application) throw new Error('This account cannot submit an application.');
   const userId = account.profile.user_id;
   const path = userId + '/proof';
   // A previous attempt may have uploaded successfully before the application was saved.
   const {data:existing} = await proof.info(path);
   if (!existing) {
    if (!file || file.size < 1 || file.size > 5 * 1024 * 1024 ||
      !['application/pdf','image/jpeg','image/png'].includes(file.type)) {
     throw new Error('Choose a PDF, JPEG, or PNG of up to 5 MB.');
    }
    checked(await proof.upload(path,file,{contentType:file.type,upsert:false}));
   }
   checked(await applications.insert({user_id:userId,proof_path:path}));
  },
  async isReviewer() { return checked(await client.rpc('imagin8_is_reviewer')); },
  async pending() {
   const rows = checked(await applications.select('user_id,proof_path').eq('state','pending'));
   const ids = rows.map(row => row.user_id);
   if (!ids.length) return [];
   const studios = checked(await profiles.select('user_id,display_name,studio_name').in('user_id',ids));
   return rows.map(row => ({...row,...studios.find(studio=>studio.user_id===row.user_id)}));
  },
  async review(userId,state) {
   checked(await applications.update({state}).eq('user_id',userId).eq('state','pending').select('state').single());
  },
  async proofLink(path) {
   return checked(await proof.createSignedUrl(path,60,{download:true})).signedUrl;
  }
 };
}
