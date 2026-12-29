const assert=require('node:assert/strict');
const {canonical,results,searchURL}=require('./free-listening.js');
const track={title:'Test Track',user:{name:'Test Artist'},permalink:'/test-artist/test-track',is_streamable:true};
assert.equal(canonical(track.permalink),'https://audius.co/test-artist/test-track');
for(const p of ['//evil.com/x','https://evil.com/x','/a/../x','/a/b?x=1'])assert.equal(canonical(p),null);
assert.equal(results([track,track,{...track,title:'Other',is_streamable:false},{...track,title:'Gated',is_stream_gated:true},{...track,title:'Paid',is_purchaseable:true},{...track,title:'Explicit',is_explicit:true},{...track,title:'Unlisted',is_unlisted:true},{...track,title:'Blocked',stream_conditions:{purchase:true}},{...track,title:'Bad',permalink:'//evil.com/a'}]).length,1);
const u=new URL(searchURL('a & b',25));assert.equal(u.origin,'https://api.audius.co');assert.equal(u.pathname,'/v1/tracks/search');assert.equal(u.searchParams.get('query'),'a & b');assert.equal(u.searchParams.get('offset'),'25');assert.equal(u.searchParams.get('includePurchaseable'),'false');
console.log('Listening discovery: safe links, deduplication, gating, explicit flags, URL encoding and pagination passed.');
