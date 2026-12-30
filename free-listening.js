/* Metadata discovery only. Playback is handled by the official Audius site. */
(function(root){
'use strict';
const PAGE=25, API='https://api.audius.co/v1/tracks/search';
function normalize(s){return String(s||'').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')}
function canonical(permalink){
 if(typeof permalink!=='string'||!/^\/[\w.%~-]+\/[\w.%~-]+$/.test(permalink))return null;
 const u=new URL(permalink,'https://audius.co');
 return u.origin==='https://audius.co'?u.href:null;
}
function results(rows){
 const seen=new Set(),out=[];
 for(const t of Array.isArray(rows)?rows:[]){
  if(!t||t.is_streamable!==true||t.is_stream_gated||t.is_gated||t.is_purchaseable||t.is_purchasable||t.is_hidden||t.is_unlisted||t.is_delete||t.is_deleted||t.stream_conditions||t.access_authorities?.length||t.is_explicit===true)continue;
  const title=typeof t.title==='string'?t.title.trim():'',artist=typeof t.user?.name==='string'?t.user.name.trim():'',url=canonical(t.permalink);
  const key=normalize(title)+'|'+normalize(artist);
  if(!title||!artist||!url||seen.has(key))continue;
  seen.add(key);out.push({title,artist,url,key,genre:t.genre||'',duration:Number(t.duration)||0});
 }
 return out;
}
function searchURL(query,offset=0){const u=new URL(API);u.searchParams.set('query',query);u.searchParams.set('limit',String(PAGE));u.searchParams.set('offset',String(offset));u.searchParams.set('includePurchaseable','false');u.searchParams.set('app_name','IMAGIN8 623');return u.href}
if(typeof module!=='undefined'&&module.exports)module.exports={canonical,normalize,results,searchURL};
if(!root?.document)return;
root.IMAGIN8FreeListening={results};
const d=root.document;
const el=(tag,text)=>{const n=d.createElement(tag);if(text!==undefined)n.textContent=text;return n};
function link(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function setup(){
 const anchor=d.getElementById('musicResults');if(!anchor||d.getElementById('freeListening'))return;
 const panel=el('section');panel.id='freeListening';panel.className='panel';panel.setAttribute('aria-labelledby','freeListeningHeading');
 const heading=el('h3','Free Listening · Audius');heading.id='freeListeningHeading';
 const desc=el('p','Discover artist-uploaded music and open the exact track on Audius to listen. Audius reports millions of tracks; the number of free, available recordings has not been independently counted. The separate 10,000,000-song catalog contains metadata, not guaranteed streams.');
 const notice=el('p','Internet required. Review every recording for lyrics, age suitability and classroom use. This search feature does not store or download audio.');notice.className='notice';
 const label=el('label','Song, artist or genre');label.htmlFor='freeListeningQuery';
 const input=el('input');input.id='freeListeningQuery';input.type='search';input.maxLength=150;input.placeholder='E.g. instrumental hip hop';
 const button=el('button','Find free listening options');button.type='button';button.className='primary';
 const status=el('p');status.setAttribute('role','status');
 const list=el('div');const more=el('button','More results');more.type='button';more.hidden=true;
 const terms=el('p','Search uses Audius’s public metadata service. ');terms.append(link('API terms','https://redirect.audius.co/documents/ApiTerms.pdf'),' · ',link('Audius privacy policy','https://audius.co/privacy'),' · ',link('Open Audius','https://audius.co/'));
 panel.append(heading,desc,notice,label,input,button,status,list,more,terms);anchor.before(panel);
 let active='',offset=0,pending=false,seen=new Set(),generation=0;
 async function run(append=false){
  if(pending)return;
  const query=append?active:input.value.trim();
  if(!query){status.textContent='Enter a song title, artist or genre.';return}
  if(/^(Mini|Junior)/i.test(d.getElementById('musicAge')?.value||'')){status.textContent='Free listening discovery is not age-verified. Change to an adult/open age setting for teacher-only research.';return}
  if(!append){active=query;offset=0;seen.clear();list.replaceChildren()}
  const runId=++generation;pending=true;button.disabled=true;more.disabled=true;status.textContent='Searching Audius…';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const r=await fetch(searchURL(query,offset),{signal:controller.signal,credentials:'omit',cache:'no-store'});
   if(!r.ok)throw Error('Service unavailable');
   const data=await r.json();if(!Array.isArray(data.data))throw Error('Invalid response');
   if(runId!==generation)return;
   const rows=results(data.data);offset+=data.data.length;
   for(const track of rows){
    if(seen.has(track.key))continue;seen.add(track.key);
    const card=el('article');card.className='song';const info=el('p',[track.genre,track.duration>0?Math.floor(track.duration/60)+':'+String(track.duration%60).padStart(2,'0'):''].filter(Boolean).join(' • '));
    const a=link('Listen on Audius',track.url);a.className='youtube';
    card.append(el('strong',track.title),el('div',track.artist),info,a);list.append(card);
   }
   more.hidden=data.data.length<PAGE;
   status.textContent=seen.size?seen.size+' listening candidates found. Availability is determined by Audius.':'No eligible free listening candidates in this batch. Try another search or open Audius.';
  }catch(e){status.textContent='Audius search is unavailable. No charges or downloads were initiated. Retry or use Open Audius below.';more.hidden=true}
  finally{clearTimeout(timer);pending=false;button.disabled=false;more.disabled=false}
 }
 button.onclick=()=>run();more.onclick=()=>run(true);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run()}});
 root.imagin8FindFree=function(query){input.value=query;panel.scrollIntoView({behavior:'smooth',block:'start'});input.focus();run()};
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',setup);else setup();
})(typeof window!=='undefined'?window:null);
