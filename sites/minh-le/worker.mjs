const HOSTS = new Set(['leminh.binhorizon.com','binhorizon.com','www.binhorizon.com','le-ngoc-tram.condosmore66.workers.dev']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const BOT = /bot\b|crawler|spider|headless|facebookexternalhit|preview|slurp|bingpreview|curl\/|wget\//i;
const clean = (s,n=120) => typeof s==='string' ? s.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,n) : '';
function hostOf(s){try{return new URL(s).hostname.toLowerCase()}catch{return ''}}
export function geoPoint(cf={}) {
  const lat=cf.latitude==null||cf.latitude===''?NaN:Number(cf.latitude);
  const lng=cf.longitude==null||cf.longitude===''?NaN:Number(cf.longitude);
  const valid=Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180;
  return {region:clean(cf.region),latitude:valid?lat:null,longitude:valid?lng:null,geo_source:valid?'cloudflare_ip':'unknown'};
}
export function attribution(a){
  const ref=hostOf(a.referrer), utm=clean(a.utm_source).toLowerCase();
  const channel=s=>/^(facebook|fb|meta)$/.test(s)?'Facebook':/^(google|bing|zalo|instagram|tiktok|youtube)$/.test(s)?s[0].toUpperCase()+s.slice(1):s;
  if(utm)return {source:channel(utm),basis:'utm',ref};
  if(ref&&!HOSTS.has(ref)){
    const known=[['Facebook',/(^|\.)facebook\.com$|^fb\.me$/],['Google',/(^|\.)google\.(com|[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2})$/],['Bing',/(^|\.)bing\.com$/],['Zalo',/(^|\.)zalo\.(me|vn)$/],['Instagram',/(^|\.)instagram\.com$/],['TikTok',/(^|\.)tiktok\.com$/],['YouTube',/(^|\.)youtube\.com$|^youtu\.be$/]];
    return {source:known.find(([,re])=>re.test(ref))?.[0]||ref,basis:'referrer',ref};
  }
  if(a.facebook_click===true)return {source:'Facebook',basis:'fbclid_hint',ref};
  if(ref&&HOSTS.has(ref))return {source:ref,basis:'internal_referrer',ref};
  return {source:'直接访问 / 未知',basis:ref?'internal_or_unknown':'direct_or_unknown',ref};
}
function json(data,status=200,headers={}){return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}})}
function cors(origin){return {'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}}
function allowedOrigin(request){const origin=request.headers.get('Origin')||'';try{const u=new URL(origin);return u.protocol==='https:'&&HOSTS.has(u.hostname)&&u.origin===origin?origin:null}catch{return null}}
async function authorized(request,env){
  const token=request.headers.get('Authorization')||'';
  if(!/^Bearer [A-Za-z0-9._-]+$/.test(token))return false;
  const r=await fetch(env.SUPABASE_URL+'/auth/v1/user',{headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:token}});
  if(!r.ok)return false;
  const user=await r.json();
  return Boolean(user.email_confirmed_at&&env.ADMIN_EMAILS.split(',').includes(String(user.email).toLowerCase()));
}
export function rangeFor(params,now=new Date()){
  const days=[1,7,30].includes(Number(params.get('days')))?Number(params.get('days')):7;
  const vnDay=new Date(now.getTime()+7*3600000).toISOString().slice(0,10);
  const end=new Date(vnDay+'T00:00:00+07:00');end.setDate(end.getDate()+1);
  return {start:new Date(end.getTime()-days*86400000).toISOString(),end:end.toISOString(),days};
}
async function report(request,env){
  if(!await authorized(request,env))return json({error:'请使用网站管理员账号登录。'},401);
  return queryReport(new URL(request.url).searchParams,env.DB);
}
export async function queryReport(p,db){
  const range=rangeFor(p),host=p.get('host')||'',source=clean(p.get('source')||'');
  if(host&&!HOSTS.has(host))return json({error:'无效网站'},400);
  const args=[range.start,range.end],conditions=['occurred_at >= ?','occurred_at < ?'];
  if(host){conditions.push('host = ?');args.push(host)}
  if(source){conditions.push('source = ?');args.push(source)}
  const base=conditions.join(' AND '), where=base+' AND is_bot = 0 AND is_test = 0';
  const q=(sql,values=args)=>db.prepare(sql).bind(...values);
  const offset=Math.min(100000,Math.max(0,Number(p.get('offset'))||0));
  const results=await db.batch([
    q(`SELECT COUNT(*) pv,COUNT(DISTINCT visitor_id) visitors,COUNT(DISTINCT ip) ips,COUNT(DISTINCT session_id) sessions,SUM(country='VN') vietnam_pv FROM traffic_events WHERE ${where}`),
    q(`SELECT source label,COUNT(*) count,COUNT(DISTINCT session_id) sessions FROM traffic_events WHERE ${where} GROUP BY source ORDER BY count DESC`),
    q(`SELECT country label,COUNT(*) count FROM traffic_events WHERE ${where} GROUP BY country ORDER BY count DESC`),
    q(`SELECT city label,COUNT(*) count FROM traffic_events WHERE ${where} AND country='VN' GROUP BY city ORDER BY count DESC`),
    q(`SELECT substr(datetime(occurred_at,'+7 hours'),1,10) label,COUNT(*) count FROM traffic_events WHERE ${where} GROUP BY label ORDER BY label`),
    q(`SELECT host,path,COUNT(*) count FROM traffic_events WHERE ${where} GROUP BY host,path ORDER BY count DESC LIMIT 20`),
    q(`SELECT host,utm_source,utm_medium,utm_campaign,COUNT(*) count FROM traffic_events WHERE ${where} AND utm_source<>'' GROUP BY host,utm_source,utm_medium,utm_campaign ORDER BY count DESC LIMIT 30`),
    q(`SELECT source_basis label,COUNT(*) count FROM traffic_events WHERE ${where} GROUP BY source_basis ORDER BY count DESC`),
    q(`SELECT occurred_at,host,path,ip,country,city,COALESCE(NULLIF(region,''),(SELECT g.region FROM traffic_events g WHERE g.ip=traffic_events.ip AND g.latitude IS NOT NULL ORDER BY g.occurred_at DESC LIMIT 1),'') region,COALESCE(latitude,(SELECT g.latitude FROM traffic_events g WHERE g.ip=traffic_events.ip AND g.latitude IS NOT NULL ORDER BY g.occurred_at DESC LIMIT 1)) latitude,COALESCE(longitude,(SELECT g.longitude FROM traffic_events g WHERE g.ip=traffic_events.ip AND g.latitude IS NOT NULL ORDER BY g.occurred_at DESC LIMIT 1)) longitude,CASE WHEN latitude IS NOT NULL THEN geo_source ELSE 'cloudflare_ip_latest' END geo_source,COALESCE(CASE WHEN latitude IS NOT NULL THEN occurred_at END,(SELECT g.occurred_at FROM traffic_events g WHERE g.ip=traffic_events.ip AND g.latitude IS NOT NULL ORDER BY g.occurred_at DESC LIMIT 1)) geo_observed_at,source,source_basis,referrer_host,utm_source,utm_medium,utm_campaign FROM traffic_events WHERE ${where} ORDER BY occurred_at DESC,event_id DESC LIMIT 50 OFFSET ?`,[...args,offset]),
    q(`SELECT COUNT(*) total,SUM(is_bot) bots,SUM(is_test) tests FROM traffic_events WHERE ${base}`),
    db.prepare('SELECT host,enabled_at FROM traffic_sites ORDER BY host')
  ]);
  if(results.some(r=>!r.success))throw Error('Database query failed');
  return json({range,host,source,timezone:'Asia/Ho_Chi_Minh',summary:results[0].results[0],sources:results[1].results,countries:results[2].results,cities:results[3].results,trend:results[4].results,pages:results[5].results,campaigns:results[6].results,bases:results[7].results,events:results[8].results,excluded:results[9].results[0],sites:results[10].results,offset,limit:50});
}
async function collect(request,env){
  const origin=allowedOrigin(request);
  if(!origin)return json({error:'Origin not allowed'},403);
  const headers=cors(origin);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return json({error:'Method not allowed'},405,headers);
  if(Number(request.headers.get('Content-Length'))>6000)return json({error:'Too large'},413,headers);
  const text=await request.text();if(text.length>6000)return json({error:'Too large'},413,headers);
  let a;try{a=JSON.parse(text)}catch{return json({error:'Invalid event'},400,headers)}
  if(!a||![a.event_id,a.visitor_id,a.session_id].every(s=>UUID.test(s)))return json({error:'Invalid identifier'},400,headers);
  if(typeof a.path!=='string'||!a.path.startsWith('/')||a.path.startsWith('//')||a.path.length>512||/[?#\u0000-\u001f]/.test(a.path))return json({error:'Invalid path'},400,headers);
  if(/^\/(admin|__analytics)(\/|$)/.test(a.path))return new Response(null,{status:204,headers});
  const ip=request.headers.get('CF-Connecting-IP');if(!ip)return json({error:'Client address unavailable'},503,headers);
  const recent=await env.DB.prepare("SELECT COUNT(*) n FROM traffic_events WHERE ip=? AND occurred_at>=strftime('%Y-%m-%dT%H:%M:%fZ','now','-1 minute')").bind(ip).first();
  if(recent.n>=120)return json({error:'Rate limited'},429,headers);
  const attr=attribution(a),ua=clean(request.headers.get('User-Agent'),250),cf=request.cf||{};
  const bot=BOT.test(ua)||cf.botManagement?.verifiedBot===true||a.automation===true;
  const point=geoPoint(cf);
  await env.DB.prepare(`INSERT OR IGNORE INTO traffic_events(event_id,host,path,visitor_id,session_id,ip,country,city,source,source_basis,referrer_host,utm_source,utm_medium,utm_campaign,utm_content,utm_term,is_bot,is_test,user_agent,region,latitude,longitude,geo_source) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(a.event_id,new URL(origin).hostname,clean(a.path,512),a.visitor_id,a.session_id,ip,clean(cf.country)||'未知',clean(cf.city)||'城市未知',attr.source,attr.basis,attr.ref,...['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>clean(a[k])),bot?1:0,a.test===true?1:0,ua,point.region,point.latitude,point.longitude,point.geo_source).run();
  return new Response(null,{status:204,headers});
}
export default {async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  try{
    if(path==='/__analytics/collect')return await collect(request,env);
    if(path==='/__analytics/report')return request.method==='GET'?await report(request,env):json({error:'Method not allowed'},405);
    if(path==='/__analytics/config')return json({url:env.SUPABASE_URL,key:env.SUPABASE_ANON_KEY});
    if(path==='/admin/traffic'||path==='/admin/traffic/'){
      const asset=await env.ASSETS.fetch(new Request(new URL('/traffic-admin',url),request));
      const r=new Response(asset.body,asset);r.headers.set('Cache-Control','no-store');r.headers.set('X-Robots-Tag','noindex, nofollow');return r;
    }
    const asset=await env.ASSETS.fetch(request);
    if(request.method==='GET'&&asset.status===200&&(asset.headers.get('Content-Type')||'').includes('text/html')&&!path.includes('traffic-admin')){
      return new HTMLRewriter().on('head',{element(e){e.append('<script defer src="/traffic-tracker.js" data-collector="https://leminh.binhorizon.com/__analytics/collect"></script>',{html:true})}}).transform(asset);
    }
    return asset;
  }catch(error){console.error('Traffic service failure',error?.message);return json({error:'统计服务暂时不可用，请稍后重试。'},503)}
}};
