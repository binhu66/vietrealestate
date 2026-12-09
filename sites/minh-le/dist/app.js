let language = 'vi';
const languageButton = document.getElementById('language');
const copy = {
 vi: {title:'Minh Le — Bất động sản TP. Hồ Chí Minh',interest:'Nhu cầu: ',area:'Khu vực: ',notes:'Ghi chú: ',private:'Bản tóm tắt cá nhân — chưa gửi cho Minh Le.',success:'Đã tạo bản tóm tắt để tải về. Thông tin chưa được gửi.'},
 en: {title:'Minh Le — Ho Chi Minh City Real Estate',interest:'Interested in: ',area:'Area: ',notes:'Notes: ',private:'Personal brief — not sent to Minh Le.',success:'Your brief is ready to download. No information has been sent.'},
 zh: {title:'Minh Le — 越南胡志明市房产',interest:'意向：',area:'区域：',notes:'备注：',private:'个人需求摘要——尚未发送给 Minh Le。',success:'已生成可下载的需求摘要，信息尚未发送。'}
};
function setLanguage(next) {
 if (!copy[next]) return;
 language = next;
 document.documentElement.lang = next === 'zh' ? 'zh-CN' : next;
 document.querySelectorAll('[data-vi]').forEach(el => { el.innerHTML = el.dataset[next]; });
 document.querySelectorAll('[data-ph-vi]').forEach(el => { el.placeholder = el.getAttribute('data-ph-' + next); });
 languageButton.value = next;
 document.title = copy[next].title;
 document.querySelector('.hero-photo').setAttribute('aria-label', next === 'vi' ? 'Đường chân trời TP. Hồ Chí Minh bên sông Sài Gòn' : next === 'zh' ? '西贡河畔的胡志明市天际线' : 'Ho Chi Minh City skyline by the Saigon River');
 document.getElementById('feedback').textContent = '';
}
languageButton.addEventListener('change', () => setLanguage(languageButton.value));
document.querySelectorAll('.service-choice').forEach(button => button.addEventListener('click', () => {
 document.getElementById('intent').value = button.dataset.intent;
 document.getElementById('consult').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
 document.getElementById('intent').focus({preventScroll: true});
}));
document.getElementById('brief').addEventListener('submit', event => {
 event.preventDefault();
 const intent = document.getElementById('intent');
 const area = document.getElementById('area').value.trim() || 'TP. Hồ Chí Minh';
 const notes = document.getElementById('notes').value.trim();
 const c = copy[language];
 const content = ['MINH LE | SAIGON REAL ESTATE', '', c.interest + intent.selectedOptions[0].textContent, c.area + area, '', c.notes + notes, '', c.private].join('\n');
 const url = URL.createObjectURL(new Blob(['\uFEFF' + content], {type:'text/plain;charset=utf-8'}));
 const link = document.createElement('a'); link.href = url; link.download = 'Minh-Le-property-brief.txt'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
 document.getElementById('feedback').textContent = c.success;
});
document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(language);
const pageParams = new URLSearchParams(location.search);
if (['vi','en','zh'].includes(pageParams.get('lang'))) setLanguage(pageParams.get('lang'));
function updateProjectLinks() {
 document.querySelectorAll('a[href^="charmora-city.html"]').forEach(a=>{a.href='charmora-city.html?lang='+language;});
}
languageButton.addEventListener('change',updateProjectLinks);
updateProjectLinks();
if(pageParams.get('project')==='charmora-city') {
 document.getElementById('area').value='Charmora City, Nha Trang';
}
