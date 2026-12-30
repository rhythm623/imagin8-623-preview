/* Pure helpers shared by the browser UI and Node regression tests. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.IMAGIN8Studio=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const types=['Theme Generator','Music Finder','Choreography Inspiration','Costume Inspiration','Formation Generator','Creative Challenge','Show Builder','Note'];
const shapes=['Staggered rows','V shape','Circle','Diagonal','Two lines'];
const tokens=s=>new Set(String(s||'').toLowerCase().match(/[a-z0-9]+/g)||[]);
function chooseConcepts(ideas,direction,mood,mode,seen,random=Math.random){
 const terms=tokens(direction),m=tokens(mood);
 const scored=ideas.map(idea=>{let words=tokens(idea.join(' '));let hit=[...terms].filter(w=>w.length>2&&words.has(w)).length;let moodHit=[...m].filter(w=>words.has(w)).length;let fresh=seen.has(idea[0])?-20:0;let relevance=mode==='Surprise Me'?0:hit*10+moodHit*2;return {idea,score:fresh+relevance+random()}});
 scored.sort((a,b)=>b.score-a.score);
 return scored.slice(0,Math.min(3,ideas.length)).map(a=>a.idea);
}
const conceptPremises=[
 ['A Place to Belong','an outsider turns a borrowed space into a place of their own','identity belonging friendship'],
 ['First Light','a reluctant leader steps forward when everyone else hesitates','courage leadership hope'],
 ['The Unsent Letter','a message left unfinished becomes a conversation through movement','memory longing connection'],
 ['Borrowed Courage','one small act of bravery spreads from person to person','courage community strength'],
 ['After the Storm','a group rebuilds a familiar ritual after a sudden change','nature resilience renewal'],
 ['Rules in Reverse','a performer tests the rules until the whole group rewrites them','rebellion freedom power'],
 ['The Wrong Turn','an unexpected detour becomes the reason the journey matters','travel adventure discovery'],
 ['The Space Between','a pair learns to stay connected while moving in different directions','friendship distance love'],
 ['Small Wonders','a familiar object changes meaning each time it passes to someone new','wonder imagination curiosity'],
 ['Almost Home','a traveler recognizes home in an unexpected gesture','memory goodbye belonging'],
 ['A Different Beat','a dancer with a different rhythm draws others into a new pattern','identity groove teamwork hip hop'],
 ['Open Hands','a character gives up control and discovers what others can contribute','trust teamwork growth'],
 ['The Last Ticket','rivals must decide whether to share one remaining chance','ambition struggle generosity'],
 ['Weather Inside','a calm exterior gives way to an entirely different emotional landscape','storm anger healing'],
 ['Parallel Lines','two stories unfold side by side until they finally intersect','time partnership connection'],
 ['The Keepsake','a single gesture holds a memory that changes with each retelling','nostalgia memory love'],
 ['Missing Piece','the group makes room for someone whose absence changed everything','loss grief healing'],
 ['The Quiet Spark','a private idea gathers energy until it fills the room','hope creativity joy'],
 ['Beyond the Signal','a mistimed signal sends everyone in a different direction','technology time suspense'],
 ['New Footprints','a return to a familiar place reveals how much the traveler has changed','journey change transformation'],
 ['The Unexpected Guest','a newcomer disrupts a perfectly rehearsed celebration','playful joy surprise comedy'],
 ['Out of the Shadows','a rumor grows until someone interrupts it with a simple truth','mystery secrets darkness'],
 ['Hold the Line','a group faces the moment when persistence must become adaptation','determination strength struggle'],
 ['One Last Round','a familiar contest ends with a celebration of the shared effort','victory joy celebration'],
];
const conceptSettings=[
 ['at the Station','a station just before the last departure'],
 ['in the Archives','an archive full of half-remembered stories'],
 ['on the Rooftop','an open rooftop with a changing view'],
 ['at the Crossing','a crossing where paths repeatedly converge'],
 ['in the Courtyard','a courtyard between public and private spaces'],
 ['at the Waterline','a shoreline that changes with every wave'],
 ['in the Workshop','a workshop full of experiments in progress'],
 ['Under the Lanterns','a gathering lit by rows of lanterns'],
 ['in the Observatory','an observatory waiting for the sky to clear'],
 ['at the Night Market','a night market after the stalls start closing'],
 ['in the Empty Theater','an empty theater between performances'],
 ['on the Footbridge','a footbridge connecting two very different places'],
];
const conceptArcs=[
 ['Open in stillness; finish with a deliberate step into the light.','sparse opening with a gradual build','dramatic hope'],
 ['Open with one repeated gesture; finish with its meaning reversed.','a clear pulse with room for a sharp change','playful surprise'],
 ['Open in motion; finish by suspending the final impulse.','an urgent rhythm that drops to a quiet ending','intense suspense'],
 ['Open facing away; finish by meeting the audience directly.','restrained layers that bloom into an open texture','emotional strength'],
 ['Open with a sudden accent; finish by returning to the same position at half speed.','strong accents with a spacious breakdown','powerful dramatic'],
 ['Open with a small reach; finish with that reach filling the stage.','warm tones with an expanding dynamic range','uplifting hope'],
 ['Open with a deliberate stumble; finish by turning it into the signature phrase.','syncopated accents with a buoyant pocket','playful energetic'],
 ['Open with movement close to the body; end on an unfinished gesture.','a restrained pulse with an unresolved ending','mysterious suspense'],
];
const conceptMovement=[
 'Trade grounded weight shifts for sudden reaches',
 'Build a phrase from rebounds and clean pauses',
 'Repeat a gesture through three different levels',
 'Let a turn interrupt the phrase, then restart from a new facing',
 'Alternate sustained balance with quick changes of direction',
 'Layer footwork under a steady upper-body motif',
 'Use angular shapes that gradually soften',
 'Expand small hand gestures into full-body pathways',
 'Give each traveling phrase a clear stop and restart',
 'Build a call and response between two contrasting phrases',
];
const conceptPalettes=[
 'Copper and navy','Pearl and plum','Sage and charcoal','Ivory and rust',
 'Cobalt and silver','Amber and black','Mint and midnight blue','Crimson and sand',
 'Teal and cream','Ochre and violet','Rose and slate','Forest green and gold',
];
const conceptStaging=[
 ['Travel from a corner into center stage.','Split into diagonal lanes that converge at center.'],
 ['Trace a curved pathway with a pause at each end.','Pass movement around a circle in canon.'],
 ['Use a near point and a far point as recurring destinations.','Build two clusters that exchange positions.'],
 ['Let each change in facing expose a new side of the motif.','Shift from staggered rows to a shared facing in unison.'],
];

function generateConcepts({direction,mood,mode,size},recent,random=Math.random){
 const keywords=tokens(direction);
 const moodWords=tokens(mood);
 const pick=options=>options[Math.floor(random()*options.length)];
 const relevance=(words,query)=>[...tokens(words)].filter(word=>word.length>2&&query.has(word)).length;
 const premises=conceptPremises.map(premise=>({
  premise, score:random()*2+(mode==='Surprise Me'?0:relevance(premise.join(' '),keywords)),
 })).sort((a,b)=>b.score-a.score);
 const chooseArc=()=>mode==='Surprise Me'?pick(conceptArcs):
  conceptArcs.map(arc=>({arc,score:random()+relevance(arc[2],moodWords)})).sort((a,b)=>b.score-a.score)[0].arc;
 const concepts=premises.slice(0,3).map(({premise:[name,story,tags]})=>{
  let idea,key;
  for(let attempt=0;attempt<24;attempt++){
   const [suffix,setting]=pick(conceptSettings);
   const [arc,music]=chooseArc();
   const movement=pick(conceptMovement);
   const palette=pick(conceptPalettes);
   const staging=pick(conceptStaging)[size==='Solo'?0:1];
   idea=[name+' '+suffix,'In '+setting+', '+story+'.',music,movement+'.',palette,arc,tags,staging];
   key=idea.join('|');
   if(!recent.has(key))break;
  }
  recent.add(key);
  return idea;
 });
 while(recent.size>300)recent.delete(recent.values().next().value);
 return concepts;
}

// Music discovery uses editorial metadata only (never audio or lyrics).
const themeFamilies=[
 ['resilience','overcome','overcoming','survive','rebuild','recovery','persevere','rising','rise','comeback','healing','adversity'],
 ['courage','brave','bravery','fearless','bold','confidence','believe','empowerment','strength'],
 ['freedom','escape','release','liberty','liberation','breakaway','independent','independence','flying','fly'],
 ['friendship','friends','friend','teamwork','together','bond','unity','belonging','community','connection','support'],
 ['love','romance','heart','affection','devotion','tenderness','relationship'],
 ['memory','memories','nostalgia','remember','remembering','past','reflection','loss','grief','goodbye','farewell','longing'],
 ['mystery','mysterious','secret','secrets','unknown','shadow','shadows','darkness','suspense','haunted','eerie'],
 ['joy','joyful','happy','happiness','celebrate','celebration','party','fun','playful','laughter'],
 ['wonder','magic','magical','imagination','fantasy','dream','dreams','dreaming','whimsical','curiosity'],
 ['journey','adventure','travel','discovery','explore','exploration','change','transformation','growth','new beginnings'],
 ['identity','individuality','self','authenticity','acceptance','expression','unique','difference'],
 ['nature','ocean','sea','water','forest','earth','rain','storm','wind','flowers','birds','seasons'],
 ['time','clock','future','technology','mechanical','robot','space','stars','universe','cosmic'],
 ['hope','optimism','light','faith','inspiration','uplifting','renewal','possibility'],
 ['struggle','conflict','battle','tension','anger','fight','rebellion','chaos','power','powerful'],
 ['ambition','achievement','victory','success','determination','goal','dream','dreams','work']
];
const ignored=new Set(['the','and','with','for','about','from','into','that','this','where','when','through','their','your','song','dance','music','theme','story','routine','interpretation','open','a','an','of','to','in','on']);
function musicWords(value){return new Set([...tokens(String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,''))].filter(w=>!ignored.has(w)&&w.length>2))}
function themeEvidence(song,theme){
 const words=musicWords(theme), metadata=musicWords([song.tags,song.title].join(' '));
 const direct=[...metadata].filter(w=>words.has(w));
 const related=new Set();
 for(const family of themeFamilies){if(family.some(w=>words.has(w))){for(const word of family){if(metadata.has(word)&&!direct.includes(word))related.add(word)}}}
 return {direct,related:[...related]};
}
function eligibleMusic(song,filters){
 const genre=filters.genre;
 if(genre!=='Open'&&!String(song.genres).includes(genre))return false;
 if(filters.era&&filters.era!=='Any era'&&(song.era||'Unclassified')!==filters.era)return false;
 if(filters.vocals!=='Any'&&song.vocals!==filters.vocals)return false;
 if(/^(Mini|Junior)/.test(filters.age)&&song.vocals!=='Instrumental')return false;
 return true;
}
function catalogRelatedTerms(theme){const words=musicWords(theme);return [...new Set(themeFamilies.filter(f=>f.some(w=>words.has(w))).flat().filter(w=>!words.has(w)))]}
function musicRelevance(song,theme,filters){
 const match=themeEvidence(song,theme);
 return Math.min(24,match.direct.length*8)+Math.min(12,match.related.length*4)
 + (String(song.moods).includes(filters.mood)?5:0)
 + (filters.tempo!=='Any'&&song.energy===filters.tempo?5:0)
 + (['Large Group','Line','Production'].includes(filters.size)&&['Building','Fast'].includes(song.energy)?2:0);
}
function selectMusic(tracks,theme,filters,{category,used=new Set(),recent=[],count=5,random=Math.random}={}){
 const key=s=>s.recordingKey||String(s.id);
 const artists=new Map(),eras=new Map(),chosen=[];
 for(const song of tracks){if(used.has(key(song))){artists.set(song.artist,(artists.get(song.artist)||0)+1);eras.set(song.era,(eras.get(song.era)||0)+1)}}
 const pool=tracks.filter(s=>(!category||s.category===category)&&eligibleMusic(s,filters)&&!used.has(key(s))).map(s=>({song:s,base:musicRelevance(s,theme,filters),jitter:random()*2}));
 while(pool.length&&chosen.length<count){
  const ranked=pool.map((p,i)=>{const pos=recent.indexOf(key(p.song)),penalty=pos<0?0:pos<15?23:pos<45?15:8;
   return {i,score:p.base+p.jitter-penalty-(artists.get(p.song.artist)||0)*6-(filters.era==='Any era'||!filters.era?(eras.get(p.song.era)||0)*1.5:0)}});
  ranked.sort((a,b)=>b.score-a.score);
  const {song}=pool.splice(ranked[0].i,1)[0];chosen.push(song);used.add(key(song));
  artists.set(song.artist,(artists.get(song.artist)||0)+1);eras.set(song.era,(eras.get(song.era)||0)+1);
 }
 return chosen;
}
// Build a finite sequence of distinct catalog keyword searches from each theme.
function catalogQueries(theme,filters){
 const words=musicWords(theme),whole=String(theme||'').trim().slice(0,100);
 const styles={'Contemporary':['indie','cinematic','ambient'],'Lyrical':['acoustic','piano','ballad'],'Jazz':['jazz','soul','funk'],'Hip Hop':['hip hop','rap','beats'],'Ballet':['classical','orchestral','piano'],'Tap':['swing','jazz','big band'],'Musical Theater':['musical','broadway','soundtrack'],'Acro':['cinematic','electronic','orchestral'],'Open':['soundtrack','indie','soul']};
 const genreWords=styles[filters.genre]||styles.Open,related=[];
 for(const family of themeFamilies){if(family.some(w=>words.has(w)))related.push(...family.filter(w=>!words.has(w)&&!w.includes(' ')).slice(0,3))}
 const terms=[...new Set([...words,...related])].slice(0,10);
 const stem=words.size?whole:filters.mood||'inspiration';
 const suffix=filters.vocals==='Instrumental'||/^(Mini|Junior)/.test(filters.age)?' instrumental':'';
 const qs=[stem,...terms.slice(0,3).map((w,i)=>w+' '+genreWords[i%genreWords.length]),...terms,...genreWords.map(w=>stem+' '+w),...genreWords.map(w=>filters.mood+' '+w)];
 return [...new Set(qs.map(q=>(q+suffix).trim()).filter(Boolean))];
}
function catalogKey(title,artist){return [title,artist].map(v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')).join('|')}
function catalogCandidates(results,filters,excluded=new Set()){
 const out=[],seen=new Set(excluded);
 for(const r of results||[]){
  if(r.kind!=='song'||typeof r.trackName!=='string'||typeof r.artistName!=='string'||r.trackExplicitness!=='notExplicit')continue;
  // No inferred vocal/age safety. Restricted research returns only explicitly labeled instrumental versions.
  if((filters.vocals==='Instrumental'||/^(Mini|Junior)/.test(filters.age))&&!/\binstrumental\b/i.test(r.trackName))continue;
  if(filters.vocals==='Vocals'&&/\binstrumental\b/i.test(r.trackName))continue;
  const release=String(r.releaseDate||'').slice(0,4),year=Number(release);
  const era=release&&year>0?(year<1930?'1920s and earlier':Math.floor(year/10)*10+'s'):'Unclassified';
  if(filters.era&&filters.era!=='Any era'&&era!==filters.era)continue;
  const key=catalogKey(r.trackName,r.artistName);
  if(seen.has(key))continue;seen.add(key);
  out.push({key,title:r.trackName.slice(0,300),artist:r.artistName.slice(0,300),genre:String(r.primaryGenreName||'Unclassified').slice(0,100),year:release||'Unknown'});
 }
 return out;
}
function formationPoints(n,shape){
 if(!Number.isInteger(n)||n<1||n>30||!shapes.includes(shape))throw new Error('Invalid formation');
 if(n===1)return [[50,50]];
 return Array.from({length:n},(_,i)=>{let t=i/(n-1);
 if(shape==='Circle'){let a=2*Math.PI*i/n-Math.PI/2;return [50+40*Math.cos(a),50+39*Math.sin(a)]}
 if(shape==='Diagonal')return [8+84*t,8+84*t];
 if(shape==='V shape'){let u=i-(n-1)/2;return [8+84*t,84-Math.abs(u)/((n-1)/2)*68]}
 let cols=shape==='Two lines'?Math.ceil(n/2):Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),c=i%cols,r=Math.floor(i/cols),inRow=Math.min(cols,n-r*cols);
 let spacing=Math.min(84/Math.max(1,cols-1),23),offset=shape==='Staggered rows'&&r%2&&inRow<cols?spacing/3:0;
 return [50+(c-(inRow-1)/2)*spacing+offset,rows===1?50:12+76*r/(rows-1)]})
}
function dancerLabels(n,labels=[]){return Array.from({length:n},(_,i)=>typeof labels[i]==='string'&&labels[i].trim()?labels[i].trim().slice(0,40):String(i+1))}
function formationData(data){
 const {n,shape}=data,initial=formationPoints(n,shape);
 if(data.labels!==undefined&&(!Array.isArray(data.labels)||data.labels.length!==n||data.labels.some(v=>typeof v!=='string'||v.length>40)))throw new Error('Invalid dancer labels');
 const labels=dancerLabels(n,data.labels),frames=data.frames===undefined?[{t:0,points:initial}]:data.frames;
 if(!Array.isArray(frames)||!frames.length||frames.length>100||frames[0]?.t!==0||frames.some((f,i)=>!f||!Number.isFinite(f.t)||f.t<0||f.t>86400||(i>0&&f.t<=frames[i-1].t)||!Array.isArray(f.points)||f.points.length!==n||f.points.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>100))))throw new Error('Invalid formation timeline');
 if(data.audio!==undefined&&(!data.audio||typeof data.audio.id!=='string'||data.audio.id.length>120||typeof data.audio.name!=='string'||data.audio.name.length>255))throw new Error('Invalid music reference');
 return {n,shape,labels,frames:frames.map(f=>({t:f.t,points:f.points.map(p=>p.slice())})),...(data.audio?{audio:{id:data.audio.id,name:data.audio.name}}:{})};
}
function interpolateFrames(frames,t){
 const first=frames[0],last=frames[frames.length-1];
 if(t<=first.t)return first.points.map(p=>p.slice());
 if(t>=last.t)return last.points.map(p=>p.slice());
 const i=frames.findIndex(f=>f.t>=t),a=frames[i-1],b=frames[i],u=(t-a.t)/(b.t-a.t);
 return a.points.map((p,j)=>p.map((v,k)=>v+(b.points[j][k]-v)*u));
}
function setFrame(frames,t,points){
 t=Math.round(Math.max(0,t)*100)/100;
 const next=frames.filter(f=>f.t!==t).concat({t,points:points.map(p=>p.map(v=>Math.round(Math.max(0,Math.min(100,v))*100)/100))}).sort((a,b)=>a.t-b.t);
 if(next.length>100)throw new Error('Maximum 100 formation cues. Delete a cue before adding another.');
 return next;
}
function validItem(i){
 if(!i||typeof i!=='object'||typeof i.id!=='string'||!i.id||i.id.length>120||!types.includes(i.type)||typeof i.title!=='string'||!i.title.trim()||i.title.length>500||typeof i.body!=='string'||i.body.length>50000)return false;
 if(i.type==='Formation Generator'){try{const f=JSON.parse(i.body);formationData(f)}catch{return false}}
 return true;
}
function cleanItem(i){return {id:i.id,type:i.type,title:i.title.trim(),body:i.body,date:Number.isFinite(Date.parse(i.date))?i.date:new Date(0).toISOString(),favorite:i.favorite===true}}
function parseVault(raw){let items=JSON.parse(raw);if(!Array.isArray(items)||items.length>2000||items.some(i=>!validItem(i)))throw new Error('Invalid IMAGIN8 Vault backup');return items.map(cleanItem)}
function signature(i){return [i.type,i.title,i.body].join('\u0000')}
function mergeVault(existing,incoming){const result=existing.map(cleanItem),ids=new Set(result.map(i=>i.id)),keys=new Set(result.map(signature));let added=0;for(const item of incoming){if(keys.has(signature(item)))continue;const copy=cleanItem(item);if(ids.has(copy.id)){let n=1;const root=copy.id.slice(0,100);while(ids.has(root+'-import-'+n))n++;copy.id=root+'-import-'+n}ids.add(copy.id);keys.add(signature(copy));result.push(copy);added++}return {items:result,added}}
function selectVault(items,{type='All',query='',sort='Newest',favorites=false}={}){const q=query.trim().toLowerCase();let out=items.filter(i=>(type==='All'||i.type===type)&&(!favorites||i.favorite)&&(!q||(i.title+' '+i.body+' '+i.type).toLowerCase().includes(q)));return out.sort(sort==='Alphabetical'?(a,b)=>a.title.localeCompare(b.title):sort==='Oldest'?(a,b)=>Date.parse(a.date)-Date.parse(b.date):(a,b)=>Date.parse(b.date)-Date.parse(a.date))}
return {types,shapes,chooseConcepts,generateConcepts,themeEvidence,eligibleMusic,musicRelevance,selectMusic,catalogRelatedTerms,catalogQueries,catalogKey,catalogCandidates,formationPoints,dancerLabels,formationData,interpolateFrames,setFrame,validItem,parseVault,mergeVault,selectVault}
});

