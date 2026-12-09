// Preserve old personal-site map links while routing to the main platform.
if(/^\/map(?:\.html)?\/?$/.test(location.pathname)){location.replace('https://binhorizon.com/ban-do'+location.search);}
const pageTitle=document.title;
const supported=['vi','en','zh','ru','ko'];
const picker=document.getElementById('language');
const requested=new URLSearchParams(location.search).get('lang');
let language=supported.includes(requested)?requested:'vi';
const labels={vi:{title:'Bảng nhu cầu bất động sản',done:'Đã tạo bảng để tải về. Chưa gửi cho Minh Le.',note:'Chỉ lưu trên thiết bị; chưa gửi cho Minh Le.'},en:{title:'Property requirements',done:'Your table is ready to download. Nothing was sent to Minh Le.',note:'Saved on your device only; not sent to Minh Le.'},zh:{title:'置业需求表',done:'已生成可下载的中文需求表，尚未发送给 Minh Le。',note:'仅保存到你的设备，尚未发送给 Minh Le。'},ru:{title:'Таблица пожеланий к недвижимости',done:'Таблица готова к скачиванию. Minh Le ничего не отправлено.',note:'Только на вашем устройстве; Minh Le не отправлено.'},ko:{title:'부동산 요구사항 표',done:'다운로드할 표가 준비되었습니다. Minh Le에게 전송되지 않았습니다.',note:'기기에만 저장되며 Minh Le에게 전송되지 않습니다.'}};
function applyLanguage(next){
 if(!supported.includes(next))return;language=next;picker.value=next;document.documentElement.lang=next;
 document.querySelectorAll('[data-vi]').forEach(el=>{el.innerHTML=el.dataset[next];});
 document.querySelectorAll('a[href]').forEach(a=>{const original=a.dataset.originalHref||a.getAttribute('href');if(!a.dataset.originalHref)a.dataset.originalHref=original;if(/^(index|charmora-city|libera-nha-trang|la-tien-villa|the-arena-cam-ranh|map)\.html/.test(original)||original.startsWith('https://binhorizon.com/ban-do')){const u=new URL(original,location.href);u.searchParams.set('lang',next);a.setAttribute('href',u.href);}});
 const feedback=document.getElementById('feedback');if(feedback)feedback.textContent='';
 document.title=pageTitle+' | '+({vi:'Tiếng Việt',en:'English',zh:'中文',ru:'Русский',ko:'한국어'}[next]);
}
picker.addEventListener('change',()=>applyLanguage(picker.value));applyLanguage(language);
const form=document.getElementById('brief');
if(form){
 if(new URLSearchParams(location.search).get('project')==='charmora-city')document.getElementById('area').value='Charmora City, Nha Trang';
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 form.addEventListener('submit',event=>{event.preventDefault();const rows=[...form.querySelectorAll('tbody tr')].map(row=>{const control=row.querySelector('input,select,textarea');const value=control.tagName==='SELECT'?control.selectedOptions[0].textContent:control.value;return '<tr><th>'+esc(row.querySelector('label').textContent)+'</th><td>'+esc(value).replace(/\n/g,'<br>')+'</td></tr>';}).join('');
 const html='<!doctype html><html lang="'+language+'"><meta charset="utf-8"><title>'+labels[language].title+'</title><style>body{font:16px/1.8 system-ui;max-width:900px;margin:50px auto;padding:20px;color:#092833}table{border-collapse:collapse;width:100%}th,td{border:1px solid #aab9be;padding:16px;text-align:left;vertical-align:top}th{width:30%;background:#edf2f2}p{color:#586a71}</style><h1>'+labels[language].title+'</h1><p>Minh Le · Vietnam Real Estate</p><table>'+rows+'</table><p>'+labels[language].note+'</p></html>';
 const blob=new Blob(['\uFEFF',html],{type:'text/html;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Minh-Le-requirements-'+language+'.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);document.getElementById('feedback').textContent=labels[language].done;});
 document.getElementById('print-brief').addEventListener('click',()=>window.print());
}

// Decorative background video with user pause and reduced-motion support.
(()=>{const video=document.getElementById('hero-video'),toggle=document.getElementById('hero-toggle');if(!video||!toggle)return;video.muted=true;const words={vi:['Tạm dừng video nền','Phát video nền'],en:['Pause background video','Play background video'],zh:['暂停背景视频','播放背景视频'],ru:['Приостановить фоновое видео','Воспроизвести фоновое видео'],ko:['배경 동영상 일시 정지','배경 동영상 재생']};function update(){const paused=video.paused;toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',(words[document.documentElement.lang]||words.vi)[paused?1:0]);}const motion=window.matchMedia('(prefers-reduced-motion: reduce)');if(motion.matches){video.removeAttribute('autoplay');video.pause();toggle.hidden=true;}else{video.play().catch(update);}toggle.addEventListener('click',()=>{if(video.paused)video.play().catch(update);else video.pause();});video.addEventListener('play',update);video.addEventListener('pause',update);document.getElementById('language').addEventListener('change',update);update();})();

// Native horizontal scrolling supports touch, keyboard and explicit controls.
(()=>{const track=document.getElementById('project-track');if(!track)return;const prev=document.getElementById('projects-prev'),next=document.getElementById('projects-next');const update=()=>{prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3;};function move(dir){const card=track.querySelector('article');track.scrollBy({left:dir*(card.getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap||0)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));track.addEventListener('scroll',update,{passive:true});track.addEventListener('keydown',e=>{if(e.target!==track)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});new ResizeObserver(update).observe(track);update();})();
