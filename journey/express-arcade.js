import {canRevealTask} from './answer-support.js';
import {LAUNCH_START,launchLayout,pullVelocity,simulateLaunch,aimAt,clientToWorld} from './lesson-three-launch-physics.js';
import {storyArcadeTheme} from './story-arcade-themes.js';
import {arcadeCreature,renderStoryArcadeRound} from './story-arcade-scenes.js';
import {waterSlots} from './lesson-four-water.js';

// Reuse lesson 3's exact flight/collision model and lesson 4's six-hole cycle.
export function createExpressArcade(d,{state,task,label,terms}){
 let epoch=0,timer=null,controller=null,animations=[],busy=false,paused=false,slow=false,turn=0,assist=false,aim=null;
 let advanceTimer=0,launchStarted=false,launchMission=null;
 let moleMission=null,moleStarted=false,moleAudio=null,moleStep=null;
 const esc=d.esc, img=(src,alt,cls='')=>`<img src="${src}" alt="${esc(alt)}" class="${cls}" draggable="false">`;
 const moleLabel=id=>'<span class="cr-han" lang="zh" style="--hanlen:'+terms()[id].hanzi.length+'">'+esc(terms()[id].hanzi)+'</span>'+(task().expressGame?.theme===10?'<span class="cr-pin">'+esc(terms()[id].pinyin)+'</span>':'')+'<span class="cr-ru">'+esc(terms()[id].ru)+'</span>';
 const accepts=t=>!!t?.expressGame&&t.expressGame.kind!=='pykhtiki';
 function dispose(){epoch++;clearTimeout(advanceTimer);clearTimeout(timer);timer=null;controller?.abort();controller=null;animations.forEach(a=>a.cancel());animations=[];busy=false;aim=null;d.stage.classList.remove('ex-arcade-flight');}
 const ready=()=>accepts(task())&&!state().feedback&&state().heard.includes(task().id)&&d.canSend?.()!==false;
 const button=(action,text,attrs='',primary=false)=>`<button class="${primary?'primary':'secondary'}" data-do="${action}" ${attrs}>${text}</button>`;
 const control=(t,s)=>`<div class="ex-game-controls">${button('c-play',s.heard.includes(t.id)?'▶ Ещё раз':'▶ Слушать','',true)}${button('c-play-slow','▶ Медленно')}${t.expressGame.kind==='moles'?button('ex-mole-pause',paused?'Продолжить':'Пауза')+button('ex-mole-slow',slow?'Обычная скорость':'Помедленнее'):button('ex-launch-assist',assist?'Без помощи':'Помощь в прицеливании')+(assist?button('ex-launch-fire','Запустить','disabled',true):'')}${canRevealTask(t,s)?button('c-text-mode','Текст'):''}</div>`;
 const feedbackControls=f=>`${!f.correct?`<div class="ex-correct-answer"><small>Правильный ответ</small>${label(f.term,true)}${button('c-speak','▶ Послушать',`data-id="${f.term}"`)}</div>`:''}<div class="ex-game-controls">${button('c-ack',f.correct?'Продолжить путешествие':'Попробовать ещё раз','',true)}</div>`;
 function win(t,s){const mole=t.expressGame.kind==='moles';return `<section class="ex-arcade-win ${mole?'moles-win':'delivery-win'}"><h2>${mole?'Все бирки снова на багаже!':'Книги добрались до читателей!'}</h2><p>${mole?'Кроты передали находки Оли. Пассажиры забирают свои вещи и садятся в поезд.':'Книжные посылки раскрылись. Друзья на островках читают — поезд может ехать дальше!'}</p><div class="ex-win-scene">${mole?img('/IGRA-SCHOOL-WEB/lesson07/express-mole.png.webp','Крот передал все бирки','ex-win-mole')+img('/IGRA-SCHOOL-WEB/lesson07/express-green-bag.png.webp','Рюкзак с возвращённой биркой','ex-win-bag')+img('/IGRA-SCHOOL-WEB/lesson07/express-oli.png.webp','Оли несёт багаж к поезду','ex-win-oli')+img('/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp','Экспресс готов к отправлению','ex-win-train'):`<div class="ex-win-reader">${img('/IGRA-SCHOOL-WEB/lesson07/express-oli-reading.png.webp','Оли читает доставленную книгу')}${label('chinese')}</div><div class="ex-win-reader">${img('/IGRA-SCHOOL-WEB/lesson07/express-lena-reading.png.webp','Лена читает доставленную книгу')}${label('french')}</div>`}</div><strong>${t.expressGame.total} / ${t.expressGame.total} ${mole?'бирок возвращено':'книг доставлено'}</strong></section>${feedbackControls(s.feedback)}`;}
 function render(t,s){
  clearTimeout(advanceTimer);
  if(t.expressGame.kind==='catapult'&&t.continuous){
   if(launchMission!==t.expressGame.mission){launchMission=t.expressGame.mission;launchStarted=false;}
   if(s.heard.includes(t.id))launchStarted=true;
   if(s.feedback?.correct&&t.expressGame.round+1<t.expressGame.total){const step=s.feedback.step;advanceTimer=setTimeout(()=>{if(state().feedback?.step===step&&d.canSend?.()!==false&&!document.hidden&&d.stage.dataset.answerPaused!=='true')d.send({type:'c-ack'});},s.feedback.correct?1400:3000);}
   else if(!s.feedback&&!s.heard.includes(t.id)&&launchStarted){const id=t.id;advanceTimer=setTimeout(()=>{if(task().id===id&&!state().feedback)void d.playRecording(terms()[t.audio].localRecording||terms()[t.audio].audio,null,async()=>{if(task().id===id&&!state().feedback)await d.send({type:'c-listened',step:id});});},400);}
  }

  if(t.expressGame.kind==='moles'){const key=t.expressGame.mission||'moles';if(key!==moleMission){moleMission=key;moleStarted=false;paused=false;moleAudio=null;}if(moleStep!==t.id){turn=(turn+1)%6;moleStep=t.id;}if(s.heard.includes(t.id))moleStarted=true;}else{moleMission=null;moleStarted=false;}
  const th=storyArcadeTheme(t);if(th){
   d.stage.classList.add('express-arcade');d.stage.classList.toggle('l7-single-sign',t.expressGame.theme===7);d.stage.dataset.expressGame=t.expressGame.kind;
   const last=s.feedback?.correct&&t.expressGame.round+1===t.expressGame.total;
   d.objects.innerHTML=renderStoryArcadeRound(d,t,s,{label,control,feedbackControls,targets:launchLayout(t.choices),contact:s.feedback?.expressShot?.point||LAUNCH_START,assist});
   if(!s.feedback&&s.textMode.includes(t.id))d.objects.insertAdjacentHTML('beforeend',`<div class="ex-game-clue">${t.expressGame.kind==='moles'?moleLabel(t.audio):label(t.audio,true)}</div>`);
   if(t.expressGame.kind==='moles'&&!last)drawMoles(t,s);else if(!s.feedback)bindLaunch(t);return;
  }
  const f=s.feedback,k=t.expressGame.kind,done=(s.expressCollections?.[k]||[]).length,last=f?.correct&&t.expressGame.round+1===t.expressGame.total;
  d.stage.classList.add('express-arcade');d.stage.classList.toggle('l7-single-sign',t.expressGame.theme===7);d.stage.dataset.expressGame=k;
  d.stage.classList.remove('cr-cinematic','cr-has-visual');
  d.title.textContent=k==='moles'?'Поймай крота · Потерянные бирки':'Катапульта · Книги на островки';
  d.context.innerHTML=`<section class="cr-dialogue"><span class="cr-portrait">${img('/IGRA-SCHOOL-WEB/lesson07/express-oli.png.webp','Оли')}</span><div><b>Оли · Книжный экспресс</b><p>${esc(last?'Спасибо! Посмотри, как твоя помощь изменила путешествие.':t.text)}</p></div></section>`;
  let html=`<aside class="cr-progress"><b>${k==='moles'?'БИРКИ ДЛЯ БАГАЖА':'КНИЖНАЯ ДОСТАВКА'}</b><strong>${done} / ${t.expressGame.total}</strong><small>Раунд ${t.expressGame.round+1} из ${t.expressGame.total}</small></aside>`;
  if(last)html+=win(t,s);
  else if(k==='moles'){
   html+=`<div class="ex-mole-board" role="group" aria-label="Шесть окошек кротов-проводников"></div><div class="ex-game-status" role="status">${f?f.correct?'Бирка возвращена! Оли прикрепил её к багажу.':'Этот крот принёс другую бирку. Послушай слово и попробуй ещё раз.':!s.heard.includes(t.id)?'Сначала послушай слово. Кроты появятся после записи.':'Поймай крота с нужной биркой. Не успел? Он появится снова.'}</div>`+(f?feedbackControls(f):control(t,s));
  }else{
   const heard=s.heard.includes(t.id)&&!f,targets=launchLayout(t.choices),contact=f?.expressShot?.point||LAUNCH_START;
   html+=`<div class="launch-arena"><svg class="launch-trajectory" viewBox="0 0 1280 720" aria-hidden="true"><g class="launch-dots"></g><path class="launch-band" d="M317 464 L345 478 L373 464"/></svg>${targets.map((q,i)=>`<div class="launch-target ${f?.correct&&f.expressShot?.hit===i?'received':''}" data-target="${i}" style="left:${q.x}px;top:${q.base}px"><img class="launch-island-art" src="/IGRA-SCHOOL-WEB/lesson02/jump-island-${i%3}.webp" alt="Островок читателей"><img class="launch-mailbox" src="/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp" alt="Приёмник книжных посылок"><button class="launch-seal ${assist&&heard?'aim-enabled':''}" data-do="ex-launch-aim" data-index="${i}" ${assist&&heard?'':'disabled'} aria-label="Прицелиться: ${esc(terms()[q.term].hanzi)}">${label(q.term)}</button><span class="launch-arrived">${img(i%2?'/IGRA-SCHOOL-WEB/lesson07/express-lena-reading.png.webp':'/IGRA-SCHOOL-WEB/lesson07/express-oli-reading.png.webp','Читатель получил книгу')}</span></div>`).join('')}${img('/IGRA-SCHOOL-WEB/lesson03/launcher.webp','Катапульта для книжных посылок','launch-machine')}<button class="launch-projectile" data-do="ex-launch-projectile" aria-label="Книжная посылка: потяни назад и вниз, затем отпусти. Клавиатура: стрелки и Enter." style="left:${contact.x}px;top:${contact.y}px" ${heard?'':'disabled'}>${img('/IGRA-SCHOOL-WEB/lesson03/gift-0.webp','Книжная посылка')}</button></div><div class="ex-game-status" role="status">${f?f.miss?'Посылка не долетела. Измени натяжение или включи помощь.':f.correct?'Доставлено! Читатель открыл свою книгу.':'Это другой островок. Послушай ещё раз и отправь к нужной табличке.':!heard?'Сначала дослушай слово.':assist?'Выбери табличку островка, затем нажми «Запустить».':'Потяни посылку назад и вниз — отпусти. Точки показывают полёт.'}</div>`+(f?feedbackControls(f):control(t,s));
  }
  if(!f&&s.textMode.includes(t.id))html+=`<div class="ex-game-clue">${t.expressGame.kind==='moles'?moleLabel(t.audio):label(t.audio,true)}</div>`;
  d.objects.innerHTML=html;d.language.innerHTML='';d.action.innerHTML='';d.links.innerHTML='';
  if(k==='moles'&&!last)drawMoles(t,s);else if(!f)bindLaunch(t);
 }
 function drawMoles(t,s){
  clearTimeout(timer);const board=d.stage.querySelector('.ex-mole-board');if(!board)return;
  const f=s.feedback,heard=s.heard.includes(t.id),slots=waterSlots(t.choices,turn);
  if(!heard&&moleStarted&&!f&&!paused&&moleAudio!==t.id){moleAudio=t.id;const id=t.id;void d.playRecording(terms()[t.audio].localRecording||terms()[t.audio].audio||'/lesson'+String(terms()[t.audio].sourceLesson||t.expressGame.theme||7).padStart(2,'0')+'/'+(terms()[t.audio].id||t.audio)+'.mp3',null,async()=>{if(task().id===id&&!state().feedback)await d.send({type:'c-listened',step:id});});}
  const status=d.stage.querySelector('.ex-game-status');if(status&&!f&&s.moleFeedback?.correct===false&&s.moleFeedback.step===t.id)status.textContent='Не эта табличка! Слушай слово и пробуй снова — игра продолжается.';
  board.classList.remove('sinking');
  board.classList.toggle('is-paused',paused);
  board.innerHTML=slots.map((id,i)=>`<div class="ex-mole-hole"><span class="ex-hole-shadow"></span>${id&&(heard||moleStarted||f)?`<button class="ex-mole ${f?.selected===id?f.correct?'caught':'wrong':''}" data-do="ex-mole-catch" data-answer="${id}" ${f||!heard||paused?'disabled':''} aria-label="${storyArcadeTheme(t)?'Поймать помощника':'Поймать крота'}: ${esc(terms()[id].hanzi+' — '+terms()[id].ru)}">${storyArcadeTheme(t)?arcadeCreature(storyArcadeTheme(t)):img('/IGRA-SCHOOL-WEB/lesson07/express-mole.png.webp','Крот-проводник с биркой')}<span class="ex-mole-label">${moleLabel(id)}</span></button>`:''}<span class="ex-hole-rim" aria-hidden="true"></span></div>`).join('');
  const token=epoch;if((heard||moleStarted)&&!f&&!paused&&!d.stage.classList.contains('quiet'))timer=setTimeout(()=>{if(token!==epoch||task().id!==t.id)return;turn=(turn+1)%6;drawMoles(t,s);},slow?4200:2400);
 }
 function preview(v,pull=false){const shot=simulateLaunch(v,task().choices);d.stage.querySelector('.launch-dots').innerHTML=shot.path.filter((_,i)=>i%10===0).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="4"/>`).join('');if(pull){const p={x:LAUNCH_START.x-v.x/6,y:LAUNCH_START.y-v.y/6},el=d.stage.querySelector('.launch-projectile');el.style.left=p.x+'px';el.style.top=p.y+'px';d.stage.querySelector('.launch-band').setAttribute('d',`M317 464 L${p.x} ${p.y} L373 464`);}return shot;}
 async function shoot(v){if(busy||!ready())return;const token=epoch,id=task().id;busy=true;d.stage.classList.add('ex-arcade-flight');try{const shot=preview(v),el=d.stage.querySelector('.launch-projectile');d.stage.querySelector('.launch-band').setAttribute('d','M317 464 L345 478 L373 464');const animation=el.animate(shot.path.filter((_,i)=>i%2===0||i===shot.path.length-1).map(p=>({left:p.x+'px',top:p.y+'px',transform:`translate(-50%,-50%) rotate(${p.t*160}deg)`,offset:shot.time?p.t/shot.time:1})),{duration:d.stage.classList.contains('quiet')?100:Math.max(450,Math.min(1800,shot.time*1000)),easing:'linear',fill:'forwards'});animations.push(animation);try{await animation.finished;}catch{return;}if(token===epoch&&task().id===id&&ready())await d.send({type:'c-launch',step:id,velocity:v});}finally{if(token===epoch){busy=false;d.stage.classList.remove('ex-arcade-flight');}}}
 function bindLaunch(t){controller=new AbortController();const opt={signal:controller.signal},el=d.stage.querySelector('.launch-projectile');let pointer=null,v=null;
  const reset=()=>{pointer=null;v=null;el.style.left=LAUNCH_START.x+'px';el.style.top=LAUNCH_START.y+'px';d.stage.querySelector('.launch-band')?.setAttribute('d','M317 464 L345 478 L373 464');};
  el.addEventListener('pointerdown',e=>{if(!ready()||busy||e.button>0)return;pointer=e.pointerId;v=null;e.preventDefault();el.setPointerCapture(pointer);},opt);
  window.addEventListener('pointermove',e=>{if(pointer!==e.pointerId||!el.isConnected)return;const m=document.getElementById('frame').getScreenCTM(),p=m&&clientToWorld(m,e.clientX,e.clientY);if(p){v=pullVelocity(p);preview(v,true);}},opt);
  window.addEventListener('pointerup',e=>{if(pointer!==e.pointerId)return;pointer=null;if(v&&Math.hypot(v.x,v.y)>70)void shoot(v);else reset();},opt);
  window.addEventListener('pointercancel',reset,opt);
  el.addEventListener('keydown',e=>{if(!ready()||busy||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(e.key))return;e.preventDefault();aim??=aimAt(0,t.choices);if(e.key==='ArrowLeft')aim.x-=25;if(e.key==='ArrowRight')aim.x+=25;if(e.key==='ArrowUp')aim.y-=20;if(e.key==='ArrowDown')aim.y+=20;aim=pullVelocity({x:LAUNCH_START.x-aim.x/6,y:LAUNCH_START.y-aim.y/6});preview(aim);if(['Enter',' '].includes(e.key))void shoot(aim);},opt);
 }
 async function click(a,b){if(!a.startsWith('ex-'))return false;if(!accepts(task())||state().feedback)return true;
  if(a==='ex-mole-pause'||a==='ex-mole-slow'){if(a.endsWith('pause'))paused=!paused;else slow=!slow;b.textContent=a.endsWith('pause')?(paused?'Продолжить':'Пауза'):(slow?'Обычная скорость':'Помедленнее');drawMoles(task(),state());}
  else if(a==='ex-mole-catch'&&ready()&&!busy){busy=true;clearTimeout(timer);try{await d.send({type:'c-mole-answer',step:task().id,answer:b.dataset.answer});}finally{busy=false;}}
  else if(a==='ex-launch-assist'&&!busy){assist=!assist;d.render();}
  else if(a==='ex-launch-aim'&&ready()&&!busy){aim=aimAt(Number(b.dataset.index),task().choices);if(aim){preview(aim);d.stage.querySelector('[data-do="ex-launch-fire"]').disabled=false;d.stage.querySelector('.ex-game-status').textContent='Прицел готов. Нажми «Запустить».';}}
  else if(a==='ex-launch-fire'&&aim)await shoot(aim);return true;
 }
 function cues(mark){if(task()?.expressGame?.intro){mark('[data-do="c-next"]');return;}if(state().feedback)mark('[data-do="c-ack"]');else if(!state().heard.includes(task().id))mark('[data-do="c-play"]');else if(task().expressGame.kind==='catapult'&&!assist)mark('.launch-projectile');}
 return {accepts,render,click,cues,dispose};
}
