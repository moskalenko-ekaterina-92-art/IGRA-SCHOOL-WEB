import {schoolHeld} from './school-fox-ui.js';
import {platformArt,widePlatform} from './platform-art.js';
import {canRevealTask} from './answer-support.js';
import {magicThemes,dropGoals,platformGoals} from './magic-themes.js';
import {createLessonTwoJump} from './lesson-two-jump.js';
import {initialFloatingTargets,advanceFloatingTargets} from './floating-targets.js';
import {memoryBoard,memoryLayout} from './lesson-three-memory.js';

export function createMagicMissions(d,{label,listen,state,task,audioUrl}){
 let timer=0,generation=0,animations=[],frame=0,movingStep=null,positions=[],paused=false,lastFrame=0;
 let running=false,series=null,previousRound=-1,playedStep=null,retryStep=null;
 const continuous=t=>['flying','drops'].includes(t?.magic?.kind)&&!!t.audio;
 function prepare(t){
  const m=t?.magic,key=continuous(t)?`${m.lesson}:${m.kind}:${m.group||'required'}:${!!d.game().courseLesson.practice}`:null;
  if(key!==series||(key&&m.round!==previousRound&&m.round!==previousRound+1)){running=false;paused=false;playedStep=null;retryStep=null;}
  series=key;previousRound=m?.round??-1;
 }
 async function playRound(t,button,rate=1){
  const id=t.id;running=true;paused=false;playedStep=id;retryStep=null;
  await d.playRecording(audioUrl(t.audio),button,async()=>{
   if(running&&!paused&&task().id===id&&!state().feedback)await d.send({type:'c-listened',step:id});
  },rate);
 }
 const art=(src,alt='',cls='')=>`<img src="${src}" alt="${d.esc(alt)}" class="${cls}" draggable="false">`;
 const accepts=t=>!!t?.magic&&!['maze'].includes(t.magic.kind);
 const jumpState=()=>{const s=state(),f=s?.feedback,m=(f?.magicTask||task())?.magic;return {...s,feedback:f?.magicTask?.magic?.kind==='platform'?{...f,jump:{number:m.round+1,choices:f.magicTask.choices,selected:f.selected}}:null,jumpLanding:s?.magicJumpLanding?.[m?.lesson],jumpRunCount:s?.magicJumpRuns?.[m?.lesson]||0,progress:{jumpDone:(m?.round||0)+(f?.correct?1:0)}};};
 const jumpTask=()=>{const t=task();return {...t,type:t.magic?.kind==='platform'?'l2-jump':'l2-complete',jumpNumber:(t.magic?.round||0)+1};};
 const jump=createLessonTwoJump({...d,game:()=>({...d.game(),task:jumpTask(),lessonTwoTerms:d.game().courseLesson?.terms,state:{lessonTwo:jumpState()}}),send:a=>d.send({...a,type:a.type==='l2-answer'?'c-answer':'c-ack'})},{platform:()=>platformArt(d.game().courseLesson.number),wide:()=>widePlatform(d.game().courseLesson.number),total:()=>((state()?.feedback?.magicTask||task()).magic?.total||5),heroName:()=>magicThemes[d.game().courseLesson.number].name,goal:()=>art(d.game().courseLesson.number===5?'/IGRA-SCHOOL-WEB/lesson05/book.webp':platformGoals[d.game().courseLesson.number].image),goalCaption:()=>d.game().courseLesson.number===5?'Школьный альбом':platformGoals[d.game().courseLesson.number].name});
 const dispose=()=>{generation++;clearTimeout(timer);cancelAnimationFrame(frame);animations.forEach(a=>a.cancel());animations=[];jump.disposeIfChanged();};
 function render(t,s){
  const m=t.magic,theme=magicThemes[m.lesson],goal=dropGoals[m.lesson],f=s.feedback,heard=!t.audio||s.heard.includes(t.id),blocked=!!f||!heard;
  const prefix=`MAGIC-${m.lesson}-${m.kind}-`,done=m.group?(s.magicCollections?.[`${m.lesson}:${m.kind}:${m.group}`]?.length||0):s.effects.filter(id=>id.startsWith(prefix)&&!id.endsWith('intro')).length;
  let body='',count=m.kind==='memory'?(f?.correct?m.total:s.memoryMatched.length/2):done;
  if(m.kind==='complete')body=`<div class="magic-finish">${art(theme.hero,theme.name)}<div><h2>Друзьям помогли!</h2><p>${d.esc(theme.win)}</p>${d.primary('c-next','Продолжить приключение')}</div></div>`;
  else if(m.kind==='memory'){
   const b=memoryBoard(t,s),cards=memoryLayout(b.words,d.game(),t,s,m.lesson),open=new Set([...s.memoryOpen,...s.memoryMatched]);
   body=`<div class="l4-memory expanded ${cards.length<=4?'small':''}">${cards.map((id,i)=>{const word=id.slice(0,-3),visible=open.has(id)||!!f;return `<button class="${visible?'turned':''} ${s.memoryMatched.includes(id)||f?'matched':''}" data-do="c-memory" data-id="${d.esc(id)}" ${visible?'disabled':''} aria-label="Карточка ${i+1}"><span class="memory-inner"><span class="memory-front">${art(m.object||theme.object,'Рубашка карточки')}</span><span class="memory-back">${visible?(id.endsWith('-zh')?label(word):`<span class="l4-ru-only">${d.esc(d.game().courseLesson.terms[word].ru)}</span>`):''}</span></span></button>`;}).join('')}</div><div class="l4-memory-sheet">Набор ${b.index+1} / ${b.total} · Найдено пар: ${count} / ${m.total}<small>Слово ↔ перевод</small></div>`;
  }else if(m.kind==='platform'){
   body=jump.html({...t,jumpNumber:m.round+1},jumpState(),id=>`<span class="cr-han">${d.esc(d.game().courseLesson.terms[id]?.hanzi||'')}</span>`,()=>art(m.lesson===7?'/IGRA-SCHOOL-WEB/lesson07/express-oli-search.png.webp':theme.hero,theme.name));
   if(!f)body+=`<aside class="jump-word-cue"><span class="jump-cue-word"><small>Найди слово</small><strong>${d.esc(t.jumpClue||t.prompt||'')}</strong></span><button class="primary" data-do="magic-jump-listen" aria-label="Прослушать слово"><span aria-hidden="true">▶</span> Слушать</button></aside>`;
  }else{
   const asset=m.kind==='drops'?theme.dropObject:m.object||theme.flyingObject||theme.object;
   body=`<div class="magic-options ${m.lesson===11&&m.group==='sounds'?'sound-print-on-art':''} ${!heard?'waiting-audio':''}">${t.choices.map((id,i)=>`<button class="magic-item ${f?.selected===id?'chosen':''}" data-do="c-answer" data-answer="${d.esc(id)}" style="--i:${i}" ${blocked?'disabled':''}>${m.kind==='platform'?'<i class="magic-stone"></i>':art(asset,m.kind==='drops'?theme.dropName+' со словом':'Летающий предмет со словом')}<span>${label(id)}</span></button>`).join('')}</div>`;
   body+=`<div class="magic-collector"><strong>${m.kind==='drops'?goal.label:'Собрано'}: ${count} / ${m.total}</strong></div>`;
  }
  if(m.kind==='drops')body+=`<div class="magic-drop-goal goal-${goal.mode} ${count===m.total?'restored':''}" style="--filled:${count/m.total};--empty:${1-count/m.total}" aria-label="${d.esc(count===m.total?goal.success:goal.label)}">${goal.image?art(goal.mode==='cool'&&count===m.total?'/IGRA-SCHOOL-WEB/lesson10/lumi-happy.webp':goal.image,goal.label):goal.mode==='mirror'?art('/IGRA-SCHOOL-WEB/lesson02/mary-0.webp','Отражение Мэри'):goal.mode==='wheel'?'<span class="magic-waterwheel">☸</span>':goal.mode==='canal'?'<i class="magic-paper-boat"></i>':'<i class="magic-water-level"></i>'}${goal.mode==='restore'?`<div class="goal-pieces">${Array.from({length:m.total},(_,i)=>`<i class="${i<count?'filled':''}"></i>`).join('')}</div>`:''}${['mirror','wash'].includes(goal.mode)?'<i class="magic-dust"></i>':''}</div>`;
  if(t.schoolCatch&&f?.correct)body+=`<div class="school-catch-reward">${schoolHeld(t.schoolCatch.person,t.schoolCatch.item)}<b>Запасная вещь у друга!</b></div>`;
  const feedback=f?`<div class="magic-feedback ${f.correct?'correct':'retry'}" role="status"><strong>${f.correct?'✓ Правильно!':'Неправильно — попробуй ещё раз'}</strong><span>${f.correct?({memory:'Все пары найдены!',platform:m.round+1===m.total?'Мы добрались до цели!':'Ещё одна ступенька пройдена!',drops:done===m.total?goal.success:'Нужный предмет найден!',flying:'Нужный предмет спасён!'})[m.kind]:`Нужная запись: ${d.esc(d.game().courseLesson.terms[f.term]?.hanzi||'')}${m.kind==='platform'?'':' · '+d.esc(d.game().courseLesson.terms[f.term]?.pinyin||'')}`}</span></div>`:'';
  const controls=m.kind==='platform'?(f&&!f.correct?`${label(f.term,true)}${listen(f.term)}${d.primary('c-ack','Попробовать снова')}`:''):f?`${!f.correct?listen(f.term):''}${running&&f.correct?`<span class="magic-auto-status">${paused?'Игра на паузе':'Следующее задание начнётся само'}</span>${d.secondary('magic-pause',paused?'▶ Продолжить':'Пауза')}`:d.primary('c-ack',f.correct?'Дальше':'Попробовать снова')}`:t.audio?`${d.primary('c-play',running?'▶ Ещё раз':'▶ Начать игру')}${d.secondary('c-play-slow','▶ Медленно')}${d.secondary('magic-pause',paused?'▶ Продолжить':'Пауза')}${canRevealTask(t,s)?d.secondary('c-text-mode','Показать текст'):''}`:'';
  const text=t.audio&&s.textMode.includes(t.id)?`<div class="magic-text-clue">${label(t.audio,true)}</div>`:'';
  return `<section class="magic-mission magic-mode-${m.kind} ${m.kind==='drops'&&m.lesson!==1?'themed-collect':''} ${f?'has-feedback':''} ${text?'has-text-clue':''}" data-magic-step="${d.esc(t.id)}" style="--round:${m.round||0};--from-column:${f?.magicFrom??s.magicLanding?.[`platform:${m.lesson}`]??1}">${m.kind==='complete'||m.kind==='platform'?'':`<div class="magic-helper">${m.kind==='platform'?art(platformGoals[m.lesson].image,platformGoals[m.lesson].name):art(theme.hero,theme.name)}<b>${d.esc(m.kind==='platform'?platformGoals[m.lesson].name:theme.name)}</b><span>${m.kind==='complete'?'Миссия выполнена!':m.kind==='memory'?`Пар: ${count} / ${m.total}`:`${m.round+1} / ${m.total}`}</span></div>`}${body}${feedback}<div class="magic-controls">${controls}</div>${text}</section>`;
 }
 function bind(t,s){
  if(!accepts(t))return;
  const root=d.stage.querySelector('.magic-mission'),f=s.feedback,token=generation;if(!root)return;
  if(t.magic.kind==='platform'){jump.resume();return;}
  if(['drops','flying'].includes(t.magic.kind)){
   if(movingStep!==t.id){positions=initialFloatingTargets();movingStep=t.id;}
   const buttons=[...root.querySelectorAll('.magic-item')];
   const paint=()=>buttons.forEach((el,i)=>{el.style.left=(positions[i].x-90)+'px';el.style.top=(positions[i].y-100)+'px';});paint();
   lastFrame=0;const tick=now=>{if(generation!==token||!root.isConnected)return;const dt=lastFrame?(now-lastFrame)/1000:0;lastFrame=now;if(!f&&!paused&&(!t.audio||s.heard.includes(t.id))&&!document.hidden&&!document.querySelector('#overlay:not(:empty)')&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){positions=advanceFloatingTargets(positions,dt);paint();}frame=requestAnimationFrame(tick);};if(!f)frame=requestAnimationFrame(tick);
  }
  if(!f){
   if(continuous(t)&&running&&(!s.heard.includes(t.id)||retryStep===t.id)&&playedStep!==t.id){
    const start=()=>{if(generation!==token||!root.isConnected)return;if(paused||document.hidden||document.querySelector('#overlay:not(:empty)')||!d.canSend()){timer=setTimeout(start,250);return;}playRound(t,root.querySelector('[data-do="c-play"]'));};
    timer=setTimeout(start,280);
   }
   return;
  }
  if(!f.correct&&running){playedStep=null;retryStep=t.id;}
  const reduced=d.stage.classList.contains('quiet')||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const el=root.querySelector('.chosen');
  if(el&&f.correct){
   const basket=root.querySelector('.magic-collector');if(basket){const a=el.getBoundingClientRect(),b=basket.getBoundingClientRect(),scale=d.stage.getBoundingClientRect().width/1280,dx=(b.x+b.width/2-a.x-a.width/2)/scale,dy=(b.y+b.height/2-a.y-a.height/2)/scale;animations.push(el.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx}px,${dy}px) scale(.15)`,opacity:0}],{duration:reduced?150:1000,fill:'forwards',easing:'ease-in'}));}
  }
  const advance=()=>{if(generation!==token||!root.isConnected||state()?.feedback?.step!==f.step)return;if(paused||document.hidden||document.querySelector('#overlay:not(:empty)')||!d.canSend()||document.getElementById('speech-player')?.paused===false){timer=setTimeout(advance,300);return;}d.send({type:'c-ack'});};
  if(f.correct)timer=setTimeout(advance,1700);
 }
 async function click(action,button){
  if(continuous(task())&&!state()?.feedback&&['c-play','c-play-slow'].includes(action)){await playRound(task(),button,action.endsWith('slow')?.8:1);return true;}
  if(action==='magic-jump-listen'&&task().magic?.kind==='platform'){
   const t=task();await d.playRecording(audioUrl(t.jumpListen||t.target||t.expected),button);return true;
  }
  if(action==='l2-hop'&&(state()?.feedback?.magicTask||task()).magic?.kind==='platform'){await jump.hop(button);return true;}
  if(action==='magic-pause'){
   paused=!paused;button.textContent=paused?'▶ Продолжить':'Пауза';
   if(paused){const audio=document.getElementById('speech-player');if(audio&&!audio.paused){audio.pause();playedStep=null;retryStep=task().id;}}
   else if(running&&!state().feedback&&retryStep===task().id)await playRound(task(),d.stage.querySelector('[data-do="c-play"]'));
   return true;
  }
  return false;
 }
 function cues(mark,t,s){if(s.feedback)return;if(t.audio&&!s.heard.includes(t.id)){mark('[data-do="c-play"]');return;}if(t.magic.kind==='complete')mark('[data-do="c-next"]');else if(t.magic.kind==='memory'){const b=d.stage.querySelector('[data-do="c-memory"]:not(:disabled)');if(b)mark('[data-do="c-memory"][data-id="'+b.dataset.id+'"]');}}
 return{accepts,render,bind,dispose,prepare,click,cues};
}
