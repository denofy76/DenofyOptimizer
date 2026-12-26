(function(){
"use strict";
const dialog=document.getElementById("image-viewer");
if(!dialog || typeof dialog.showModal!=="function") return;
const enlargedImage=dialog.querySelector(".image-viewer-image");
const closeButton=dialog.querySelector(".image-viewer-close");
if(!enlargedImage || !closeButton) return;

document.querySelectorAll(".gallery-trigger").forEach(trigger=>{
  trigger.addEventListener("click",()=>{
    const source=trigger.querySelector("img");
    if(!source) return;
    enlargedImage.src=source.currentSrc || source.src;
    enlargedImage.alt=source.alt || "";
    dialog.showModal();
  });
});

closeButton.addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{
  if(event.target===dialog) dialog.close();
});
dialog.addEventListener("close",()=>enlargedImage.removeAttribute("src"));
})();