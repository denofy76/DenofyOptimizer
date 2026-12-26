(function(){
"use strict";
const dialog=document.getElementById("image-viewer");
if(!dialog || typeof dialog.showModal!=="function") return;
const enlargedImage=dialog.querySelector(".image-viewer-image");
const closeButton=dialog.querySelector(".image-viewer-close");
if(!enlargedImage || !closeButton) return;

document.querySelectorAll("[data-viewer-src]").forEach(button=>{
  button.addEventListener("click",()=>{
    const source=button.getAttribute("data-viewer-src");
    if(!source) return;
    enlargedImage.src=source;
    enlargedImage.alt=button.getAttribute("data-viewer-alt")||"";
    dialog.showModal();
  });
});

closeButton.addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{
  if(event.target===dialog) dialog.close();
});
dialog.addEventListener("close",()=>enlargedImage.removeAttribute("src"));
})();