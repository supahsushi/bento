document.documentElement.classList.add("picnic-js");
const hero=document.querySelector(".picnic-hero");
const artClosed=document.querySelector(".picnic-closed");
const artOpen=document.querySelector(".picnic-open");
const lid=document.querySelector(".lid-hotspot");
const btn=document.querySelector(".open-bento");
const result=document.querySelector(".open-result");
let opened=false;
function flipBento() {
  opened=!opened;
  hero.classList.toggle("is-open",opened);
  btn.setAttribute("aria-pressed",String(opened));
  lid.setAttribute("aria-pressed",String(opened));
  lid.setAttribute("aria-label",opened?"Close the bento box":"Open the bento box");
  btn.innerHTML=opened?'Close the bento<span aria-hidden="true"> ✿</span>':'Open the bento<span aria-hidden="true"> ✿</span>';
  artClosed.setAttribute("aria-hidden",String(opened));
  artOpen.setAttribute("aria-hidden",String(!opened));
  result.hidden=!opened;
}
btn?.addEventListener("click",flipBento);
lid?.addEventListener("click",flipBento);
const choices=Array.from(document.querySelectorAll(".tray-control"));
const panels=Array.from(document.querySelectorAll(".bento-panel"));
function chooseBento(key){
  choices.forEach(choice=>choice.setAttribute("aria-pressed",String(choice.dataset.bentoView===key)));
  panels.forEach(panel=>panel.hidden=panel.dataset.bentoPanel!==key);
}
choices.forEach(choice=>choice.addEventListener("click",()=>chooseBento(choice.dataset.bentoView)));
chooseBento("home");
const menu=document.querySelector(".bento-nav-toggle");
const nav=document.querySelector("#bento-nav");
menu?.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("is-open",open);});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}));
