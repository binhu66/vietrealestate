(()=>{
  'use strict';
  const panel=document.getElementById('ip-map-panel'),status=document.getElementById('ip-map-status'),label=document.getElementById('ip-map-label');
  let map,marker,current;
  const valid=r=>r.latitude!==null&&r.longitude!==null&&Number.isFinite(Number(r.latitude))&&Number.isFinite(Number(r.longitude))&&Math.abs(Number(r.latitude))<=90&&Math.abs(Number(r.longitude))<=180;
  function point(r){
    if(!valid(r))return;
    current=r;panel.hidden=false;label.textContent=r.ip+' · '+[r.country,r.region,r.city].filter(Boolean).join(' / ');
    const provenance=r.geo_source==='cloudflare_ip_latest'?'同IP最新估算':'访问时IP估算';const updated=r.geo_observed_at?' · 更新 '+new Date(r.geo_observed_at).toLocaleString('zh-CN'):'';status.textContent=provenance+' · Cloudflare'+updated;
    const center=[Number(r.longitude),Number(r.latitude)];
    const external=document.getElementById('ip-map-external');external.href='https://www.openstreetmap.org/?mlat='+center[1]+'&mlon='+center[0]+'#map=16/'+center[1]+'/'+center[0];
    try{
      if(!map){
        map=new maplibregl.Map({container:'ip-visit-map',style:'https://tiles.openfreemap.org/styles/liberty',center,zoom:15,attributionControl:true});
        map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
        marker=new maplibregl.Marker({color:'#2563eb'}).setLngLat(center).setPopup(new maplibregl.Popup().setText('IP 估算参考点')).addTo(map);
        map.on('load',()=>{map.resize();status.textContent='街道地图已加载 · '+provenance+' · Cloudflare'+updated});
        map.on('error',()=>{status.textContent='地图图层暂时不可用；可使用“在地图网站打开”。'});
      }else{marker.setLngLat(center);map.resize();map.jumpTo({center,zoom:15})}
    }catch{status.textContent='本页地图不可用，可使用“在地图网站打开”。'}
    panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
  window.addEventListener('bh:traffic-render',event=>{
    const data=event.detail||[];
    const table=document.getElementById('events');
    [...table.rows].forEach((row,i)=>{
      if(!data[i])return;
      while(row.cells.length>9)row.deleteCell(-1);
      const td=document.createElement('td'),button=document.createElement('button');button.type='button';button.textContent=valid(data[i])?'查看地图':'暂无坐标';button.disabled=!valid(data[i]);button.addEventListener('click',()=>point(data[i]));td.append(button);row.append(td);
    });
    if(!data.length||(current&&!data.some(r=>r.ip===current.ip))){panel.hidden=true;current=null}
  });
  document.getElementById('ip-map-city').onclick=()=>{if(map&&current)map.jumpTo({center:[Number(current.longitude),Number(current.latitude)],zoom:10})};
  document.getElementById('ip-map-street').onclick=()=>{if(map&&current)map.jumpTo({center:[Number(current.longitude),Number(current.latitude)],zoom:16})};
  document.getElementById('ip-map-close').onclick=()=>{panel.hidden=true};
  window.dispatchEvent(new Event('bh:map-ready'));
})();
