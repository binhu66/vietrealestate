(()=>{
  'use strict';if(window.__binhorizonTraffic)return;window.__binhorizonTraffic=true;
  const endpoint=document.currentScript?.dataset.collector||'https://leminh.binhorizon.com/__analytics/collect';
  const supported=['leminh.binhorizon.com','binhorizon.com','www.binhorizon.com','le-ngoc-tram.condosmore66.workers.dev'];
  if(!supported.includes(location.hostname))return;
  const get=(store,key)=>{try{return store.getItem(key)}catch{return null}},set=(store,key,v)=>{try{store.setItem(key,v)}catch{}};
  let ls,ss;try{ls=localStorage;ss=sessionStorage}catch{}
  const excluded=()=>get(ls,'bh_analytics_exclude')==='1'||/^\/(admin|__analytics)(\/|$)/.test(location.pathname);
  const uid=()=>crypto.randomUUID();let visitor=get(ls,'bh_visitor_v1')||uid();set(ls,'bh_visitor_v1',visitor);
  let session;try{session=JSON.parse(get(ss,'bh_session_v1'))}catch{}
  const uuid=/^[0-9a-f-]{36}$/i;
  if(!session||!uuid.test(session.id)||!Number.isFinite(session.at)||Date.now()-session.at>1800000)session={id:uid(),at:Date.now(),attribution:null};
  if(new URLSearchParams(location.search).get('analytics_test')==='1')set(ss,'bh_analytics_test','1');
  let lastPath=null;
  function send(){
    if(excluded()||document.visibilityState==='prerender')return;
    if(lastPath===location.pathname)return;lastPath=location.pathname;
    const p=new URLSearchParams(location.search),utm=p.get('utm_source');
    if(Date.now()-session.at>1800000)session={id:uid(),at:Date.now(),attribution:null};
    if(!session.attribution||utm||p.has('fbclid'))session.attribution={referrer:document.referrer||'',...Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>[k,(p.get(k)||'').slice(0,120)])),facebook_click:p.has('fbclid')};
    session.at=Date.now();set(ss,'bh_session_v1',JSON.stringify(session));
    const payload={event_id:uid(),visitor_id:visitor,session_id:session.id,path:location.pathname,...session.attribution,test:get(ss,'bh_analytics_test')==='1',automation:navigator.webdriver===true};
    // Referrer paths/query values and click IDs never leave the browser.
    try{payload.referrer=payload.referrer?new URL(payload.referrer).origin:''}catch{payload.referrer=''}
    const body=JSON.stringify(payload);
    const deliver=()=>fetch(endpoint,{method:'POST',body,headers:{'Content-Type':'text/plain'},mode:'cors',credentials:'omit',keepalive:true}).then(r=>{if(!r.ok&&r.status!==429)throw Error('not recorded')});
    deliver().catch(()=>setTimeout(()=>deliver().catch(()=>{}),3000));
  }
  if(document.prerendering)document.addEventListener('prerenderingchange',send,{once:true});else send();
  for(const method of ['pushState','replaceState']){const original=history[method];history[method]=function(...args){const result=original.apply(this,args);queueMicrotask(send);return result}}
  addEventListener('popstate',send);
})();
