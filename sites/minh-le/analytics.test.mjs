import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker,{attribution,rangeFor,geoPoint} from './worker.mjs';
test('geolocation accepts only valid provider coordinates and preserves missing values',()=>{
  assert.deepEqual(geoPoint({region:'Ontario',latitude:'43.65',longitude:'-79.38'}),{region:'Ontario',latitude:43.65,longitude:-79.38,geo_source:'cloudflare_ip'});
  assert.equal(geoPoint({}).latitude,null);
  assert.equal(geoPoint({latitude:'',longitude:''}).latitude,null);
  assert.equal(geoPoint({latitude:91,longitude:0}).latitude,null);
  assert.equal(geoPoint({latitude:'0',longitude:'0'}).latitude,0);
});
test('referrer matching never mistakes lookalike domains for Facebook',()=>{
  assert.equal(attribution({referrer:'https://l.facebook.com/l.php?secret=value'}).source,'Facebook');
  assert.equal(attribution({referrer:'https://facebook.com.attacker.example/'}).source,'facebook.com.attacker.example');
  assert.equal(attribution({referrer:'https://google.com.evil.example/'}).source,'google.com.evil.example');
});
test('UTM takes precedence, fbclid is explicitly only a hint, and unknown stays unknown',()=>{
  assert.deepEqual(attribution({utm_source:'ZALO',facebook_click:true,referrer:'https://facebook.com/'}),{source:'Zalo',basis:'utm',ref:'facebook.com'});
  assert.equal(attribution({facebook_click:true}).basis,'fbclid_hint');
  assert.equal(attribution({}).source,'直接访问 / 未知');
  assert.equal(attribution({referrer:'https://leminh.binhorizon.com/'}).basis,'internal_referrer');
});
test('Vietnam calendar boundary works before and after local midnight',()=>{
  assert.equal(rangeFor(new URLSearchParams('days=1'),new Date('2026-12-09T16:59:59Z')).start,'2026-12-08T17:00:00.000Z');
  assert.equal(rangeFor(new URLSearchParams('days=1'),new Date('2026-12-09T17:00:00Z')).start,'2026-12-09T17:00:00.000Z');
  const r=rangeFor(new URLSearchParams('days=7'),new Date('2026-12-09T17:00:00Z'));
  assert.equal(new Date(r.end)-new Date(r.start),7*86400000);
});
const payload=()=>({event_id:crypto.randomUUID(),visitor_id:crypto.randomUUID(),session_id:crypto.randomUUID(),path:'/',utm_source:'facebook',test:true,automation:true});
const request=(body,origin='https://leminh.binhorizon.com')=>new Request('https://leminh.binhorizon.com/__analytics/collect',{method:'POST',headers:{Origin:origin,'CF-Connecting-IP':'192.0.2.1','User-Agent':'Browser'},body:JSON.stringify(body)});
test('collector blocks arbitrary origins and cannot accept forged host or geo fields',async()=>{
  assert.equal((await worker.fetch(request(payload(),'https://unrelated.example'),{})).status,403);
  let values;
  const env={DB:{prepare:sql=>({bind(...v){values=v;return this},async first(){return {n:0}},async run(){return {success:true}}})}};
  const r=request({...payload(),host:'forged.example',ip:'1.1.1.1',country:'VN',city:'Fake'});Object.defineProperty(r,'cf',{value:{country:'CA',city:'Toronto'}});
  assert.equal((await worker.fetch(r,env)).status,204);
  assert.equal(values[1],'leminh.binhorizon.com');assert.equal(values[5],'192.0.2.1');assert.equal(values[6],'CA');assert.equal(values[7],'Toronto');assert.equal(values[16],1);assert.equal(values[17],1);
});
test('collector rejects invalid IDs and URLs carrying query data',async()=>{
  assert.equal((await worker.fetch(request({...payload(),event_id:'bad'}),{})).status,400);
  assert.equal((await worker.fetch(request({...payload(),path:'/contact?email=private'}),{})).status,400);
});
test('admin pages do not produce analytics records',async()=>{
  assert.equal((await worker.fetch(request({...payload(),path:'/admin/traffic'}),{})).status,204);
});
test('unauthenticated report fails before any data is queried',async()=>{
  const r=await worker.fetch(new Request('https://leminh.binhorizon.com/__analytics/report'),{});assert.equal(r.status,401);assert.equal(r.headers.get('Cache-Control'),'no-store');
});
test('valid but non-admin Supabase account is not allowed to read data',async()=>{
  const original=globalThis.fetch;globalThis.fetch=async()=>Response.json({email:'visitor@example.com',email_confirmed_at:'2026-01-01'});
  try{const r=await worker.fetch(new Request('https://leminh.binhorizon.com/__analytics/report',{headers:{Authorization:'Bearer valid.jwt.token'}}),{SUPABASE_URL:'https://example.supabase.co',SUPABASE_ANON_KEY:'public',ADMIN_EMAILS:'admin@example.com'});assert.equal(r.status,401)}finally{globalThis.fetch=original}
});
test('database report excludes tests/bots, uses bound filters and a bounded page',async()=>{
  const original=globalThis.fetch;globalThis.fetch=async()=>Response.json({email:'admin@example.com',email_confirmed_at:'2026-01-01'});const queries=[];
  const env={SUPABASE_URL:'https://example.supabase.co',SUPABASE_ANON_KEY:'public',ADMIN_EMAILS:'admin@example.com',DB:{prepare(sql){const q={sql,values:[],bind(...v){this.values=v;return this}};queries.push(q);return q},async batch(qs){return qs.map(()=>({success:true,results:[{pv:0}]}))}}};
  try{const r=await worker.fetch(new Request('https://leminh.binhorizon.com/__analytics/report?host=leminh.binhorizon.com&source=Facebook',{headers:{Authorization:'Bearer valid.jwt.token'}}),env);assert.equal(r.status,200);assert.ok(queries[0].sql.includes('is_bot = 0 AND is_test = 0'));assert.ok(queries[8].sql.includes('LIMIT 50 OFFSET ?'));assert.ok(queries[0].values.includes('leminh.binhorizon.com'));assert.ok(queries[0].values.includes('Facebook'))}finally{globalThis.fetch=original}
});
test('admin UI and tracker scripts have valid syntax',()=>{
  new vm.Script(readFileSync(new URL('./dist/traffic-admin.html',import.meta.url),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]);
  new vm.Script(readFileSync(new URL('./dist/traffic-tracker.js',import.meta.url),'utf8'));
});
