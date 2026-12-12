// IGRA princess-animals mechanic: ascend one row, then raise the camera.
export const JUMP_RISE=245;
export const jumpRowY=n=>1520-n*JUMP_RISE;
export const jumpCamera=y=>350-y;
export function jumpLayout(number,choices,selected,landing){
 const xs=choices.length===2?[420,860]:[390,640,890],prior=number-1;
 const saved=landing?.round===prior?landing:null,px=saved?(saved.choices.length===2?[420,860]:[390,640,890])[saved.choices.indexOf(saved.choice)]:640;
 return {origin:{x:px??640,y:jumpRowY(prior)},spots:xs.map(x=>({x,y:jumpRowY(number)})),dest:{x:xs[choices.indexOf(selected)]??640,y:jumpRowY(number)},legacySupport:prior>0&&!saved};
}
export function jumpFinishRoute(number,landing,total=6){return Array.from({length:Math.max(0,total-number)},(_,i)=>{const row=number+i+1;const x=row===total&&landing?.round===total?(landing.choices.length===2?[420,860]:[390,640,890])[landing.choices.indexOf(landing.choice)]:row%2?420:860;return {x,y:jumpRowY(row)};});}
export function createLessonTwoJump(d,skin={}){
 let flying=false,settling=false,generation=0,activeStep=null,animations=[];
 const total=()=>skin.total?.()||25;
 function dispose(){generation++;animations.forEach(a=>a.cancel());animations=[];flying=false;settling=false;activeStep=null;d.stage.classList.remove('jump-flight');}
 function disposeIfChanged(){const g=d.game();if(activeStep&&activeStep!==(g.state.lessonTwo.feedback?.step||g.task.id))dispose();}
 const rock=(x,y,variant=0,caption='')=>`<div class="jump-support jump-rock" style="left:${x}px;top:${y}px"><img class="jump-island-art" src="${skin.platform?.(variant)||'/IGRA-SCHOOL-WEB/lesson02/jump-island-'+variant+'.webp'}" alt="">${caption?`<span>${caption}</span>`:''}</div>`;
 function html(task,state,label,dragon){
  const f=state.feedback,r=f?.jump||task,n=r.number||r.jumpNumber,choices=r.choices;
  const p=jumpLayout(n,choices,f?.jump?.selected,state.jumpLanding),land=f?p.dest:p.origin;
  let rows=rock(640,jumpRowY(0),0,'Старт');
  for(let row=1;row<=total();row++){
   if(row===n)rows+=choices.map((id,i)=>`<button class="jump-island jump-rock" style="left:${p.spots[i].x}px;top:${p.spots[i].y}px" data-do="l2-hop" data-answer="${id}" ${f?'disabled':''} aria-label="Прыгнуть вверх: ${d.esc(d.game().lessonTwoTerms[id].hanzi)}"><img class="jump-island-art" src="${skin.platform?.(i)||'/IGRA-SCHOOL-WEB/lesson02/jump-island-'+i+'.webp'}" alt=""><span class="jump-word">${label(id)}</span></button>`).join('');
   else if(row===n-1)rows+=rock(p.origin.x,p.origin.y,row%3,'✓');
   else rows+=`<div class="jump-other-row ${row>state.progress.jumpDone?'future':'passed'}">${rock(420,jumpRowY(row),row%3,row<=state.progress.jumpDone?'✓':'')}${rock(860,jumpRowY(row),(row+1)%3,row<=state.progress.jumpDone?'✓':'')}</div>`;
  }
  return `<div class="jump-mission-count">↑ Подъём ${n} из ${total()}<small>Попытка ${(state.jumpRunCount||0)+1}</small></div><div class="jump-window ${skin.wide?.()?'wide-platforms':''}"><div class="jump-arena" style="transform:translateY(${jumpCamera(p.origin.y)}px)">${rows}<div class="jump-hero" style="left:${land.x}px;top:${land.y}px" aria-label="${d.esc(skin.heroName?.()||'Мэри')} поднимается по островкам">${dragon('mary',0)}</div><div class="jump-destination" style="left:560px;top:${jumpRowY(total())-330}px"><i class="jump-portal"></i><img class="jump-goal-island" src="${skin.platform?.(2)||'/IGRA-SCHOOL-WEB/lesson02/jump-island-2.webp'}" alt="">${skin.goal?.()||dragon('wang',0)}<span>${d.esc(skin.goalCaption?.()||'Ван Цзямин ждёт наверху!')}</span></div></div></div>`;
 }
 async function animate(el,frames,duration,easing='cubic-bezier(.35,0,.65,1)',essential=false){if(!el||!essential&&d.stage.classList.contains('quiet'))return;try{const a=el.animate(frames,{duration,easing,fill:'forwards'});animations.push(a);await a.finished;}catch{}}
 async function hop(button){
  if(flying||d.game().state.lessonTwo.feedback)return;
  const task=d.game().task,id=button.dataset.answer;if(task.type!=='l2-jump'||!task.choices.includes(id))return;
  const p=jumpLayout(task.jumpNumber,task.choices,id,d.game().state.lessonTwo.jumpLanding);
  const token=generation;activeStep=task.id;flying=true;d.stage.classList.add('jump-flight');d.stage.querySelectorAll('.jump-island').forEach(b=>b.disabled=true);
  try{await animate(d.stage.querySelector('.jump-hero'),[{left:p.origin.x+'px',top:p.origin.y+'px'},{left:(p.origin.x+p.dest.x)/2+'px',top:p.dest.y-10+'px',offset:.7},{left:p.dest.x+'px',top:p.dest.y+'px'}],780);if(token!==generation||d.game().task.id!==task.id)return;await d.send({type:'l2-answer',answer:id});if(token===generation)await settle();}
  finally{flying=false;d.stage.classList.remove('jump-flight');}
 }
 async function settle(){
  if(settling||d.canSend?.()===false)return;
  const state=d.game().state.lessonTwo,f=state.feedback;if(!f?.jump)return;
  const token=generation;activeStep=f.step;settling=true;
  try{if(f.correct){
    const p=jumpLayout(f.jump.number,f.jump.choices,f.jump.selected,state.jumpLanding);
    await animate(d.stage.querySelector('.jump-hero'),[{opacity:1},{opacity:1}],350);
    // The world moves DOWN on screen while the camera follows the hero UP.
    await animate(d.stage.querySelector('.jump-arena'),[{transform:`translateY(${jumpCamera(p.origin.y)}px)`},{transform:`translateY(${jumpCamera(p.dest.y)}px)`}],620);
    if(f.jump.number===total()||d.game().task.type==='l2-complete'){
     let at=p.dest;for(const next of jumpFinishRoute(f.jump.number,state.jumpLanding,total())){if(token!==generation)return;await animate(d.stage.querySelector('.jump-hero'),[{left:at.x+'px',top:at.y+'px'},{left:(at.x+next.x)/2+'px',top:next.y-10+'px',offset:.7},{left:next.x+'px',top:next.y+'px'}],340);await animate(d.stage.querySelector('.jump-arena'),[{transform:`translateY(${jumpCamera(at.y)}px)`},{transform:`translateY(${jumpCamera(next.y)}px)`}],300);at=next;}const goalY=jumpRowY(total())-190;await animate(d.stage.querySelector('.jump-hero'),[{left:at.x+'px',top:at.y+'px'},{left:(at.x+580)/2+'px',top:goalY-20+'px',offset:.7},{left:'580px',top:goalY+'px'}],700);
     await animate(d.stage.querySelector('.jump-portal'),[{filter:'brightness(1)'},{filter:'brightness(2.5)'},{filter:'brightness(1.3)'}],300);
    }
   }else{
    const p=jumpLayout(f.jump.number,f.jump.choices,f.jump.selected,state.jumpLanding);
    const hero=d.stage.querySelector('.jump-hero'),world=d.stage.querySelector('.jump-arena');
    // Essential gameplay motion stays visible even when decorative effects are reduced.
    // Keep the sprite opaque; follow it past the old rows before it leaves the bottom.
    const below=p.dest.y+140,base=jumpRowY(0),camera=jumpCamera(p.origin.y);
    hero.dataset.fallPhase='slip';
    await animate(hero,[{left:p.dest.x+'px',top:p.dest.y+'px',opacity:1},{left:p.dest.x+'px',top:below+'px',opacity:1}],400,'cubic-bezier(.45,0,.8,.5)',true);
    hero.dataset.fallPhase='descent';
    await Promise.all([animate(hero,[{top:below+'px',opacity:1},{top:base+80+'px',opacity:1}],1100,'ease-in',true),animate(world,[{transform:`translateY(${camera}px)`},{transform:`translateY(${jumpCamera(base)}px)`}],1100,'ease-in',true)]);
    hero.dataset.fallPhase='exit';
    await animate(hero,[{top:base+80+'px',opacity:1},{top:base+450+'px',opacity:1}],400,'ease-in',true);
   }if(token===generation&&d.game().state.lessonTwo.feedback?.step===f.step&&d.stage.dataset.answerPaused!=='true')await d.send({type:'l2-ack'});
  }finally{settling=false;}
 }
 async function resume(){if(flying||settling||d.canSend?.()===false||!d.game().state.lessonTwo.feedback?.jump)return;flying=true;d.stage.classList.add('jump-flight');try{await settle();}finally{flying=false;d.stage.classList.remove('jump-flight');}}
 return {html,hop,resume,dispose,disposeIfChanged};
}
