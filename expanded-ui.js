(function(){
'use strict';
const E=window.IMAGIN8Expanded,historyKey='imagin8.expanded.recent.v1';
let catalogPromise;
function load(){
 if(!catalogPromise)catalogPromise=fetch('./expanded-catalog.json?v=040').then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()}).then(E.validate).catch(e=>{catalogPromise=null;throw e});
 return catalogPromise;
}
window.loadImagin8ExpandedCatalog=load;
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function readHistory(){try{const x=JSON.parse(sessionStorage.getItem(historyKey)||'[]');return Array.isArray(x)?x:[]}catch{return []}}
window.renderExpandedCatalog=function(section,theme,filters,curated,shortlist){
 const title=node('h4','Expanded song discovery');
 const summary=node('p','Loading the expanded song catalog…');
 const warn=node('p','Research leads only: genre and theme are metadata hints, not verified music content, tempo, mood, lyrics or age suitability. Review every exact recording. Mini/Junior and instrumental filters require an instrumental metadata label; vocal-only requires a vocal label. Missing genre or year may limit results.','notice');
 const search=node('input');search.type='search';search.placeholder='Find a title, artist or genre';search.setAttribute('aria-label','Search expanded music catalog');
 const go=node('button','Search expanded catalog','primary');go.type='button';
 const status=node('p','');status.setAttribute('role','status');
 const list=node('div'),more=node('button','Discover 20 more songs','more');more.type='button';more.disabled=true;
 const credit=node('p','Metadata: Free Music Archive (FMA), Defferrard et al., CC BY 4.0; Wikidata, CC0. Titles/artist names deduplicated and selected; no recordings included.');
 for(const [label,url] of [['FMA dataset','https://github.com/mdeff/fma'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],['Wikidata','https://www.wikidata.org/wiki/Wikidata:Licensing']]){
  const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';credit.append(' · ',a);
 }
 section.append(title,summary,warn,search,go,status,list,more,credit);
 let items=[],pos=0,run=0,data=null;
 const excluded=new Set(curated.map(t=>E.key(t.title,t.artist)));
 function page(){
  const batch=items.slice(pos,pos+20);pos+=batch.length;
  for(const item of batch){
   const [t,a,g,y,s,id]=item.row;
   const card=node('article',undefined,'song');
   card.append(node('strong',t),node('div',a,'artist'),node('p',[g||'Genre unclassified',y?'Catalog release '+y:'Year unclassified',s==='F'?'FMA':'Wikidata'].join(' • ')),node('p',item.hits?'Title keyword match':item.similar?'Related title keyword':item.styleMatch?'Genre-style lead':'Catalog search match'));
   const links=node('div',undefined,'links'),q=encodeURIComponent(t+' '+a);
   for(const [label,url,cls] of [['Apple Music','https://music.apple.com/us/search?term='+q,'apple'],['Spotify','https://open.spotify.com/search/'+q,'spotify']]){
    const link=node('a',label,cls);link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link);
   }
   if(s==='W'&&/^Q\d+$/.test(id)){const link=node('a','Metadata source');link.href='https://www.wikidata.org/wiki/'+id;link.target='_blank';link.rel='noopener noreferrer';links.append(link)}
   card.append(links,shortlist.button(t,a));list.append(card);
  }
  try{sessionStorage.setItem(historyKey,JSON.stringify([...new Set([...batch.map(x=>x.key),...readHistory()])].slice(0,500)))}catch{}
  more.disabled=pos>=items.length;status.textContent=items.length?pos.toLocaleString()+' of '+items.length.toLocaleString()+' available leads shown. Review recordings before use.':'No catalog leads with these filters. Try a title/artist or adjust era, age or vocal preference.';
  return batch.length;
 }
 async function perform(){
  const seq=++run;go.disabled=true;more.disabled=true;list.replaceChildren();status.textContent='Searching song metadata…';
  try{
   data=await load();if(seq!==run||!section.isConnected)return;
   summary.textContent=data.count.toLocaleString()+' additional unique title/artist combinations • '+data.sources.F.toLocaleString()+' FMA • '+data.sources.W.toLocaleString()+' Wikidata';
   const qs=window.IMAGIN8Studio.catalogRelatedTerms(theme);
   const result=E.search(data.rows,theme,filters,{related:qs,recent:readHistory(),query:search.value,count:data.count});
   items=result.items.filter(i=>!excluded.has(i.key));pos=0;page();
  }catch(e){if(seq===run){summary.textContent='Expanded catalog could not load.';status.textContent='Reconnect and retry. Curated recommendations remain available.'}}
  finally{if(seq===run)go.disabled=false}
 }
 more.onclick=page;go.onclick=perform;search.onkeydown=e=>{if(e.key==='Enter')perform()};setTimeout(perform,0);
 return ()=>more.disabled?0:page();
};
})();
