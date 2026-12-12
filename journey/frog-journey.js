// Keep the front-view character for the story vignette; the game uses an overhead sprite.
export const frogAsset='/IGRA-SCHOOL-WEB/mechanics-art/frog-v1.png.webp';
export const overheadFrogAsset='/IGRA-SCHOOL-WEB/mechanics-art/frog-overhead-v2.png.webp';
export const FROG_REST_Y=78, FROG_ROW_STEP=38, FROG_CAMERA_MS=1000;
export const lilyShape=()=>'<img class="lily-art" src="/IGRA-SCHOOL-WEB/mechanics-art/lily-pad-overhead-v2.png.webp" alt="" draggable="false">';
const ripple=(x,y)=>`<div class="frog-ripple" style="left:${x}%;top:${y}%" aria-hidden="true"><i></i><i></i><i></i></div>`;

// Stable row numbers let each new question continue from the settled camera position.
export function frogView(g,v,r){
 const correct=!!v.feedback?.correct,wrong=!!v.feedback&&!correct,node=v.work?.node||0;
 const done=v.round+(correct?1:0),selected=r.graph[node],previousX=v.frogX??50;
 const restY=FROG_REST_Y-30*done/g.rounds.length;
 return {restY,correct,wrong,node,done,previousX,x:node?selected?.x??previousX:previousX,
  y:wrong?restY-FROG_ROW_STEP:restY,
  bankY:restY-(g.rounds.length-done)*FROG_ROW_STEP};
}
export function frogPond(g,v,r,{word}){
 const p=frogView(g,v,r),answerY=p.restY-FROG_ROW_STEP;
 const rows=[];
 for(let offset=-2;offset<=4;offset++){
  const row=p.done+offset,y=p.restY-offset*FROG_ROW_STEP;
  if(row<0||row>g.rounds.length)continue;
  if(offset===1&&!v.feedback){
   rows.push(r.graph.slice(1).map((n,i)=>`<button data-do="lg-work-node" data-index="${i+1}" class="frog-lily" style="left:${n.x}%;top:${answerY}%;--leaf-turn:${((row+i)%3-1)*13}deg" ${!r.audio||v.heard.includes(v.round)?'':'disabled'} aria-label="Кувшинка ${i+1}">${lilyShape()}<span>${word(n.term)}</span></button>`).join(''));
  }else if(offset===1&&p.wrong){
   rows.push(r.graph.slice(1).map((n,i)=>`<div class="frog-lily ${p.node===i+1?'chosen':''}" style="left:${n.x}%;top:${answerY}%;--leaf-turn:${((row+i)%3-1)*13}deg">${lilyShape()}<span>${word(n.term)}</span></div>`).join(''));
  }else{
   const xs=row===0?[50]:[22,50,78];
   rows.push(xs.map((x,i)=>`<div class="frog-scenery-lily ${offset===0?'resting-lily':'future-lily'}" data-world-row="${row}" style="left:${x}%;top:${y}%;--leaf-turn:${((row+i)%3-1)*13}deg">${lilyShape()}</div>`).join(''));
  }
  if(row<g.rounds.length)rows.push([7,93].map((x,i)=>`<div class="frog-edge-lily" style="left:${x}%;top:${y-19}%;--leaf-turn:${row%2?30:-25}deg" aria-hidden="true">${lilyShape()}${(row+i)%3===0?'<img class="frog-lotus" src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt="">':''}</div>`).join(''));
 }
 const bank=p.bankY>-90?`<div class="frog-bank" style="top:${p.bankY-100}%"><span>Цветущий берег</span><img src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt=""><img src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt=""><img src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt=""></div>`:'';
 return `<div class="frog-pond ${p.correct?'frog-advanced':''} ${p.wrong?'frog-missed':''}" style="--frog-row-step:${FROG_ROW_STEP}%;--frog-camera-ms:${FROG_CAMERA_MS}ms" data-journey-row="${p.done}"><div class="frog-world">${rows.join('')}${bank}<div class="frog-shadow" style="left:${p.x}%;top:${p.y}%"></div><img class="frog-traveller" src="${overheadFrogAsset}" alt="Лягушка, вид сверху" style="left:${p.x}%;top:${p.y}%">${p.wrong?ripple(p.x,p.y):''}</div><div class="frog-distance" aria-label="Путь к берегу"><span>${p.wrong?'Ошибка — начнём с первого прыжка':p.done===g.rounds.length?'Берег достигнут!':`${p.done} / ${g.rounds.length} прыжков`}</span><progress max="${g.rounds.length}" value="${p.done}"></progress></div>${!v.feedback?'<span class="frog-forward" aria-hidden="true">↑ Вперёд к берегу</span>':''}</div>`;
}
export async function hopFrog(stage,button,alive){
 const frog=stage.querySelector('.frog-traveller'),shadow=stage.querySelector('.frog-shadow'),pond=stage.querySelector('.frog-pond');
 if(!frog||!pond||!alive())return false;
 const world=pond.querySelector('.frog-world');
 const dx=(parseFloat(button.style.left)-parseFloat(frog.style.left))*world.clientWidth/100;
 const dy=(parseFloat(button.style.top)-parseFloat(frog.style.top))*world.clientHeight/100;
 const angle=Math.atan2(dx,-dy)*180/Math.PI;
 const quiet=stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const move=(x,y,scale=1,rotate=0)=>`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${rotate}deg) scale(${scale})`;
 const animations=[frog.animate([
  {transform:move(0,0,.9,angle),offset:0},
  {transform:move(dx*.45,dy*.45,1.3,angle),offset:.45},
  {transform:move(dx,dy,.94,angle),offset:.88},
  {transform:move(dx,dy),offset:1}
 ],{duration:quiet?1:680,easing:'ease-in-out',fill:'forwards'})];
 if(shadow)animations.push(shadow.animate([{transform:move(0,0),opacity:.3},{transform:move(dx*.45,dy*.45,.65),opacity:.12,offset:.45},{transform:move(dx,dy),opacity:.3}],{duration:quiet?1:680,easing:'ease-in-out',fill:'forwards'}));
 try{await Promise.all(animations.map(a=>a.finished));}catch{return false;}
 if(!alive()||!frog.isConnected){animations.forEach(a=>a.cancel());return false;}
 return true;
}
