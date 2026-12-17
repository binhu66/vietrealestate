const picker = document.getElementById('language');
function changeLanguage(lang) {
 if (!['vi','en','zh'].includes(lang)) lang='vi';
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.querySelectorAll('[data-vi]').forEach(el=>{el.innerHTML=el.dataset[lang];});
 picker.value=lang;
 document.querySelectorAll('a[href^="index.html"]').forEach(a=>{
 const url=new URL(a.getAttribute('href'),location.href);url.searchParams.set('lang',lang);a.href=url.pathname+url.search+url.hash;
 });
}
picker.addEventListener('change',()=>changeLanguage(picker.value));
changeLanguage(new URLSearchParams(location.search).get('lang')||'vi');
