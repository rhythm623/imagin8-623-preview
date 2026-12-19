'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const eng=require('./studio-engine.js');
const ideas=[['A','friendship'],['B','mystery'],['C','joy'],['D','friendship']];
const result=eng.chooseConcepts(ideas,'friendship','Joyful','Develop My Idea',new Set(),()=>0.5);
assert.deepEqual(result.slice(0,2).map(x=>x[0]),['A','D']);
assert.equal(eng.chooseConcepts(ideas,'friendship','Joyful','Develop My Idea',new Set(['A','D']),()=>0.5)[0][0],'B');
for(const shape of eng.shapes){for(let n=1;n<=30;n++){let p=eng.formationPoints(n,shape);assert.equal(p.length,n);for(let xy of p){assert.ok(xy.every(v=>Number.isFinite(v)&&v>=0&&v<=100));}assert.equal(new Set(p.map(x=>x.join(','))).size,n)}}
assert.throws(()=>eng.formationPoints(31,'Circle'));assert.throws(()=>eng.formationPoints(2,'unknown'));
const item={id:'1',type:'Note',title:'Alpha',body:'example',date:'2026-12-19T00:00:00Z',favorite:true};
const second={id:'1',type:'Note',title:'Beta',body:'second',date:'2026-12-18T00:00:00Z'};
assert.equal(eng.parseVault(JSON.stringify([item])).length,1);
assert.throws(()=>eng.parseVault(JSON.stringify([{...item,type:'Formation Generator',body:'{"n":9999,"shape":"Circle"}'}])));
assert.throws(()=>eng.parseVault('not JSON'));assert.throws(()=>eng.parseVault('[null]'));
let merged=eng.mergeVault([item],[item,second]);assert.equal(merged.added,1);assert.equal(merged.items.length,2);assert.notEqual(merged.items[0].id,merged.items[1].id);
assert.equal(eng.selectVault(merged.items,{favorites:true}).length,1);assert.equal(eng.selectVault(merged.items,{query:'SECOND'})[0].title,'Beta');assert.equal(eng.selectVault(merged.items,{sort:'Oldest'})[0].title,'Beta');
const ctx=vm.createContext({window:{},console});vm.runInContext(fs.readFileSync(__dirname+'/music-library.js','utf8'),ctx);const library=ctx.window.IMAGIN8MusicLibrary,stats=library.getStats();assert.equal(stats.total,127);assert.equal(stats.appleVerified,4);
console.log('PASS: concept relevance and non-repeat preference; all 150 formation combinations; Vault validation, merge/deduplication, search, filtering, sorting; 127-track library and four direct links.');
