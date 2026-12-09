import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {queryReport} from './worker.mjs';

const execute=promisify(execFile),cwd=fileURLToPath(new URL('.',import.meta.url));
const wrangler=process.env.WRANGLER_CLI||fileURLToPath(new URL('./node_modules/wrangler/bin/wrangler.js',import.meta.url));
const port=Number(process.env.TRAFFIC_CONSOLE_PORT||8799);
const localHost=new Set(['127.0.0.1:'+port,'localhost:'+port]);
const assets=new Map([
  ['/','traffic-admin.html'],['/admin/traffic','traffic-admin.html'],['/admin/traffic/','traffic-admin.html'],
  ['/traffic-map.js','traffic-map.js'],['/vendor/maplibre-gl.js','vendor/maplibre-gl.js'],['/vendor/maplibre-gl.css','vendor/maplibre-gl.css']
]);
const literal=v=>v===null?'NULL':typeof v==='number'&&Number.isFinite(v)?String(v):"'"+String(v).replaceAll("'","''")+"'";
let busy=null;
const db={
  prepare(sql){return {sql,values:[],bind(...values){this.values=values;return this}}},
  async batch(queries){
    if(busy)throw Error('Another statistics query is still running');
    const command=queries.map(q=>{let i=0;const sql=q.sql.replace(/\?/g,()=>literal(q.values[i++]));if(i!==q.values.length)throw Error('Parameter mismatch');return sql}).join(';')+';';
    busy=execute(process.execPath,[wrangler,'d1','execute','binhorizon-traffic','--remote','--command',command,'--json'],{cwd,timeout:60000,maxBuffer:8*1024*1024});
    try{const {stdout}=await busy;return JSON.parse(stdout)}finally{busy=null}
  }
};
const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
  if(!localHost.has(req.headers.host)){res.writeHead(403);res.end('Local access only');return}
  if(req.method!=='GET'){res.writeHead(405);res.end('Read-only console');return}
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  try{
    if(url.pathname==='/__analytics/report'){
      if(req.headers['sec-fetch-site']==='cross-site'){res.writeHead(403);res.end('Local access only');return}
      const response=await queryReport(url.searchParams,db);res.writeHead(response.status,{'Content-Type':'application/json; charset=utf-8'});res.end(await response.text());return;
    }
    const file=assets.get(url.pathname);if(!file){res.writeHead(404);res.end('Not found');return}
    const type=file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':'application/javascript';
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8'});res.end(await readFile(new URL('./dist/'+file,import.meta.url)));
  }catch(error){
    res.writeHead(503,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({error:'统计查询暂时失败，请重试。'}));console.error(error.message);
  }
});
server.listen(port,'127.0.0.1',()=>console.log('Private traffic console: http://127.0.0.1:'+port));
process.on('SIGTERM',()=>server.close());process.on('SIGINT',()=>server.close());
