import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
// Read-only aggregates: never select or emit raw IPs or browser identifiers.
const node=process.execPath;
const wrangler=process.env.WRANGLER_CLI;
if(!wrangler)throw Error('Set WRANGLER_CLI to the official Wrangler CLI installation path');
const now=new Date(),defaultDay=new Date(now.getTime()+7*3600000-86400000).toISOString().slice(0,10);
const day=process.argv[2]||defaultDay;
if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||new Date(day+'T00:00:00Z').toISOString().slice(0,10)!==day)throw Error('Expected YYYY-MM-DD');
const start=new Date(day+'T00:00:00+07:00').toISOString(),end=new Date(Date.parse(start)+86400000).toISOString();
const base=`occurred_at >= '${start}' AND occurred_at < '${end}'`,where=base+' AND is_bot=0 AND is_test=0';
const queries=[
  'SELECT host,enabled_at FROM traffic_sites ORDER BY host',
  `SELECT host,COUNT(*) pv,COUNT(DISTINCT visitor_id) visitors,COUNT(DISTINCT session_id) sessions,COUNT(DISTINCT ip) ips,SUM(country='VN') vietnam_pv FROM traffic_events WHERE ${where} GROUP BY host ORDER BY pv DESC`,
  `SELECT host,source,source_basis,COUNT(*) pv,COUNT(DISTINCT session_id) sessions FROM traffic_events WHERE ${where} GROUP BY host,source,source_basis ORDER BY pv DESC`,
  `SELECT host,country,COUNT(*) pv FROM traffic_events WHERE ${where} GROUP BY host,country ORDER BY pv DESC`,
  `SELECT host,city,COUNT(*) pv FROM traffic_events WHERE ${where} AND country='VN' GROUP BY host,city ORDER BY pv DESC`,
  `SELECT host,utm_source,utm_medium,utm_campaign,COUNT(*) pv FROM traffic_events WHERE ${where} AND utm_source<>'' GROUP BY host,utm_source,utm_medium,utm_campaign ORDER BY pv DESC LIMIT 50`,
  `SELECT host,path,COUNT(*) pv FROM traffic_events WHERE ${where} GROUP BY host,path ORDER BY pv DESC LIMIT 30`,
  `SELECT host,SUM(is_bot) bots,SUM(is_test) tests,COUNT(*) all_collected_events FROM traffic_events WHERE ${base} GROUP BY host`,
  'SELECT host,MAX(occurred_at) last_collected_at FROM traffic_events GROUP BY host'
];
const output=execFileSync(node,[wrangler,'d1','execute','binhorizon-traffic','--remote','--command',queries.join(';')+';','--json'],{cwd:fileURLToPath(new URL('.',import.meta.url)),encoding:'utf8',timeout:60000,maxBuffer:5*1024*1024});
const results=JSON.parse(output);
if(results.length!==queries.length||results.some(r=>!r.success))throw Error('Incomplete database response');
const keys=['sites','summary','sources','countries','vietnam_cities','campaigns','pages','excluded','latest_collection'];
console.log(JSON.stringify({date:day,timezone:'Asia/Ho_Chi_Minh',start,end,generated_at:now.toISOString(),...Object.fromEntries(keys.map((k,i)=>[k,results[i].results]))},null,2));
