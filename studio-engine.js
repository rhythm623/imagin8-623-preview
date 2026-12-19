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
function validItem(i){
 if(!i||typeof i!=='object'||typeof i.id!=='string'||!i.id||i.id.length>120||!types.includes(i.type)||typeof i.title!=='string'||!i.title.trim()||i.title.length>500||typeof i.body!=='string'||i.body.length>50000)return false;
 if(i.type==='Formation Generator'){try{const f=JSON.parse(i.body);formationPoints(f.n,f.shape)}catch{return false}}
 return true;
}
function cleanItem(i){return {id:i.id,type:i.type,title:i.title.trim(),body:i.body,date:Number.isFinite(Date.parse(i.date))?i.date:new Date(0).toISOString(),favorite:i.favorite===true}}
function parseVault(raw){let items=JSON.parse(raw);if(!Array.isArray(items)||items.length>2000||items.some(i=>!validItem(i)))throw new Error('Invalid IMAGIN8 Vault backup');return items.map(cleanItem)}
function signature(i){return [i.type,i.title,i.body].join('\u0000')}
function mergeVault(existing,incoming){const result=existing.map(cleanItem),ids=new Set(result.map(i=>i.id)),keys=new Set(result.map(signature));let added=0;for(const item of incoming){if(keys.has(signature(item)))continue;const copy=cleanItem(item);if(ids.has(copy.id)){let n=1;const root=copy.id.slice(0,100);while(ids.has(root+'-import-'+n))n++;copy.id=root+'-import-'+n}ids.add(copy.id);keys.add(signature(copy));result.push(copy);added++}return {items:result,added}}
function selectVault(items,{type='All',query='',sort='Newest',favorites=false}={}){const q=query.trim().toLowerCase();let out=items.filter(i=>(type==='All'||i.type===type)&&(!favorites||i.favorite)&&(!q||(i.title+' '+i.body+' '+i.type).toLowerCase().includes(q)));return out.sort(sort==='Alphabetical'?(a,b)=>a.title.localeCompare(b.title):sort==='Oldest'?(a,b)=>Date.parse(a.date)-Date.parse(b.date):(a,b)=>Date.parse(b.date)-Date.parse(a.date))}
return {types,shapes,chooseConcepts,formationPoints,validItem,parseVault,mergeVault,selectVault}
});
