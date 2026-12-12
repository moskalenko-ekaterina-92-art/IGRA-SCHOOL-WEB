import {storyArcadeThemes} from './story-arcade-themes.js';
import {mazeRows,mazeCellWidth,mazeCellHeight,mazeStart,mazeGoals,mazeMonsterStarts,mazeGoal,mazeMove,chaseStep,sameCell} from './maze-world.js';
export function createCourseArcade(d){
 let frame=0,controller=null,generation=0,run=null,slow=false,task,state,previous=0,feedbackTime=0;
 const isArcade=t=>['c-race','c-maze'].includes(t?.type);
 const key=(t,s)=>t.id+':'+(s.runs||0)+':'+(s.arcadeAttempts?.[t.id]||0);
 const blocked=()=>document.hidden||d.stage.classList.contains('mission-concluding')||!!document.querySelector('#overlay:not(:empty)');
 function dispose(reset=true){cancelAnimationFrame(frame);controller?.abort();controller=null;generation++;previous=0;if(reset)run=null;}
 function setup(t,s){
  if(s.feedback?.arcade)return;
  if(run?.key!==key(t,s)){
   const continuing=run?.type===t.type&&run.running;
   if(t.continuous&&t.audio&&!s.heard.includes(t.id)&&run)run.paused=true;
   run={key:key(t,s),type:t.type,running:!!continuing,paused:false,lane:run?.lane??1,elapsed:0,settled:false,
    position:[...mazeStart],monsters:mazeMonsterStarts.map(p=>[...p]),path:[],visited:new Set([mazeStart.join(',')]),chaseClock:0,grace:2100,lastMove:0};
  }
 }
 function toast(f){return f?.arcade?`<div class="ca-toast ${f.correct?'correct':'incorrect'}" role="status">${f.correct?'✓ Правильно':f.caught?'Ой, кажется, тебя догнали! Попробуй ещё раз':task?.simpleRetryFeedback?'Ответ неверный, попробуй ещё раз.':'Посмотри правильный ответ'}${!f.correct?(task?.simpleRetryFeedback||f.caught?'':d.label(f.term))+d.primary('c-ack','Попробовать ещё раз'):''}</div>`:'';}
 function markup(t,s){
  if(t.type==='c-pack')return `<section class="ca-pack"><div class="ca-stock"><button data-do="c-pack-add" aria-label="Добавить один предмет">${d.visual(t.object)}<b>＋ Добавить</b></button></div><div class="ca-crate"><div>${Array.from({length:s.packed||0},()=>`<span>${d.visual(t.object)}</span>`).join('')}</div><b>В заказе: ${s.packed||0}</b></div><button class="secondary ca-return" data-do="c-pack-remove" ${(s.packed||0)?'':'disabled'}>− Вернуть один</button></section><div class="cr-controls">${d.primary('c-pack-check','Отправить заказ')}</div>`;
  task=t;setup(t,s);const f=s.feedback,active=run?.running,heard=!t.audio||s.heard.includes(t.id);
  if(t.type==='c-race')return `${toast(f)}<section class="ca-race ${active?'racing':''}" aria-label="Дорожки слов"><div class="ca-gates ${f?'passing':''}">${t.choices.map((id,i)=>`<div class="ca-gate" style="left:${i*33.333}%">${d.label(id)}</div>`).join('')}</div><div class="ca-lane-taps">${t.choices.map((_,i)=>`<button data-do="ca-lane" data-lane="${i}" aria-label="Дорожка ${i+1}"></button>`).join('')}</div><div class="ca-runner" style="left:${(run?.lane??1)*33.333+16.667}%">${d.actor(d.hero?.()||'squirrel')}</div><p class="ca-race-status" role="status">${d.esc(t.prompt||'Послушай подсказку')}</p></section><div class="ca-controls"><button class="secondary" data-do="ca-left" aria-label="Налево">◀</button>${d.primary('ca-start',active?'Пауза':'Поехали!',!heard?'disabled':'')}<button class="secondary" data-do="ca-right" aria-label="Направо">▶</button><button class="secondary" data-do="ca-slow">${slow?'Обычная скорость':'Помедленнее'}</button></div>`;
  if(t.type==='c-maze'){
   const pos=f?.position||run?.position||mazeStart,monsters=run?.monsters||mazeMonsterStarts;
   return `${toast(f)}<section class="ca-maze" aria-label="Лабиринт слов с пушистиками"><div class="ca-maze-floor">${mazeRows.map((row,y)=>[...row].map((cell,x)=>cell==='#'?`<i class="ca-hedge" style="left:${x*mazeCellWidth}px;top:${y*mazeCellHeight}px"></i>`:`<button class="ca-path" style="left:${x*mazeCellWidth}px;top:${y*mazeCellHeight}px" data-do="ca-cell" data-x="${x}" data-y="${y}" aria-label="Дорожка ${x+1}, ${y+1}"></button>`).join('')).join('')}<div class="ca-maze-goals">${t.choices.map((id,i)=>`<div style="left:${mazeGoals[i][0]*mazeCellWidth}px;top:${mazeGoals[i][1]*mazeCellHeight}px">${d.label(id)}</div>`).join('')}</div>${monsters.map((p,i)=>`<div class="ca-monster" data-monster="${i}" style="left:${p[0]*mazeCellWidth}px;top:${p[1]*mazeCellHeight-14}px"><img src="${t.monsters?.[i%t.monsters.length]||storyArcadeThemes[Number(t.magic?.lesson||d.game().courseLesson?.number||t.event?.match(/L(\d+)/)?.[1])]?.opponent||'/IGRA-SCHOOL-WEB/lesson01/maze-sprite.webp'}" alt="Сказочный догонялка"></div>`).join('')}<div class="ca-maze-hero ${f?.caught?'caught':''}" style="left:${pos[0]*mazeCellWidth}px;top:${pos[1]*mazeCellHeight-22}px">${d.actor(d.hero?.()||'birthday-bunny')}</div></div></section><div class="ca-pad"><button class="secondary" data-do="ca-up" aria-label="Вверх">▲</button><div><button class="secondary" data-do="ca-left" aria-label="Налево">◀</button><button class="secondary" data-do="ca-down" aria-label="Вниз">▼</button><button class="secondary" data-do="ca-right" aria-label="Направо">▶</button></div><p>Стрелки или дорожка рядом с героем</p></div><div class="ca-maze-controls">${d.primary('ca-start',active?'Пауза':'Начать поиск',!heard?'disabled':'')}<button class="secondary" data-do="ca-slow">${slow?'Обычная скорость':'Помедленнее'}</button><small>Доберись до нужного слова раньше пушистиков!</small></div>`;
  }return '';
 }
 function bind(t,s){
  dispose(false);if(!isArcade(t))return;task=t;state=s;setup(t,s);if(t.autoStart&&!s.feedback&&(!t.audio||s.heard.includes(t.id))&&!run?.paused)run.running=true;controller=new AbortController();const opt={signal:controller.signal};feedbackTime=0;
  document.addEventListener('keydown',e=>{if(blocked()||/INPUT|SELECT|TEXTAREA/.test(e.target?.tagName))return;const dir={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];if(dir){e.preventDefault();click('ca-'+dir,null,task,state);}if(e.code==='Space'){e.preventDefault();click('ca-start',null,task,state);}},opt);
  document.addEventListener('visibilitychange',()=>{previous=0;},opt);
  frame=requestAnimationFrame(tick);
 }
 function paint(){
  const start=d.stage.querySelector('[data-do="ca-start"]');if(start){const caption=run?.running?(run.paused?'Продолжить':'Пауза'):task.type==='c-race'?'Поехали!':'Начать поиск';if(start.firstChild?.textContent!==caption){start.textContent=caption;start.classList.remove('action-cue');}}
  if(task.type==='c-race'){
   const road=d.stage.querySelector('.ca-race');road?.classList.toggle('racing',!!run?.running);road?.classList.toggle('ca-paused',!!run?.paused||blocked());
   const hero=d.stage.querySelector('.ca-runner');if(hero)hero.style.left=((run?.lane??1)*33.333+16.667)+'%';
   const gates=d.stage.querySelector('.ca-gates');if(gates&&!state.feedback){const pct=Math.min(1,(run?.elapsed||0)/(slow?9000:6500));gates.style.transform=`translateY(${pct*225}px) scale(${.72+pct*.28})`;}
   const status=d.stage.querySelector('.ca-race-status');if(status)status.textContent=task.audio&&!state.heard.includes(task.id)?'Сначала послушай задание':run?.paused?'Пауза':task.prompt?'Найди дорожку: '+task.prompt:'Выбирай дорожку по услышанному слову';
  }else if(run){
   const hero=d.stage.querySelector('.ca-maze-hero');if(hero&&!state.feedback){hero.style.left=run.position[0]*mazeCellWidth+'px';hero.style.top=run.position[1]*mazeCellHeight-22+'px';}
   for(const el of d.stage.querySelectorAll('[data-monster]')){const p=run.monsters[+el.dataset.monster];el.style.left=p[0]*mazeCellWidth+'px';el.style.top=p[1]*mazeCellHeight-14+'px';}
   for(const el of d.stage.querySelectorAll('.ca-path')){el.classList.toggle('reachable',Math.abs(+el.dataset.x-run.position[0])+Math.abs(+el.dataset.y-run.position[1])===1);el.classList.toggle('visited',run.visited.has(el.dataset.x+','+el.dataset.y));}
  }
 }
 async function submit(action){const at=generation;run.settled=true;await d.send(action);if(generation===at){run.settled=false;run.running=false;paint();}}
 function tick(now){
  if(!d.stage.querySelector(task.type==='c-race'?'.ca-race':'.ca-maze')){dispose();return;}
  const delta=previous?Math.min(70,now-previous):0;previous=now;paint();
  if(!blocked()&&!run?.paused){
   if(state.feedback?.arcade){feedbackTime+=delta;if((state.feedback.correct||task.autoRetry)&&feedbackTime>=(state.feedback.correct?1700:3000)&&d.canSend()&&d.stage.dataset.answerPaused!=='true'){
    const at=generation;d.send({type:'c-ack'}).then(()=>{if(generation===at)frame=requestAnimationFrame(tick);});return;
   }}else if(run?.running&&!run.settled&&(!task.audio||state.heard.includes(task.id))&&d.canSend()){
    if(task.type==='c-race'){run.elapsed+=delta;if(run.elapsed>=(slow?9000:6500)){submit({type:'c-answer',answer:task.choices[run.lane]});}}
    else{run.chaseClock+=delta;const interval=slow?1700:1100;if(run.chaseClock>=run.grace){run.chaseClock=0;run.grace=interval;run.monsters=run.monsters.map((p,i)=>chaseStep(p,run.position,!!i));paint();if(run.monsters.some(p=>sameCell(p,run.position)))submit({type:'c-maze-caught',step:task.id,path:run.path});}}
   }
  }
  frame=requestAnimationFrame(tick);
 }
 async function click(a,b,t,s){
  if(a==='c-pack-add'||a==='c-pack-remove'){await d.send({type:'c-pack-change',delta:a.endsWith('add')?1:-1});return true;}
  if(!a.startsWith('ca-'))return false;if(!isArcade(t)||!run||blocked())return true;
  if(a==='ca-slow'){slow=!slow;if(b)b.textContent=slow?'Обычная скорость':'Помедленнее';return true;}
  if(a==='ca-start'){if(s.feedback)return true;if(t.audio&&!s.heard.includes(t.id))return true;if(run.running)run.paused=!run.paused;else{run.running=true;run.paused=false;run.settled=false;}paint();return true;}
  if(s.feedback||run.settled||run.paused||t.audio&&!s.heard.includes(t.id))return true;
  if(t.type==='c-race'){
   if(a==='ca-lane')run.lane=Math.max(0,Math.min(2,+b.dataset.lane));else if(['ca-left','ca-right'].includes(a))run.lane=Math.max(0,Math.min(t.choices.length-1,run.lane+(a==='ca-left'?-1:1)));paint();return true;
  }
  if(!run.running||!d.canSend())return true;
  let dir=a.slice(3);if(a==='ca-cell'){const dx=+b.dataset.x-run.position[0],dy=+b.dataset.y-run.position[1];if(Math.abs(dx)+Math.abs(dy)!==1)return true;dir=dx===1?'right':dx===-1?'left':dy===1?'down':'up';}
  if(!['left','right','up','down'].includes(dir))return true;
  const now=performance.now();if(now-run.lastMove<130)return true;run.lastMove=now;
  const next=mazeMove(run.position,dir);if(sameCell(next,run.position))return true;run.position=next;run.path.push(dir);run.visited.add(next.join(','));paint();
  if(run.monsters.some(p=>sameCell(p,next)))await submit({type:'c-maze-caught',step:t.id,path:run.path});
  else if(mazeGoal(next)>=0)await submit({type:'c-maze-arrive',step:t.id,path:run.path});
  return true;
 }
 return{markup,bind,click,dispose};
}
