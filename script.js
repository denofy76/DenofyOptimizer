(function(){
"use strict";
const dict={
ru:{
tag:"Инструменты для Windows",home:"Главная",downloads:"Загрузки",software:"Программа",testing:"Тестирование",docs:"Документация",extensions:"Расширения",about:"Об авторе",top:"Наверх ↑",
footer:"DenofyOptimizer · Материалы и инструменты для Windows",
menuOpen:"Открыть меню",menuClose:"Закрыть меню"
},
en:{
tag:"Windows tools",home:"Home",downloads:"Downloads",software:"Software",testing:"Testing",docs:"Documentation",extensions:"Extensions",about:"About",top:"Back to top ↑",
footer:"DenofyOptimizer · Windows tools and resources",
menuOpen:"Open menu",menuClose:"Close menu"
},
uk:{
tag:"Інструменти для Windows",home:"Головна",downloads:"Завантаження",software:"Програма",testing:"Тестування",docs:"Документація",extensions:"Розширення",about:"Про автора",top:"Нагору ↑",
footer:"DenofyOptimizer · Матеріали та інструменти для Windows",
menuOpen:"Відкрити меню",menuClose:"Закрити меню"
}
};
function setLang(lang){
if(!dict[lang])lang="ru";
document.documentElement.lang=lang;
document.querySelectorAll("[data-shared]").forEach(el=>{
const key=el.getAttribute("data-shared");
if(dict[lang][key])el.textContent=dict[lang][key];
});
document.querySelectorAll("[data-lang]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===lang)));
try{localStorage.setItem("denofy-language",lang)}catch(e){}
}
document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>setLang(btn.dataset.lang)));
let lang="ru";
try{const saved=localStorage.getItem("denofy-language");if(saved&&dict[saved])lang=saved}catch(e){}
setLang(lang);
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){
toggle.addEventListener("click",()=>{
const open=nav.classList.toggle("open");
toggle.setAttribute("aria-expanded",String(open));
toggle.setAttribute("aria-label",open?dict[document.documentElement.lang].menuClose:dict[document.documentElement.lang].menuOpen);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
}
})();
