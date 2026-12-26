(function(){
"use strict";
const reduceMotion=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion && "IntersectionObserver" in window){
  const selector=".page-hero > *, .hero-grid > div, .version-panel, .trust-item, .card, .gallery figure, .note, .faq details, .social, .about-profile, .concept";
  const targets=Array.from(document.querySelectorAll(selector));
  targets.forEach((element,index)=>{
    element.setAttribute("data-reveal","pending");
    element.style.setProperty("--reveal-delay",String(Math.min(index%4,3)*65)+"ms");
  });
  document.documentElement.classList.add("motion-ready");
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.setAttribute("data-reveal","shown");
        observer.unobserve(entry.target);
      }
    });
  },{root:null,rootMargin:"0px 0px -7% 0px",threshold:0.08});
  targets.forEach(element=>observer.observe(element));
}

const slider=document.querySelector("[data-compare-slider]");
const range=slider && slider.querySelector("[data-compare-range]");
if(slider && range){
  const update=()=>{
    slider.style.setProperty("--compare-position",range.value+"%");
    range.setAttribute("aria-valuetext",range.value+"% изображения после оптимизации");
  };
  range.addEventListener("input",update,{passive:true});
  update();
}
})();