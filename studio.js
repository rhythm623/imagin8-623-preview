(function(){
'use strict';
const engine=window.IMAGIN8Studio;
const accounts=window.IMAGIN8Accounts;
let workspaceAuthorized=false;
const storeKey='imagin8.creativeVault.v1', themeKey='imagin8.studio.theme.v1';
const pages=['welcome','signup','admin','home','theme','music','whats-new','underground','my-music','choreo','costume','formation','vault','challenge','show','profile'];
const names={signup:'Sign Up',admin:'Administration',home:'Home',theme:'Theme Generator',music:'Music Finder','whats-new':'What’s New',underground:'Underground Music','my-music':'My Music',choreo:'Choreography Inspiration',costume:'Costume Inspiration',formation:'Formation Generator',vault:'Creative Vault',challenge:'Creative Challenge',show:'Show Builder',profile:'Settings'};
const icons={home:'⌂',theme:'✦',music:'♫','whats-new':'✦',underground:'♫','my-music':'♫',choreo:'↝',costume:'◈',formation:'⊞',vault:'▤',challenge:'ϟ',show:'▣',profile:'⚙'};
const descriptions={theme:'Find a fresh concept',music:'Discover your soundtrack','whats-new':'Find new songs and artists',underground:'Browse underground tracks','my-music':'Play and organize your playlists',choreo:'Build movement ideas',costume:'Explore visual palettes',formation:'Plan your stage',vault:'Keep your inspiration',challenge:'Try something new',show:'Organize your routines'};
const e=(tag,txt,cls)=>element(tag,txt,cls);
const main=document.querySelector('main');
const read=()=>{try{let a=JSON.parse(localStorage.getItem(storeKey)||'[]');return Array.isArray(a)?a.filter(engine.validItem):[]}catch{return []}};
function saveAll(items){try{localStorage.setItem(storeKey,JSON.stringify(items));return true}catch{alert('Saving is unavailable. Please check your browser storage.');return false}}
function saveItem(type,title,body){const items=read();if(items.some(i=>i.type===type&&i.title===title&&i.body===body)){alert('Already saved in Creative Vault.');return}if(saveAll([{id:Date.now().toString(36)+Math.random().toString(36).slice(2),type,title,body,date:new Date().toISOString()},...items]))alert('Saved to Creative Vault');}
function button(label,fn,cls){const b=e('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
function action(parent,items){const row=e('div',undefined,'studio-action');items.forEach(([label,fn])=>row.append(button(label,fn)));parent.append(row)}
function input(parent,label,id,options){let l=e('label',label);l.htmlFor=id;let n=e(options?'select':'input');n.id=id;if(options)options.forEach(v=>{let o=e('option',v);o.value=v;n.append(o)});parent.append(l,n);return n}
function section(id){const s=e('section',undefined,'hidden');s.id=id;const panel=e('div',undefined,'panel');panel.append(e('h2',names[id]));s.append(panel);main.append(s);return panel}
const menu=$('home').querySelector('.menu');menu.replaceChildren();const hero=e('div',undefined,'hero'),img=e('img');img.src='welcome-logo.webp';img.alt='IMAGIN8 metallic crimson and gold emblem';img.width=800;img.height=800;const copy=e('div',undefined,'hero-copy');copy.append(e('h1','What will you create today?'),e('p','Made with He[ART]. Built with Passion.'));hero.append(img,copy);$('home').prepend(hero);
const workspaceTiles=new Map();
Object.keys(descriptions).forEach(id=>{const b=button('',()=>showPage(id),'tile'+(['theme','music'].includes(id)?' active':''));const icon=e('span',icons[id]);icon.setAttribute('aria-hidden','true');b.append(icon,document.createTextNode(names[id]),e('small',descriptions[id]));workspaceTiles.set(id,b);menu.append(b)});
let nav=e('nav',undefined,'studio-nav');nav.setAttribute('aria-label','Main navigation');const navItems={home:'Home',theme:'Create',music:'Music',vault:'Vault',profile:'Settings'};Object.entries(navItems).forEach(([id,label])=>{let b=button('',()=>showPage(id));b.dataset.page=id;b.append(e('span',icons[id]),document.createTextNode(label));nav.append(b)});document.body.append(nav);
$('home').append(button('Switch workspace',()=>showPage('welcome'),'workspace-switch'));
showPage=function(id){if(window.IMAGIN8_AUTH_CONFIG&&!workspaceAuthorized&&!['welcome','signup'].includes(id))id='welcome';if(!pages.includes(id))id='home';document.body.classList.toggle('welcome-open',id==='welcome');if(id==='welcome')closeWelcomePalette();if(id!=='formation')$('formation-player')?.pause();pages.forEach(p=>$(p)?.classList.toggle('hidden',p!==id));nav.querySelectorAll('button').forEach(b=>{let active=b.dataset.page===id||(b.dataset.page==='theme'&&['choreo','costume','formation','challenge','show'].includes(id));if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});if(id==='vault')renderVault();if(id==='whats-new')window.loadImagin8WhatsNew?.();if(id==='underground')window.loadImagin8Underground?.();if(id==='my-music')window.loadImagin8MyMusic?.();else window.pauseImagin8MyMusic?.();window.scrollTo(0,0)}; 
section('whats-new');
section('underground');
section('my-music');
$('music').querySelector('.panel').append(button('What’s New',()=>showPage('whats-new')),button('Underground Music',()=>showPage('underground')),button('My Music',()=>showPage('my-music')));
function genPanel(id,fields,build){let panel=section(id),controls={};for(const [label,key,opts] of fields)controls[key]=input(panel,label,id+'-'+key,opts);let result=e('div');panel.append(button('Generate inspiration',()=>{let values=Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,v.value]));let data=build(values);result.replaceChildren();let card=e('article',undefined,'result');card.append(e('h3',data.title));data.lines.forEach(([k,v])=>field(card,k,v));if(data.colors)for(const c of data.colors){let sw=e('span',undefined,'studio-swatch');sw.style.background=c;sw.title=c;card.append(sw)}action(card,[['Save to Vault',()=>saveItem(names[id],data.title,data.lines.map(([k,v])=>k+': '+v).join('\n'))]]);result.append(card)},'primary'),result)}
const movement={Contemporary:['spirals','suspensions','floor-to-standing transition','off-axis reach'],Lyrical:['breath-led extensions','sustained balances','expressive reaching','soft directional changes'],Jazz:['isolations','sharp accents','jazz walks','controlled kicks'],'Hip Hop':['groove','rock','bounce','rhythmic direction changes'],Ballet:['port de bras','tendus','arabesque line','controlled traveling steps'],Tap:['shuffles','flaps','heel drops','rhythmic pauses'],'Musical Theater':['character gestures','stylized walks','story-driven accents','ensemble interaction'],Acro:['controlled shapes','level changes','supported transitions','balance work'],Open:['contrasting levels','repeated motif','travel','stillness']};
const pick=a=>a[Math.floor(Math.random()*a.length)];
genPanel('choreo',[['Genre','genre',genres],['Age group','age',ages],['Energy','mood',moods],['Routine size','size',sizes]],v=>{let moves=shuffle(movement[v.genre]);return {title:v.genre+' movement study',lines:[['Dancers',v.age+' • '+v.size],['Opening',moves[0]+' with a deliberate stillness'],['First 8-count',moves[1]+' into '+moves[2]],['Second 8-count',moves[3]+' with a change of direction'],['Development',pick(['Repeat the motif in a contrasting level','Alternate the movement in canon','Switch between unison and individual phrasing'])],['Mood',v.mood],['Teacher note','Adapt difficulty and technique to the dancers’ training.']]}});
const palettes=[['Midnight Gold','#16151c','#b58535','#e8ca91'],['Rose and Pearl','#6f2d40','#db8f9e','#e5ded6'],['Electric Blue','#15213d','#387be3','#ddd8eb'],['Forest and Silver','#19352a','#88ad9b','#b6bec2'],['Crimson and Charcoal','#731926','#26252c','#d0b58a']];
genPanel('costume',[['Genre','genre',genres],['Mood','mood',moods],['Budget','budget',['Low','Moderate','Flexible']],['Theme','theme',null]],v=>{let p=pick(palettes);return {title:p[0],colors:p.slice(1),lines:[['Concept',v.theme||v.mood],['Genre',v.genre],['Palette',p.slice(1).join(' / ')],['Silhouette',pick(['Layered textures and a clean fitted base','Coordinated separates with one statement accent','Simple movement-friendly silhouette with contrasting details'])],['Fabric','Choose breathable stretch fabrics and secure trims'],['Budget',v.budget],['Teacher note','Confirm age appropriateness, studio rules, mobility and footwear.']]}});
// Official catalog/store links; public web search only, not live retailer inventory.
const costumeCatalogs=[
 ['Weissman','https://weissmans.com/','weissmans.com','Recital & competition'],
 ['Revolution Dancewear','https://www.revolutiondance.com/catalogs','revolutiondance.com','Recital & competition'],
 ['A Wish Come True','https://awishcometrue.com/catalogs','awishcometrue.com','Recital & competition'],
 ['Costume Gallery','https://costumegallery.net/pages/catalog-library','costumegallery.net','Recital & competition'],
 ['Kellé','https://kellecompany.com/pages/catalog','kellecompany.com','Competition & recital'],
 ['Glamour Costumes','https://www.glamourcostumes.com/','glamourcostumes.com','Competition & custom'],
 ['Glamour Recital','https://www.gcrecital.com/','gcrecital.com','Recital'],
 ['The Line Up','https://thelineup.com/','thelineup.com','Dance teams & custom'],
 ['Just For Kix','https://shop.justforkix.com/pages/dance-costumes','shop.justforkix.com','Dance teams & performance'],
 ['Algy by DeMoulin','https://algy.com/collections/dance-and-spirit','algy.com','Dance teams & spirit'],
 ['Dancewear Solutions','https://www.dancewearsolutions.com/','dancewearsolutions.com','Performance & dancewear'],
 ['Move Dance','https://www.movedancewear.com/dance-costumes/','movedancewear.com','Performance & dancewear']
];
const costumeSearch=e('div',undefined,'panel costume-search');costumeSearch.append(e('h2','Find a costume'),e('p','Search public catalog pages or browse the companies directly.'));
const costumeQuery=input(costumeSearch,'Costume keywords','catalog-query',null);costumeQuery.type='search';costumeQuery.placeholder='e.g. gold lyrical dress, black jazz fringe';
const company=input(costumeSearch,'Costume company','catalog-company',['All companies',...costumeCatalogs.map(c=>c[0])]);
const catalogSearchLink=e('a','Search catalogs','catalog-button');catalogSearchLink.target='_blank';catalogSearchLink.rel='noopener noreferrer';
function updateCatalogSearch(){const q=costumeQuery.value.trim();const selected=costumeCatalogs.filter(c=>company.value==='All companies'||c[0]===company.value);const sites=selected.map(c=>'site:'+c[2]).join(' OR ');catalogSearchLink.href='https://www.google.com/search?q='+encodeURIComponent((q||'dance costume')+' ('+sites+')');}
costumeQuery.addEventListener('input',updateCatalogSearch);company.addEventListener('change',updateCatalogSearch);
costumeSearch.append(button('Use my costume idea',()=>{const theme=$('costume-theme').value.trim();const genre=$('costume-genre').value;costumeQuery.value=[genre,theme,'dance costume'].filter(Boolean).join(' ');updateCatalogSearch();costumeQuery.focus()}),catalogSearchLink);
const directory=e('details',undefined,'studio-details');directory.open=true;directory.append(e('summary','Costume companies ('+costumeCatalogs.length+')'));
const directoryList=e('div',undefined,'catalog-list');costumeCatalogs.forEach(([name,url,domain,description])=>{const a=e('a',undefined,'catalog-row');a.href=url;a.target='_blank';a.rel='noopener noreferrer';const label=e('span');label.append(e('strong',name),e('small',description));a.append(label,e('span','↗'));directoryList.append(a)});directory.append(directoryList);costumeSearch.append(directory,e('p','Search opens publicly indexed web results. Some catalogs, prices and availability require a studio account.','notice'));updateCatalogSearch();$('costume').prepend(costumeSearch);

let formation=section('formation'),count=input(formation,'Number of dancers','formation-count',null);count.type='number';count.min=1;count.max=30;count.value=8;let shape=input(formation,'Formation','formation-shape',engine.shapes);let out=e('div');
const musicBox=e('div',undefined,'formation-music');musicBox.append(e('h3','Music'));
const audioLabel=e('label','Import your own music');audioLabel.htmlFor='formation-audio-file';const audioFile=e('input');audioFile.id='formation-audio-file';audioFile.type='file';audioFile.accept='audio/*,.mp3,.m4a,.wav,.aac,.ogg,.flac';const audio=e('audio');audio.controls=true;audio.preload='metadata';audio.hidden=true;audio.id='formation-player';const audioStatus=e('p','Choose an audio file from Files. It stays on this device.','formation-status');musicBox.append(audioLabel,audioFile,audio,audioStatus);
let draft=null,currentPoints=[],stage=null,labelsEditor=null,cueList=null,cueTime=null,activeCue=null,dirty=false,editingId=null,audioMeta=null,audioBlob=null,audioUrl=null,animationId=0;
const fmtTime=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0');
const points=(n,shape)=>engine.formationPoints(n,shape);
function audioStore(mode,op){return new Promise((resolve,reject)=>{const req=indexedDB.open('imagin8-formation-audio',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks');req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('tracks',mode);let r;try{r=op(tx.objectStore('tracks'))}catch(err){db.close();reject(err);return}tx.oncomplete=()=>{db.close();resolve(r.result)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)}}})}
function attachAudio(blob,meta){audio.pause();if(audioUrl)URL.revokeObjectURL(audioUrl);audioBlob=blob;audioMeta=meta;audioUrl=blob?URL.createObjectURL(blob):null;if(audioUrl){audio.src=audioUrl;audio.hidden=false;audioStatus.textContent=meta.name;audio.load()}else{audio.removeAttribute('src');audio.load();audio.hidden=true;audioStatus.textContent=meta?'Reattach music: '+meta.name:'Choose an audio file from Files. It stays on this device.'}}
audioFile.addEventListener('change',()=>{const file=audioFile.files?.[0];if(!file)return;if(file.size>100*1024*1024){alert('Choose an audio file under 100 MB.');audioFile.value='';return}attachAudio(file,{id:Date.now().toString(36)+Math.random().toString(36).slice(2),name:file.name.slice(0,255)});audioFile.value=''});
audio.addEventListener('error',()=>{if(audioUrl)audioStatus.textContent='This audio file could not be played. Try MP3, M4A or WAV.'});
audio.addEventListener('loadedmetadata',()=>{if(cueTime&&Number.isFinite(audio.duration))cueTime.max=String(audio.duration)});
function stageDiagram(n,shape,labels=engine.dancerLabels(n),positions=points(n,shape),interactive=false){
 const board=e('div',undefined,'studio-stage'+(interactive?' formation-editable':''));board.setAttribute('role',interactive?'group':'img');board.setAttribute('aria-label',shape+' formation with '+n+' dancers: '+labels.join(', '));
 const dense=n>10;const size=n>12?Math.max(12,Math.floor(320/n)):26;board.style.setProperty('--dot-size',size+'px');
 positions.forEach(([x,y],i)=>{const marker=e(interactive?'button':'span',undefined,'studio-dot');if(interactive)marker.type='button';marker.dataset.dancer=String(i);marker.style.left=x+'%';marker.style.top=y+'%';marker.append(e('span',labels[i]===String(i+1)?labels[i]:String(i+1),'dot-number'));const tag=e('span',labels[i],'dot-name');if(!dense&&labels[i]!==String(i+1))marker.append(tag);marker.title=labels[i];marker.setAttribute('aria-label','Dancer '+(i+1)+': '+labels[i]);board.append(marker);if(interactive)enableMarker(marker,i,board)});
 return board;
}
function markerPosition(i,x,y){const m=stage?.querySelector('[data-dancer="'+i+'"]');if(m){m.style.left=x+'%';m.style.top=y+'%'}}
function displayPoints(ps){currentPoints=ps.map(p=>p.slice());currentPoints.forEach((p,i)=>markerPosition(i,...p))}
function editMarker(i){if(!labelsEditor)return;labelsEditor.open=true;const target=$('dancer-label-'+i);target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',behavior:'smooth'})}
function enableMarker(marker,i,board){let start=null,dragged=false;
 marker.addEventListener('pointerdown',ev=>{if(ev.button!==0)return;audio.pause();start={x:ev.clientX,y:ev.clientY};dragged=false;marker.setPointerCapture(ev.pointerId)});
 marker.addEventListener('pointermove',ev=>{if(!start)return;if(Math.hypot(ev.clientX-start.x,ev.clientY-start.y)>4)dragged=true;if(!dragged)return;const r=board.getBoundingClientRect(),x=Math.max(3,Math.min(97,(ev.clientX-r.left)/r.width*100)),y=Math.max(3,Math.min(97,(ev.clientY-r.top)/r.height*100));currentPoints[i]=[x,y];markerPosition(i,x,y);setDirty(true)});
 marker.addEventListener('pointerup',()=>{start=null;if(!dragged)editMarker(i)});marker.addEventListener('pointercancel',()=>{start=null});
 marker.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();editMarker(i);return}const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[ev.key];if(!delta)return;ev.preventDefault();audio.pause();const p=currentPoints[i].map((v,k)=>Math.max(3,Math.min(97,v+delta[k])));currentPoints[i]=p;markerPosition(i,...p);setDirty(true)});
}
function makeRoster(labels){const details=e('details',undefined,'studio-details');details.append(e('summary','Dancer labels ('+labels.length+')'));const roster=e('div',undefined,'formation-roster');labels.forEach((label,i)=>roster.append(e('span',(i+1)+'. '+label)));details.append(roster);return details}
function setDirty(v){dirty=v;if(activeCue)activeCue.textContent=v?'Unsaved positions — tap Capture cue to keep them.':'Positions match the timeline.'}
function refreshStage(){if(!draft)return;const replacement=stageDiagram(draft.n,draft.shape,draft.labels,currentPoints,true);if(stage)stage.replaceWith(replacement);stage=replacement}
function updateMarkerLabel(i){if(!stage)return;const marker=stage.querySelector('[data-dancer="'+i+'"]'),label=draft.labels[i];marker.setAttribute('aria-label','Dancer '+(i+1)+': '+label);marker.title=label;marker.querySelector('.dot-name')?.remove();if(draft.n<=10&&label!==String(i+1))marker.append(e('span',label,'dot-name'));stage.setAttribute('aria-label',draft.shape+' formation with '+draft.n+' dancers: '+draft.labels.join(', '))}
function renderCues(){cueList.replaceChildren();for(const f of draft.frames){let row=e('div',undefined,'formation-cue');row.append(button(fmtTime(f.t),()=>{audio.pause();if(audioUrl&&Number.isFinite(audio.duration))audio.currentTime=Math.min(f.t,audio.duration);cueTime.value=f.t;displayPoints(f.points);setDirty(false)}));if(f.t!==0)row.append(button('Remove',()=>{draft.frames=draft.frames.filter(k=>k.t!==f.t);renderCues();displayPoints(engine.interpolateFrames(draft.frames,Number(cueTime.value)||0));setDirty(false)}));cueList.append(row)}}
function captureCue(){if(!draft)return;audio.pause();const t=audioUrl?audio.currentTime:Number(cueTime.value);if(!Number.isFinite(t)||t<0||t>86400){alert('Enter a valid cue time.');return}try{draft.frames=engine.setFrame(draft.frames,t,currentPoints);cueTime.value=String(Math.round(t*100)/100);renderCues();setDirty(false)}catch(err){alert(err.message)}}
function syncAudio(){if(!draft||!audioUrl)return;cueTime.value=String(Math.round(audio.currentTime*100)/100);displayPoints(engine.interpolateFrames(draft.frames,audio.currentTime));setDirty(false)}
function animate(){if(audio.paused||!draft)return;syncAudio();animationId=requestAnimationFrame(animate)}
audio.addEventListener('play',()=>{if(dirty){audio.pause();alert('Capture your edited positions before playing.');return}cancelAnimationFrame(animationId);animate()});
audio.addEventListener('pause',()=>cancelAnimationFrame(animationId));audio.addEventListener('ended',()=>cancelAnimationFrame(animationId));audio.addEventListener('seeked',()=>{if(!dirty)syncAudio()});
function renderFormation(){out.replaceChildren();stage=null;out.append(e('p','Tap a dancer to rename. Drag a dancer to move them.','formation-status'));stage=stageDiagram(draft.n,draft.shape,draft.labels,currentPoints,true);out.append(stage,e('div','AUDIENCE / DOWNSTAGE','stage-front'));if(draft.n>10)out.append(e('p','For crowded formations, numbered markers match the editable dancer roster.','formation-status'));
 labelsEditor=e('details',undefined,'studio-details');labelsEditor.append(e('summary','Name or number each dancer'));const fields=e('div',undefined,'formation-labels');for(let i=0;i<draft.n;i++){const row=e('div');const fieldLabel=e('label','Dancer '+(i+1));fieldLabel.htmlFor='dancer-label-'+i;const name=e('input');name.id=fieldLabel.htmlFor;name.value=draft.labels[i];name.maxLength=40;name.placeholder=String(i+1);name.addEventListener('input',()=>{draft.labels[i]=name.value.trim()||String(i+1);updateMarkerLabel(i)});name.addEventListener('blur',()=>{name.value=draft.labels[i]});row.append(fieldLabel,name);fields.append(row)}labelsEditor.append(fields,button('Reset to numbers',()=>{draft.labels=engine.dancerLabels(draft.n);for(let i=0;i<draft.n;i++){$('dancer-label-'+i).value=draft.labels[i];updateMarkerLabel(i)}}));out.append(labelsEditor);
 const timeline=e('div',undefined,'formation-timeline');timeline.append(e('h3','Formation timeline'),e('p','Pause or scrub the music, arrange the dancers, then capture a cue. Playback moves each dancer between saved cues.','formation-status'));cueTime=input(timeline,'Cue time (seconds)','formation-cue-time',null);cueTime.type='number';cueTime.min=0;cueTime.max=audioUrl&&Number.isFinite(audio.duration)?audio.duration:86400;cueTime.step='.01';cueTime.value='0';cueTime.addEventListener('change',()=>{const t=Math.max(0,Math.min(Number(cueTime.max),Number(cueTime.value)||0));cueTime.value=t;if(audioUrl&&Number.isFinite(audio.duration)){audio.pause();audio.currentTime=t}if(!dirty)displayPoints(engine.interpolateFrames(draft.frames,t))});activeCue=e('p','Positions match the timeline.','formation-status');timeline.append(button('Capture cue',captureCue,'primary'),activeCue);cueList=e('div',undefined,'formation-cues');timeline.append(cueList);out.append(timeline);renderCues();
 action(out,[[editingId?'Save changes to Vault':'Save to Vault',saveFormation],['Start new formation',()=>{if(!confirm('Start a new formation? Unsaved edits will be discarded.'))return;editingId=null;draft=null;buildFormation()}]]);
}
function buildFormation(){const n=Number(count.value);if(!Number.isInteger(n)||n<1||n>30){alert('Enter 1–30 dancers.');return}audio.pause();if(draft&&draft.n===n){draft.shape=shape.value;displayPoints(points(n,shape.value));setDirty(true);return}if(draft&&draft.frames.length>1&&!confirm('Changing the dancer count resets your timeline. Continue?')){count.value=draft.n;return}const labels=engine.dancerLabels(n,draft?.labels||[]);draft=engine.formationData({n,shape:shape.value,labels});currentPoints=points(n,shape.value);dirty=false;renderFormation();}
async function saveFormation(){if(!draft)return;if(dirty){alert('Capture the edited positions before saving.');return}let audioSaved=true;if(audioMeta&&audioBlob){try{await audioStore('readwrite',s=>s.put(audioBlob,audioMeta.id))}catch{audioSaved=false}}const data=engine.formationData({...draft,...(audioMeta?{audio:audioMeta}:{})});const title=data.shape+' • '+data.n+' dancers';const body=JSON.stringify(data);if(editingId){if(saveAll(read().map(i=>i.id===editingId?{...i,title,body}:i)))alert('Saved formation changes to Vault.')}else{saveItem('Formation Generator',title,body)}if(!audioSaved)alert('Formation saved, but music could not be stored on this device. Reattach the file when you reopen it.')}
async function openFormation(item){try{const data=engine.formationData(JSON.parse(item.body));editingId=item.id;draft=data;count.value=data.n;shape.value=data.shape;currentPoints=engine.interpolateFrames(data.frames,0);dirty=false;attachAudio(null,data.audio||null);renderFormation();showPage('formation');if(data.audio){try{const blob=await audioStore('readonly',s=>s.get(data.audio.id));if(blob&&editingId===item.id&&audioMeta?.id===data.audio.id)attachAudio(blob,data.audio)}catch{}}}catch{alert('Could not open this formation.')}}
formation.append(musicBox,button('Generate / apply formation',buildFormation,'primary'),out);
genPanel('challenge',[['Genre','genre',genres],['Difficulty','skill',['Beginner','Intermediate','Advanced']],['Time limit','duration',['5 minutes','10 minutes','15 minutes']]],v=>{let m=pick(movement[v.genre]);return {title:'Create with '+m,lines:[['Genre',v.genre],['Challenge',pick(['Create an eight-count using one motif three different ways.','Create two eight-counts with a surprise freeze.','Create an eight-count with contrasting dynamics and directions.'])],['Required element',m],['Difficulty',v.skill],['Time limit',v.duration]]}});
let show=section('show'),showName=input(show,'Show or recital name','show-name',null),routine=input(show,'Routine name','show-routine',null),showGenre=input(show,'Genre','show-genre',genres),showNotes=e('textarea');showNotes.placeholder='Music, cast, costume and staging notes';show.append(showNotes,button('Save routine to Vault',()=>{if(!showName.value.trim()||!routine.value.trim()){alert('Enter a show and routine name.');return}saveItem('Show Builder',showName.value.trim()+' — '+routine.value.trim(),'Genre: '+showGenre.value+'\n'+showNotes.value)},'primary'));
let vault=section('vault'),filter=input(vault,'Filter saved items','vault-filter',['All',...engine.types]);
let search=input(vault,'Search saved inspiration','vault-search',null);search.type='search';search.placeholder='Song, concept, routine…';
let sort=input(vault,'Sort by','vault-sort',['Newest','Oldest','Alphabetical']);let favoriteOnly=e('input');favoriteOnly.type='checkbox';favoriteOnly.id='vault-favorites';let favLabel=e('label','Favorites only','check-label');favLabel.htmlFor=favoriteOnly.id;favLabel.prepend(favoriteOnly);vault.append(favLabel);
let notePanel=e('details',undefined,'studio-details');notePanel.append(e('summary','Add a new note'));let noteTitle=input(notePanel,'Note title','note-title',null),note=e('textarea');note.placeholder='Capture an idea…';notePanel.append(note,button('Save note',()=>{if(!noteTitle.value.trim()||!note.value.trim()){alert('Enter a title and note.');return}saveItem('Note',noteTitle.value.trim(),note.value.trim());noteTitle.value='';note.value='';renderVault()},'primary'));vault.append(notePanel);
let list=e('div');vault.append(list);filter.onchange=renderVault;sort.onchange=renderVault;favoriteOnly.onchange=renderVault;search.addEventListener('input',renderVault);
function renderVault(){list.replaceChildren();let items=engine.selectVault(read(),{type:filter.value,query:search.value,sort:sort.value,favorites:favoriteOnly.checked});list.append(e('h3','Saved inspiration ('+items.length+')'));if(!items.length)list.append(e('p','No matching saved creative ideas.','studio-empty'));for(const i of items){const card=e('article',undefined,'result');card.append(e('h3',i.title),e('p',i.type));if(i.type==='Formation Generator'){try{let data=engine.formationData(JSON.parse(i.body));card.append(stageDiagram(data.n,data.shape,data.labels,data.frames[0].points),e('div','AUDIENCE / DOWNSTAGE','stage-front'),makeRoster(data.labels),e('p',data.frames.length+' formation cue(s)'+(data.audio?' • '+data.audio.name:'')))}catch{card.append(e('p',i.body))}}else{let p=e('p',i.body);p.style.whiteSpace='pre-wrap';card.append(p)}
const buttons=[[i.favorite?'★ Favorited':'☆ Favorite',()=>{if(saveAll(read().map(a=>a.id===i.id?{...a,favorite:!a.favorite}:a)))renderVault()}]];
if(i.type==='Formation Generator')buttons.push(['Open / edit formation',()=>openFormation(i)]);
if(i.type!=='Formation Generator')buttons.push(['Edit',()=>{let form=e('div',undefined,'studio-edit');let title=input(form,'Title','edit-title-'+i.id,null);title.value=i.title;let body=e('textarea');body.value=i.body;form.append(body);action(form,[['Save changes',()=>{if(!title.value.trim()||!body.value.trim()){alert('Enter a title and details.');return}if(saveAll(read().map(a=>a.id===i.id?{...a,title:title.value.trim(),body:body.value.trim()}:a)))renderVault()}],['Cancel',()=>form.remove()]]);card.append(form)}]);
buttons.push(['Delete',()=>{if(confirm('Delete this saved item?')&&saveAll(read().filter(a=>a.id!==i.id)))renderVault()}]);action(card,buttons);list.append(card)}}
let backup=e('details',undefined,'studio-details');backup.append(e('summary','Back up or restore Vault'));backup.append(e('p','Export a copy to Files. Import a backup to merge it with your existing items without duplicates. Formation music files are stored separately on this device and are not included in JSON backups.'));
backup.append(button('Export Vault',()=>{let blob=new Blob([JSON.stringify(read(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=e('a');a.href=url;a.download='imagin8-vault.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}));
let upload=e('input');upload.type='file';upload.accept='.json,application/json';upload.setAttribute('aria-label','Import Vault backup');upload.onchange=async()=>{const f=upload.files?.[0];if(!f)return;try{if(f.size>5000000)throw new Error('Backup is too large');const incoming=engine.parseVault(await f.text()),result=engine.mergeVault(read(),incoming);if(confirm('Import '+result.added+' new saved items? Existing ideas will be kept.')&&saveAll(result.items)){alert('Restored '+result.added+' items.');renderVault()}}catch(error){alert(error.message||'Invalid backup')}finally{upload.value=''}};backup.append(upload);vault.append(backup);
let profile=section('profile');profile.append(e('p','Your creative ideas are stored on this device. Export your Vault for a backup.'));let color=input(profile,'Color scheme','studio-color',['Gold','Silver','Rose Gold','Platinum','Blue','Pink','Green','Red']);const colors={Gold:'#e8c17a',Silver:'#c4c8d1','Rose Gold':'#e8a8a0',Platinum:'#e2e2e4',Blue:'#92b8ff',Pink:'#f3a4db',Green:'#a1d9a4',Red:'#f69c99'};function applyColor(){document.documentElement.style.setProperty('--accent',colors[color.value]);try{localStorage.setItem(themeKey,color.value)}catch{}}try{color.value=localStorage.getItem(themeKey)||'Gold'}catch{}if(!colors[color.value])color.value='Gold';applyColor();color.onchange=applyColor;
const admin=section('admin');
admin.append(e('p','Preview administration. App data is stored on this device.'),button('Settings',()=>showPage('profile')),button('Creative Vault',()=>showPage('vault')),button('Back to welcome',()=>showPage('welcome')));
const signup=section('signup');
const signupContent=e('div');
signup.append(signupContent);
const signupRoles=['Independent Dancer','Independent Teacher','Dance Studio'];

function chooseSignupRole(){
 signupContent.replaceChildren(e('h3','Choose your account type'));
 for(const role of signupRoles)signupContent.append(button(role,()=>openSignupForm(role),'signup-role'));
 signupContent.append(button('Back to welcome',()=>showPage('welcome')));
 showPage('signup');
}

function openSignupForm(role){
 if(accounts){renderAccountForm({role});return}
 const isStudio=role==='Dance Studio';
 const form=e('form');
 const fields=e('div');
 const heading=e('h3',role+' Sign Up');
 const status=e('p');
 status.setAttribute('role','status');
 const name=input(fields,isStudio?'Contact name':'Full name','signup-name',null);
 name.required=true;
 name.autocomplete='name';
 const email=input(fields,'Email','signup-email',null);
 email.type='email';
 email.required=true;
 email.autocomplete='email';
 let proof;
 if(isStudio){
  const studio=input(fields,'Dance studio name','signup-studio-name',null);
  studio.required=true;
  studio.autocomplete='organization';
  proof=input(fields,'Proof of business as a dance studio','signup-business-proof',null);
  proof.type='file';
  proof.required=true;
  proof.accept='.pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,.avif,application/pdf,image/*';
  const hint=e('p','Choose a sample PDF or image of a business registration or studio license. Do not use sensitive documents in this preview.');
  hint.id='signup-proof-hint';
  proof.setAttribute('aria-describedby',hint.id);
  fields.append(hint);
 }
 const submit=e('button','Check signup');
 submit.type='submit';
 submit.className='primary';
 form.append(fields,submit,status);
 form.onsubmit=event=>{
  event.preventDefault();
  status.textContent='';
  if(!form.reportValidity())return;
  if(isStudio){
   const file=proof.files[0];
   if(!file?.size || (!/\.(pdf|jpe?g|png|webp|hei[cf]|avif)$/i.test(file.name)&&file.type!=='application/pdf'&&!file.type.startsWith('image/'))){
    status.textContent='Choose a non-empty PDF or image as proof of business.';
    proof.focus();
    return;
   }
  }
  status.textContent='Form checked. Account creation and studio verification are not available in this preview.';
 };
 signupContent.replaceChildren(heading,e('p','Preview only. Use sample information. Your details and files are not uploaded or saved.'),form,button('Back to account types',chooseSignupRole));
 heading.tabIndex=-1;
 heading.focus();
}

const accountRoles={'Independent Dancer':'dancer','Independent Teacher':'teacher','Dance Studio':'studio'};
function accountForm(title, label, build, submit, back=()=>showPage('welcome')){
 const heading=e('h3',title);
 heading.tabIndex=-1;
 const form=e('form'), status=e('p'), submitButton=e('button',label,'primary');
 status.setAttribute('role','status');
 submitButton.type='submit';
 build(form);
 form.append(submitButton,status);
 form.onsubmit=async event=>{
  event.preventDefault();
  if(submitButton.disabled)return;
  submitButton.disabled=true;
  status.textContent='Working…';
  try{await submit(status)}catch(error){status.textContent=error.message||'Something went wrong. Please try again.'}
  finally{submitButton.disabled=false}
 };
 signupContent.replaceChildren(heading,form,button('Back',back));
 showPage('signup');
 heading.focus();
}

function accountField(form,label,id,type,complete,max){
 const control=input(form,label,id,null);
 control.type=type;
 control.autocomplete=complete;
 control.required=true;
 if(max)control.maxLength=max;
 return control;
}

function renderAccountForm({role,workspace}){
 const creating=Boolean(role);
 const type=role==='Dance Studio'||workspace==='studio'?'studio':'independent';
 let name, studioName, email, password;
 accountForm(creating?role+' Sign Up':workspace==='review'?'Administration Login':type==='studio'?'Studio Login':'Independent Login',creating?'Create account':'Log in',form=>{
  if(creating)name=accountField(form,type==='studio'?'Contact name':'Full name','account-name','text','name',120);
  if(role==='Dance Studio')studioName=accountField(form,'Dance studio name','account-studio','text','organization',160);
  email=accountField(form,'Email','account-email','email','email');
  password=accountField(form,'Password','account-pass','password',creating?'new-password':'current-password');
  if(creating)password.minLength=12;
  if(creating&&type==='studio')form.append(e('p','Verify your email, then log in to submit your proof of business for review.'));
 },async status=>{
  if(creating){
   await accounts.signUp(email.value,password.value,accountRoles[role],name.value.trim(),studioName?.value.trim());
   password.value='';
   status.textContent='Check your email to confirm your address, then log in.';
   return;
  }
  const account=await accounts.signIn(email.value,password.value);
  if(workspace==='review')await openReview();
  else await openAccount(type,account);
 },creating?chooseSignupRole:undefined);
}

async function openAccount(workspace,account){
 if(!account){renderAccountForm({workspace});return}
 const studio=account.profile.account_role==='studio';
 if(studio!==(workspace==='studio')){
  signupContent.replaceChildren(e('p',studio?'This account uses Studio Login.':'This account uses Independent Login.'),button('Continue',()=>startAccount(studio?'studio':'independent')));
  showPage('signup');
  return;
 }
 if(!studio||account.application?.state==='approved'){
  workspaceAuthorized=true;
  enterWorkspace(workspace);
  return;
 }
 const state=account.application?.state;
 if(state){
  signupContent.replaceChildren(e('h3',state==='pending'?'Studio review pending':'Studio application declined'),
   e('p',state==='pending'?'Your proof of business is awaiting review. Studio access opens after approval.':'Studio access requires an approved application.'),
   button('Back to welcome',()=>showPage('welcome')));
  showPage('signup');
  return;
 }
 let file;
 accountForm('Submit studio proof','Submit for review',form=>{
  file=input(form,'Business registration or studio license','studio-proof',null);
  file.type='file';
  file.accept='.pdf,.jpeg,.jpg,.png';
  form.append(e('p','PDF, JPEG or PNG, up to 5 MB. Remove sensitive details that are unnecessary for verifying the studio. If you already uploaded proof, you can retry submission without selecting it again.'));
 },async()=>{
  await accounts.submitProof(file.files[0]);
  await openAccount('studio',await accounts.current());
 });
}

async function startAccount(workspace){
 try{await openAccount(workspace,await accounts.current())}
 catch{renderAccountForm({workspace})}
}

if(accounts){
 accounts.onSignOut(()=>{workspaceAuthorized=false;showPage('welcome')});
 $('home').append(button('Sign out',()=>accounts.signOut().catch(()=>alert('Sign out failed. Please try again.')),'workspace-switch'));
}

$('welcome-sign-up').onclick=chooseSignupRole;
const welcomePalette=$('welcome-palette');
const welcomeColor=$('welcome-color');
function closeWelcomePalette(){
 welcomePalette.hidden=true;
 welcomeColor.setAttribute('aria-expanded','false');
}
function enterWorkspace(workspace){
 copy.querySelector('h1').textContent=workspace==='studio'?'Studio workspace':'Independent workspace';
 copy.querySelector('p').textContent=workspace==='studio'?'Plan classes, formations, recitals and shows.':'Find music, create routines and save your ideas.';
 const studioOrder=['show','formation','music','theme','choreo','costume','vault','my-music','challenge','whats-new','underground'];
 const independentOrder=Object.keys(descriptions);
 for(const id of workspace==='studio'?studioOrder:independentOrder)menu.append(workspaceTiles.get(id));
 showPage('home');
}
$('welcome-independent').onclick=()=>accounts?startAccount('independent'):enterWorkspace('independent');
$('welcome-studio').onclick=()=>accounts?startAccount('studio'):enterWorkspace('studio');
async function openReview(){
 if(!await accounts.current()){renderAccountForm({workspace:'review'});return}
 if(!await accounts.isReviewer()){throw new Error('This account does not have studio review access.')}
 const applications=await accounts.pending();
 const status=e('p');
 status.setAttribute('role','status');
 const heading=e('h3','Studio applications');
 const list=e('div');
 for(const application of applications){
  const card=e('article');
  card.append(e('h4',application.studio_name||'Dance Studio'),e('p',application.display_name));
  const download=e('a','Download proof');
  const prepare=button('Prepare proof download',async()=>{
   try{
    download.href=await accounts.proofLink(application.proof_path);
    download.rel='noreferrer';
    card.append(download);
    download.focus();
   }catch{status.textContent='Could not prepare the download.'}
  });
  card.append(prepare);
  for(const [label,state] of [['Approve','approved'],['Decline','rejected']]){
   card.append(button(label,async()=>{
    if(!confirm(label+' this studio application?'))return;
    try{await accounts.review(application.user_id,state);await openReview()}
    catch{status.textContent='The review could not be saved. Reopen Administration to refresh.'}
   }));
  }
  list.append(card);
 }
 if(!applications.length)list.append(e('p','No studio applications awaiting review.'));
 signupContent.replaceChildren(heading,list,status,button('Back to welcome',()=>showPage('welcome')),button('Sign out',()=>accounts.signOut().catch(()=>alert('Sign out failed. Please try again.'))));
 showPage('signup');
}
$('welcome-admin').onclick=()=>{
 if(!accounts){showPage('admin');return}
 openReview().catch(()=>renderAccountForm({workspace:'review'}));
};
welcomeColor.onclick=()=>{
 if(!welcomePalette.hidden){closeWelcomePalette();return}
 for(const option of welcomePalette.children)option.setAttribute('aria-pressed',String(option.textContent===color.value));
 welcomePalette.hidden=false;
 welcomeColor.setAttribute('aria-expanded','true');
};
for(const [label,swatch] of Object.entries(colors)){
 const choice=button(label,()=>{
  color.value=label;
  applyColor();
  closeWelcomePalette();
  welcomeColor.focus();
 });
 choice.style.setProperty('--swatch',swatch);
 welcomePalette.append(choice);
}
$('welcome').addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!welcomePalette.hidden){closeWelcomePalette();welcomeColor.focus()}
});
const oldGenerate=generate;generate=function(){oldGenerate();$('results').querySelectorAll('article.result').forEach(card=>{const title=card.querySelector('h3')?.textContent||'Theme';const body=[...card.querySelectorAll(':scope > p')].map(p=>p.textContent).join('\n');action(card,[['Save concept',()=>saveItem('Theme Generator',title,body)]])})};
const oldSong=createSongCard;createSongCard=function(song,theme,filters){let card=oldSong(song,theme,filters);field(card,'Era',song.era||'Unclassified');action(card,[['Save song',()=>saveItem('Music Finder',song.title+' — '+song.artist,'Genre: '+(Array.isArray(song.genres)?song.genres.join(', '):song.genres)+'\nTheme: '+theme)]]);return card};
document.querySelector('footer').append(e('div','Creative Studio Edition • Listening discovery v0.23.0'));showPage('welcome');
})();

