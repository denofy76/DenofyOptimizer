(function(){
"use strict";
const logo=document.querySelector('.brand img[src="logo3.ico"]');
if(!logo) return;

const dialog=document.createElement("dialog");
dialog.className="snake-dialog";
dialog.setAttribute("aria-label","Мини-игра Змейка");
dialog.innerHTML=`
  <div class="snake-shell">
    <div class="snake-heading">
      <div class="snake-brand">
        <img src="logo3.ico" alt="">
        <div><small>Секретная мини-игра</small><h2>Змейка</h2></div>
      </div>
      <button class="snake-close" type="button" aria-label="Закрыть игру">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="snake-stats">
      <div class="snake-stat"><span>Счёт</span><strong class="snake-score">0</strong></div>
      <div class="snake-stat"><span>Рекорд</span><strong class="snake-best">0</strong></div>
    </div>
    <div class="snake-stage">
      <canvas class="snake-canvas" width="400" height="400" aria-label="Игровое поле Змейки"></canvas>
      <div class="snake-overlay">
        <strong class="snake-overlay-title">Готов?</strong>
        <p class="snake-overlay-copy">Собирай зелёные точки и не врезайся в стены или собственный хвост.</p>
        <button class="snake-start" type="button">Начать</button>
      </div>
    </div>
    <div class="snake-controls" aria-label="Управление Змейкой">
      <button class="snake-control" type="button" data-direction="up" aria-label="Вверх">▲</button>
      <div class="snake-controls-row">
        <button class="snake-control" type="button" data-direction="left" aria-label="Влево">◀</button>
        <button class="snake-control" type="button" data-pause aria-label="Пауза или продолжить">Ⅱ</button>
        <button class="snake-control" type="button" data-direction="right" aria-label="Вправо">▶</button>
      </div>
      <button class="snake-control" type="button" data-direction="down" aria-label="Вниз">▼</button>
    </div>
    <p class="snake-help">Стрелки или WASD для движения · Пробел для паузы · Esc для выхода</p>
  </div>`;
document.body.append(dialog);

const canvas=dialog.querySelector(".snake-canvas");
const ctx=canvas.getContext("2d");
const scoreNode=dialog.querySelector(".snake-score");
const bestNode=dialog.querySelector(".snake-best");
const overlay=dialog.querySelector(".snake-overlay");
const overlayTitle=dialog.querySelector(".snake-overlay-title");
const overlayCopy=dialog.querySelector(".snake-overlay-copy");
const startButton=dialog.querySelector(".snake-start");
const closeButton=dialog.querySelector(".snake-close");
const pauseButton=dialog.querySelector("[data-pause]");
const cell=20;
const cells=canvas.width/cell;
let snake=[],food={x:14,y:10},direction={x:1,y:0},nextDirection={x:1,y:0};
let score=0,best=0,state="ready",timer=null;
try{best=Number(localStorage.getItem("denofy-snake-record")||0)||0}catch(e){}
bestNode.textContent=String(best);

function showOverlay(title,copy,button){
  overlayTitle.textContent=title;
  overlayCopy.textContent=copy;
  startButton.textContent=button;
  overlay.classList.remove("is-hidden");
}
function hideOverlay(){overlay.classList.add("is-hidden")}
function setScore(){
  scoreNode.textContent=String(score);
  if(score>best){
    best=score;
    bestNode.textContent=String(best);
    try{localStorage.setItem("denofy-snake-record",String(best))}catch(e){}
  }
}
function randomFood(){
  const free=[];
  for(let y=0;y<cells;y++) for(let x=0;x<cells;x++){
    if(!snake.some(part=>part.x===x&&part.y===y)) free.push({x,y});
  }
  return free.length?free[Math.floor(Math.random()*free.length)]:null;
}
function draw(){
  ctx.fillStyle="#0b100e";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle="rgba(170,205,180,.055)";
  ctx.lineWidth=1;
  for(let n=1;n<cells;n++){
    ctx.beginPath();ctx.moveTo(n*cell+.5,0);ctx.lineTo(n*cell+.5,canvas.height);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,n*cell+.5);ctx.lineTo(canvas.width,n*cell+.5);ctx.stroke();
  }
  if(food){
    ctx.fillStyle="#e8c47a";
    ctx.fillRect(food.x*cell+5,food.y*cell+5,10,10);
    ctx.fillStyle="rgba(232,196,122,.18)";
    ctx.fillRect(food.x*cell+2,food.y*cell+2,16,16);
    ctx.fillStyle="#e8c47a";
    ctx.fillRect(food.x*cell+6,food.y*cell+6,8,8);
  }
  snake.forEach((part,index)=>{
    ctx.fillStyle=index===0?"#9aebb2":index%2===0?"#56cd80":"#3daf6a";
    ctx.fillRect(part.x*cell+2,part.y*cell+2,cell-4,cell-4);
  });
}
function resetBoard(){
  snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];
  direction={x:1,y:0};nextDirection={x:1,y:0};
  score=0;setScore();food=randomFood();draw();
}
function stopTimer(){if(timer!==null){clearInterval(timer);timer=null}}
function finishGame(){
  stopTimer();state="over";
  showOverlay("Игра окончена","Твой счёт: "+score+". Попробуешь побить рекорд?","Играть ещё");
}
function tick(){
  direction={x:nextDirection.x,y:nextDirection.y};
  const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
  const eating=head.x===food.x&&head.y===food.y;
  const body=eating?snake:snake.slice(0,-1);
  if(head.x<0||head.y<0||head.x>=cells||head.y>=cells||body.some(part=>part.x===head.x&&part.y===head.y)){
    finishGame();return;
  }
  snake.unshift(head);
  if(eating){
    score++;setScore();food=randomFood();
    if(!food){finishGame();return}
  }else snake.pop();
  draw();
}
function startGame(){
  stopTimer();resetBoard();state="playing";hideOverlay();
  timer=setInterval(tick,130);
}
function resumeGame(){
  if(state!=="paused") return;
  state="playing";hideOverlay();timer=setInterval(tick,130);
}
function togglePause(){
  if(state==="playing"){
    stopTimer();state="paused";
    showOverlay("Пауза","Игра остановлена. Продолжай, когда будешь готов.","Продолжить");
  }else if(state==="paused") resumeGame();
}
function openGame(){
  if(!dialog.open) dialog.showModal();
  stopTimer();state="ready";resetBoard();
  showOverlay("Готов?","Собирай зелёные точки и не врезайся в стены или собственный хвост.","Начать");
  startButton.focus();
}
function setDirection(name){
  const directions={
    up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}
  };
  const candidate=directions[name];
  if(!candidate||state!=="playing") return;
  if(candidate.x===-direction.x&&candidate.y===-direction.y) return;
  nextDirection=candidate;
}
startButton.addEventListener("click",()=>{
  if(state==="paused") resumeGame(); else startGame();
});
closeButton.addEventListener("click",()=>dialog.close());
pauseButton.addEventListener("click",togglePause);
dialog.querySelectorAll("[data-direction]").forEach(button=>{
  button.addEventListener("click",()=>setDirection(button.dataset.direction));
});
dialog.addEventListener("close",()=>{stopTimer();state="ready"});
dialog.addEventListener("click",event=>{if(event.target===dialog) dialog.close()});
document.addEventListener("keydown",event=>{
  if(!dialog.open) return;
  const key=event.key.toLowerCase();
  const map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};
  if(map[key]){event.preventDefault();setDirection(map[key]);return}
  if(event.code==="Space"){event.preventDefault();togglePause()}
});
const logoLink=logo.closest("a");
let taps=0,resetTapTimer=null;
const singleTapDelay=550;
logo.addEventListener("click",event=>{
  event.preventDefault();
  event.stopPropagation();
  taps++;
  if(resetTapTimer!==null) clearTimeout(resetTapTimer);
  if(taps>=5){
    taps=0;
    resetTapTimer=null;
    openGame();
    return;
  }
  resetTapTimer=setTimeout(()=>{
    taps=0;
    resetTapTimer=null;
    if(logoLink && logoLink.href) window.location.assign(logoLink.href);
  },singleTapDelay);
});
})();