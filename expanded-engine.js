/* Metadata research only. No audio, lyrics, or inferred content safety. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.IMAGIN8Expanded=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const normalize=v=>String(v||'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'');
const key=(title,artist)=>[title,artist].map(v=>normalize(v).replace(/[^\p{L}\p{N}]/gu,'')).join('|');
const words=s=>new Set(normalize(s).match(/[\p{L}\p{N}]+/gu)||[]);
const stop=new Set('the and with for from into that this their your song music dance theme story of in to a an on or my our'.split(' '));
const style={Contemporary:/ambient|experimental|classical|instrumental|folk|indie|electronic|soundtrack/,Lyrical:/folk|pop|soul|acoustic|piano|classical|instrumental/,Jazz:/jazz|funk|blues|soul|swing|pop/, 'Hip Hop':/hip.hop|rap|beats|funk|electronic|soul/,Ballet:/classical|instrumental|piano|orchestral|chamber/,Tap:/jazz|swing|blues|funk|big.band/, 'Musical Theater':/musical|soundtrack|theatr|cabaret|opera|pop/,Acro:/instrumental|classical|electronic|ambient|soundtrack/};
function validate(data){
 if(data?.version!==1||!Array.isArray(data.rows)||data.count!==data.rows.length||data.count<100000)throw Error('Expanded catalog failed verification');
 const seen=new Set(),counts={F:0,W:0};
 for(const r of data.rows){
  if(!Array.isArray(r)||r.length!==6||typeof r[0]!=='string'||!r[0].trim()||typeof r[1]!=='string'||!r[1].trim()||typeof r[2]!=='string'||!Number.isInteger(r[3])||!['F','W'].includes(r[4])||typeof r[5]!=='string')throw Error('Malformed catalog record');
  const k=key(r[0],r[1]);if(seen.has(k))throw Error('Duplicate catalog record');seen.add(k);counts[r[4]]++;
 }
 if(counts.F!==data.sources.F||counts.W!==data.sources.W)throw Error('Invalid source totals');
 return data;
}
function search(rows,theme,filters,{related=[],recent=[],query='',count=600,random=Math.random}={}){
 const direct=[...words(theme)].filter(v=>v.length>2&&!stop.has(v)),extra=new Set(related.flatMap(t=>[...words(t)]).filter(v=>v.length>2&&!stop.has(v)&&!direct.includes(v)));
 const q=normalize(query).trim(),recentSet=new Set(recent),pattern=style[filters.genre],ranked=[];
 for(const row of rows){
  const [title,artist,genre,year,source,id]=row, g=normalize(genre),t=normalize(title);
  // Explicit instrumental labels only in youth and instrumental-filtered research.
  const instrumental=/\binstrumental\b/.test(t+' '+g),vocal=/\bvocals?\b/.test(t);
  if((/^(Mini|Junior)/.test(filters.age)||filters.vocals==='Instrumental')&&!instrumental)continue;
  if(filters.vocals==='Vocals'&&(!vocal||instrumental))continue;
  if(filters.era&&filters.era!=='Any era'){
   const era=year?(year<1930?'1920s and earlier':Math.floor(year/10)*10+'s'):'Unclassified';
   if(era!==filters.era)continue;
  }
  if(q&&!normalize(title+' '+artist+' '+genre).includes(q))continue;
  const ts=words(title),hits=direct.filter(w=>ts.has(w)).length,similar=[...extra].filter(w=>ts.has(w)).length;
  const styleMatch=pattern&&pattern.test(g);
  if(!q&&!hits&&!similar&&!styleMatch&&direct.length)continue;
  const k=key(title,artist);
  const base=hits*14+similar*5+(styleMatch?4:0)+(source==='W'?1.5:0)+(q?10:0)-(recentSet.has(k)?30:0);
  ranked.push({row,key:k,base:base+random()*2,hits,similar,styleMatch:!!styleMatch});
 }
 ranked.sort((a,b)=>b.base-a.base);
 // Diversify each batch, without discarding the rest of the matching pool.
 const output=[],artists=new Map(),deferred=[];
 for(const item of ranked){const artist=normalize(item.row[1]),n=artists.get(artist)||0;if(n>=2){deferred.push(item);continue}artists.set(artist,n+1);output.push(item)}
 return {matches:ranked.length,items:output.concat(deferred).slice(0,count)};
}
return {key,validate,search};
});
