import {storyArcadeTheme} from './story-arcade-themes.js';
import {arcadeCreature,arcadeObject,arcadeOwners,arcadeProgress,arcadeFinale} from './story-arcade-scenes.js';
import {makePykhtikiMotion,movePykhtiki} from './pykhtiki-motion.js';
import {createPykhtikiAudio} from './pykhtiki-audio.js';
const art=(name,alt,cls='')=>`<img src="/IGRA-SCHOOL-WEB/lesson07/${name}.png.webp" alt="${alt}" class="${cls}" draggable="false">`;
const glasses=(cls='')=>`<img src="/IGRA-SCHOOL-WEB/lesson07/glasses.webp" alt="Папины очки" class="${cls}" draggable="false">`;
const whistle=art('express-magic-whistle','Волшебный свисток');

// The empty-handed art is used only before the rescue. Props belong to the
// Pykhtiki here; they reappear with their owners in the earned result scene.
export function pykhtikiStory(id){
 if(id==='pykhtiki-bag'||id==='pykhtiki-glasses')return `<div class="py-prop-scene">${art('pykhtik','Пыхтик удерживает пропажу','py-prop-puff')}${id.endsWith('bag')?art('express-green-bag','Зелёный рюкзак Оли','py-prop-loot'):glasses('py-prop-loot')}</div>`;
 return `<div class="py-story ${id==='pykhtiki-intro'?'py-story-tutorial':''}"><div class="py-story-owners">${art('express-oli-search','Оли без рюкзака')}${art('express-dad-search','Папа без очков')}</div><div class="py-story-thieves">${art('pykhtik','Пыхтик с рюкзаком','py-thief-one')}${art('pykhtik','Пыхтик с очками','py-thief-two')}${art('express-green-bag','Рюкзак у Пыхтика','py-stolen-bag')}${glasses('py-stolen-glasses')}</div>${id==='pykhtiki-intro'?`<div class="py-example">${whistle}<span><b lang="zh">书包</b><small>shūbāo</small></span><strong>→ школьный рюкзак</strong></div>`:''}</div>`;
}

export function createPykhtiki(d,{state,task,label,terms}){
 let frame=0,clock=0,lanes=makePykhtikiMotion(),mounted=false,paused=false,slow=false,busy=false;
 let lastStep=null,lastRound=-1,lastReceipt=0,hintUntil=0,hint='',hintWrong=false,wordKey='',waveUntil=0,legacyTimer=0;
 const accepts=t=>t?.expressGame?.kind==='pykhtiki';
 const sounds=createPykhtikiAudio({enabled:()=>d.effectsEnabled?.()!==false,speaking:()=>document.getElementById('speech-player')?.paused===false});
 let warnedStep=null;
 const unlock=()=>{if(accepts(task()))sounds.unlock();};
 d.stage.addEventListener('pointerdown',unlock);d.stage.addEventListener('keydown',unlock);
 const button=(action,text,attrs='',primary=false)=>`<button class="${primary?'primary':'secondary'}" data-do="${action}" ${attrs}>${text}</button>`;
 function dispose(){sounds.stop();cancelAnimationFrame(frame);clearTimeout(legacyTimer);frame=0;clock=0;mounted=false;lastStep=null;lastRound=-1;wordKey='';paused=false;busy=false;warnedStep=null;}
 const ready=()=>accepts(task())&&!state().feedback&&d.canSend?.()!==false;
  function finale(){return `<section class="py-finale"><h2>Всё вернулось к хозяевам!</h2><p>Оли забрал рюкзак. Папа надел очки и снова читает.</p><div class="py-happy-oli">${art('express-oli-search','Оли ждёт рюкзак','py-before')}${art('express-oli','Оли радуется возвращённому рюкзаку','py-after')}</div><div class="py-happy-dad">${art('express-dad-search','Папа ждёт очки','py-before')}${art('express-dad','Папа надел очки и читает книгу','py-after')}</div>${art('express-green-bag','Рюкзак летит к Оли','py-return-bag')}${glasses('py-return-glasses')}<div class="py-finale-stars" aria-hidden="true">✦　✧　✦　✧　✦</div><strong class="py-final-caption">Спасибо! Можно ехать дальше!</strong></section>`;}

 function progress(done,total){return `<b>ВЕРНЁМ НАШИ ВЕЩИ</b><strong>${done} / ${total}</strong><small>${done>=Math.ceil(total/2)?'✓ Рюкзак у Оли':'Рюкзак: '+Math.min(done,Math.ceil(total/2))+' / '+Math.ceil(total/2)}<br>${done===total?'✓ Очки у папы':'Очки: '+Math.max(0,done-Math.ceil(total/2))+' / '+Math.floor(total/2)}</small>`;}
 function owners(bag){return `${art(bag?'express-oli':'express-oli-search',bag?'Оли с возвращённым рюкзаком':'Оли без рюкзака')}${art('express-dad-search','Папа ждёт свои очки')}<span>${bag?'Осталось вернуть очки!':'Помоги вернуть вещи!'}</span>`;}
 function render(t,s){
  const th=storyArcadeTheme(t),f=s.feedback,round=t.expressGame.round,total=t.expressGame.total,done=(s.expressCollections?.[t.expressGame.mission||'pykhtiki']||[]).length,bag=done>=Math.ceil(total/2),last=f?.correct&&round===total-1;
  const finishSound=mounted&&(last||f?.rushFailed);
  d.stage.classList.add('pykhtiki-game');d.stage.classList.toggle('l7-single-sign',t.expressGame.theme===7);d.stage.classList.remove('cr-cinematic','cr-has-visual');
  d.title.textContent=th?th.pykhtiki[last?2:0]:last?'Багаж спасён!':'Пыхтики · Волшебный свисток';
  if(!th)d.context.innerHTML=`<section class="cr-dialogue"><span class="cr-portrait">${art(bag?'express-oli':'express-oli-search','Оли')}</span><div><b>Оли · Книжный экспресс</b><p>${d.esc(last?'Ты вернул наши вещи! Посмотри: папа снова может читать друзьям.':t.text)}</p></div></section>`;
  d.language.innerHTML='';d.action.innerHTML='';d.links.innerHTML='';
  if(f?.rushFailed){dispose();if(finishSound)sounds.play('wrong');const explanation=d.context.querySelector('p');if(explanation)explanation.textContent='Шалуны добрались до находок. Попробуем ещё раз: прочитай яркую бирку и выбери её перевод.';d.objects.innerHTML=`<section class="py-finale py-failed" role="alert"><h2>Три попытки закончились</h2><p>Находки снова у шалунов. Начни эту игру заново: следи за яркой биркой и выбирай её перевод.</p><div class="py-retry-art">${th?arcadeCreature(th):art('pykhtik','Пыхтик')}</div>${button('c-arcade-retry','Попробовать снова','',true)}</section>`;return;}
  if(last){dispose();if(finishSound)sounds.play('complete');if(th)d.context.querySelector('p').textContent=th.pykhtiki[3];d.objects.innerHTML=`<aside class="cr-progress">${th?arcadeProgress(th,t,done):progress(done,total)}</aside>${th?arcadeFinale(th,t):finale()}<div class="py-controls">${button('c-ack','Продолжить путешествие','',true)}</div>`;return;}
  if(f&&!f.correct){dispose();d.objects.innerHTML=`<section class="py-finale py-retry-example"><h2>Давай разберёмся вместе</h2><div class="py-retry-art">${th?arcadeCreature(th):art('pykhtik','Пушистик')}</div><div class="py-correct-word">${label(f.term,true)}</div><p>Прочитай правильный ответ. Затем попробуй это же задание ещё раз.</p>${button('c-ack','Попробовать ещё раз','',true)}</section>`;return;}
  // Resume a saved result from the old turn-based version without trapping the
  // learner on its removed Continue/Retry screen.
  if(f){if(!legacyTimer)legacyTimer=setTimeout(async()=>{legacyTimer=0;if(accepts(state().feedback?.expressGameTask)&&d.canSend?.()!==false){await d.send({type:'c-ack'});}else if(accepts(state().feedback?.expressGameTask))render(t,state());},40);}
  const receipt=s.pykhtikiFeedback,newReceipt=!!receipt&&receipt.sequence!==lastReceipt&&mounted;
  const sequential=lastStep===t.id||(receipt?.correct&&receipt.step===lastStep&&round===lastRound+1);
  if(!mounted||!d.stage.querySelector('.py-lanes')){
   lanes=makePykhtikiMotion();paused=false;hint='';hintUntil=0;wordKey='';lastReceipt=receipt?.sequence||0;
   d.objects.innerHTML=`<aside class="cr-progress"></aside><div class="py-waiting"></div><div class="py-lanes" aria-label="Три непрерывно движущиеся дорожки">${[0,1,2].map(i=>`<div class="py-lane"><span class="py-stop-line"></span><span class="py-lane-stars" aria-hidden="true">✧　　　　✧　　　　✧</span><div class="py-runner" data-lane="${i}"></div></div>`).join('')}<div class="py-whistle">${whistle}<i></i><i></i><i></i></div></div><div class="py-answers" role="group" aria-label="Выбери перевод слова"></div><p class="py-hint" role="status"></p><div class="py-controls">${button('py-listen','▶ Слушать слово')}${button('py-listen-slow','▶ Медленно')}${button('py-pause','Пауза','aria-pressed="false"')}${button('py-slow',slow?'Обычная скорость':'Помедленнее',`aria-pressed="${slow}"`)}</div>`;
   mounted=true;clock=0;
  }else if(!sequential){lanes=makePykhtikiMotion();paused=false;hint='';hintUntil=0;lastReceipt=receipt?.sequence||0;}
  if(newReceipt&&sequential){
   lastReceipt=receipt.sequence;
   sounds.play(receipt.correct?'rescue':'wrong');
   if(receipt.correct){lanes[receipt.round%3].returning=true;waveUntil=performance.now()+750;hint=th?`Находка спасена! ${done} из ${total}. Продолжаем!`:done===Math.ceil(total/2)?'Рюкзак спасён! Теперь вернём очки!':`Фью-у! ${done} из ${total}. Лови следующего!`;}
   else hint=receipt.escaped?'Не успели! Шалун добрался до находок. Попытка потеряна.':`Неверный сигнал — потеряна попытка. «${terms()[receipt.term].ru}» — верный перевод. Попробуй ещё!`;
   hintWrong=!receipt.correct;hintUntil=performance.now()+(receipt.correct?1900:3500);
  }
  lastStep=t.id;lastRound=round;
  d.stage.querySelector('.cr-progress').innerHTML=(th?arcadeProgress(th,t,done):progress(done,total))+`<small class="py-lives" role="status">Попытки: ${'♥'.repeat(Math.max(0,3-(s.rushLosses?.[t.expressGame.mission||'pykhtiki']||0)))} ${Math.max(0,3-(s.rushLosses?.[t.expressGame.mission||'pykhtiki']||0))} / 3</small>`;
  const waiting=d.stage.querySelector('.py-waiting'),ownerKey=th?`${th.number}:${done}`:String(bag);if(waiting.dataset.bag!==ownerKey){waiting.innerHTML=th?arcadeOwners(th,t,done):owners(bag);waiting.dataset.bag=ownerKey;}
  const key=t.id+':'+bag;if(wordKey!==key){
   wordKey=key;
   for(const [i,el] of [...d.stage.querySelectorAll('.py-runner')].entries()){
    const active=i===round%3;el.className='py-runner '+(active?'active-puff':'moving-puff');el.parentElement.classList.toggle('active-lane',active);
    el.innerHTML=(th?arcadeCreature(th):art('pykhtik',active?'Пыхтик с яркой биркой':'Пыхтик бежит по дорожке'))+(active?`<span class="py-word">${label(t.audio)}</span>`:i===(round+1)%3?(th?arcadeObject(th,'py-carried'):bag?glasses('py-carried'):art('express-green-bag','Пыхтик держит рюкзак','py-carried')):'');
   }
   d.stage.querySelector('.py-answers').innerHTML=t.choices.map(id=>button('py-answer',d.esc(terms()[id].ru),`data-answer="${id}" data-step="${t.id}"`)).join('');
  }
  syncControls();paint();if(!frame)frame=requestAnimationFrame(tick);
 }
 function syncControls(){const b=d.stage.querySelector('[data-do="py-pause"]');if(b){b.textContent=paused?'Продолжить':'Пауза';b.setAttribute('aria-pressed',String(paused));}for(const el of d.stage.querySelectorAll('[data-do="py-answer"]'))el.disabled=busy;}
 function paint(){
  const now=performance.now(),active=lastRound%3,reduced=d.stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const [i,el] of [...d.stage.querySelectorAll('.py-runner')].entries()){
   const p=lanes[i],hop=reduced||paused?0:Math.sin(now/120+i)*3;
   el.style.transform=`translate(${p.x}px,${hop}px) scale(${i===active?1:.82})`;
   const tag=el.querySelector('.py-word');if(tag&&task().expressGame.theme!==7)tag.style.left=(Math.max(130,Math.min(760,225+p.x))-110-p.x)+'px';
  }
  d.stage.querySelector('.py-whistle')?.classList.toggle('blowing',now<waveUntil);
  const el=d.stage.querySelector('.py-hint');if(el){const message=paused?'Пауза. Нажми «Продолжить», когда будешь готов.':now<hintUntil?hint:'Выбирай перевод яркой бирки — движение продолжается!';if(el.textContent!==message)el.textContent=message;el.classList.toggle('retry',!paused&&now<hintUntil&&hintWrong);d.stage.querySelector('.py-lanes')?.classList.toggle('py-danger',!paused&&now<hintUntil&&hintWrong);}
 }
 function tick(now){
  frame=0;if(!mounted||!d.stage.querySelector('.py-lanes')||!accepts(task())||state().feedback){if(!state().feedback?.expressGameTask)dispose();return;}
  const seconds=clock?Math.min(.06,(now-clock)/1000):0;clock=now;
  const active=lanes[lastRound%3],before=active.x,returning=active.returning;
  const silent=paused||document.hidden||!!document.querySelector('#overlay:not(:empty)');
  if(silent)sounds.stop();else{
   sounds.step(now);
   if(active.x<180&&warnedStep!==task().id&&!returning){warnedStep=task().id;sounds.play('warning');}
  }
  movePykhtiki(lanes,seconds,{paused:silent,slow,activeLane:lastRound%3});
  if(!returning&&before>72&&active.x<=72&&!silent&&!busy&&ready()){busy=true;syncControls();void d.send({type:'c-pykhtiki-escape',step:task().id}).finally(()=>{busy=false;syncControls();});}
  paint();frame=requestAnimationFrame(tick);
 }
 async function click(a,b){
  if(!a.startsWith('py-'))return false;if(!accepts(task())||state().feedback)return true;
  if(a==='py-pause'){paused=!paused;if(paused)sounds.stop();syncControls();paint();}
  else if(a==='py-slow'){slow=!slow;b.textContent=slow?'Обычная скорость':'Помедленнее';b.setAttribute('aria-pressed',String(slow));}
  else if(a==='py-listen'||a==='py-listen-slow'){sounds.stop();await d.playRecording(terms()[task().audio].localRecording||terms()[task().audio].audio||'/lesson'+String(terms()[task().audio].sourceLesson||storyArcadeTheme(task())?.number||7).padStart(2,'0')+'/'+(terms()[task().audio].id||task().audio)+'.mp3',b,null,a.endsWith('slow')?.8:1);}
  else if(a==='py-answer'&&ready()&&!busy&&b.dataset.step===task().id){busy=true;syncControls();try{await d.send({type:'c-pykhtiki-answer',step:task().id,answer:b.dataset.answer});}finally{busy=false;syncControls();}}
  return true;
 }
 function cues(mark){if(task()?.expressGame?.intro){mark('[data-do="c-next"]');return;}if(state().feedback?.correct&&state().feedback.expressGameTask?.expressGame.round===7)mark('[data-do="c-ack"]');}
 return{accepts,render,click,cues,dispose};
}
