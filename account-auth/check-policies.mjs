import { PGlite } from '@electric-sql/pglite';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const db=new PGlite();
await db.exec(`
create role anon;
create role authenticated;
create schema auth;
create schema storage;
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('test.uid',true),'')::uuid $$;
create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
create table storage.buckets(id text primary key,name text,public boolean,file_size_limit integer,allowed_mime_types text[]);
create table storage.objects(bucket_id text,name text,primary key(bucket_id,name));
alter table storage.objects enable row level security;
grant usage on schema auth,storage to anon,authenticated;
grant select,insert,update on storage.objects to anon,authenticated;
`);
const migration=fs.readdirSync('supabase/migrations')[0];
await db.exec(fs.readFileSync('supabase/migrations/'+migration,'utf8'));
const owner='00000000-0000-0000-0000-000000000001';
const other='00000000-0000-0000-0000-000000000002';
const reviewer='00000000-0000-0000-0000-000000000003';
const teacher='00000000-0000-0000-0000-000000000004';
for(const [id,role] of [[owner,'studio'],[other,'studio'],[reviewer,'dancer'],[teacher,'teacher']]){
 await db.query('insert into auth.users values($1,$2)',[id,JSON.stringify({imagin8_role:role,display_name:'Test',studio_name:'Dance Studio'})]);
}
await db.query('insert into imagin8_private.reviewers values($1)',[reviewer]);
async function as(id, role='authenticated'){
 await db.exec(`reset role; set role ${role};`);
 await db.query("select set_config('test.uid',$1,false)",[id]);
}
const proofs='imagin8-studio-proofs';
await as(owner);
await assert.rejects(db.query('insert into public.imagin8_studio_applications(user_id,proof_path) values($1,$2)',[owner,owner+'/proof']),/row-level/);
await db.query('insert into storage.objects values($1,$2)',[proofs,owner+'/proof']);
await db.query('insert into public.imagin8_studio_applications(user_id,proof_path) values($1,$2)',[owner,owner+'/proof']);
assert.equal((await db.query('select state from public.imagin8_studio_applications')).rows[0].state,'pending');
assert.equal((await db.query("update public.imagin8_studio_applications set state='approved' returning state")).rows.length,0);
assert.equal((await db.query("update storage.objects set name=name returning name")).rows.length,0);
await as(other);
assert.equal((await db.query('select * from storage.objects')).rows.length,0);
assert.equal((await db.query('select * from public.imagin8_studio_applications')).rows.length,0);
await assert.rejects(db.query('insert into storage.objects values($1,$2)',[proofs,owner+'/proof']),/row-level/);
await as(teacher);
await assert.rejects(db.query('insert into storage.objects values($1,$2)',[proofs,teacher+'/proof']),/row-level/);
await as('', 'anon');
assert.equal((await db.query('select * from storage.objects')).rows.length,0);
await as(reviewer);
assert.equal((await db.query('select * from storage.objects')).rows.length,1);
assert.equal((await db.query('select * from public.imagin8_profiles')).rows.length,2);
await db.query("update public.imagin8_studio_applications set state='approved' where user_id=$1",[owner]);
await as(owner);
assert.equal((await db.query('select state,reviewed_by from public.imagin8_studio_applications')).rows[0].state,'approved');
console.log('PASS: independent profiles, private proof, studio-only upload, proof required for submission, cross-user denial, immutable proof, reviewer-only approval.');
await db.close();
