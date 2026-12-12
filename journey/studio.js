import {pageReward} from './page-reward.js';
import {createLearningGamesUI} from './learning-games.js';
// Scene direction: the learner manipulates a persistent arrangement, not answer cards.
export function createStudioUI(d){
 const {esc,actor,label,listen,send,primary,secondary,playRecording}=d;
 const game=()=>d.game(),state=()=>game().state.orderedCourseSession||game().state.lessonTen,task=()=>game().task;
 let grammarExample=0,selected=null,focus=null,step=null,hidden=false,playing=false,moving=false,replay=0,resultChoice=null,hiddenClue=null,reviewToken=null;
 let sceneTimer=0,scenePaused=false,sceneRunToken=null,sceneStarted=false;
 const names={lumi:'Луми',mika:'Мика',cat:'Люси'},foods=['cake','rice','pizza','chocolate'];
 const img=(id,cls='')=>`<img class="${cls}" src="/IGRA-SCHOOL-WEB/lesson10/${id}.webp" alt="${esc(game().courseLesson.terms[id]?.ru||names[id]||'Реквизит')}">`;
 const term=id=>game().courseLesson.terms[id];
 const btn=(action,text,attrs='')=>`<button data-do="${action}" ${attrs}>${text}</button>`;
 const glow=(body,cls='')=>`<span class="st-object ${cls}">${body}</span>`;
 function object(id){
  if(foods.includes(id))return img(id);
  if(['mika','cat'].includes(id))return actor(id);
  if(['glad','notGlad','eat','hot'].includes(id))return actor(({glad:'lumi-happy',notGlad:'lumi',eat:'lumi-eating',hot:'lumi-hot'})[id]);
  if(id==='today')return '<span class="st-calendar"><small>КАРНАВАЛ</small><b>Сегодня</b><i>✦</i></span>';
  if(['with','together','everyone'].includes(id))return `<span class="st-mini-cast">${actor('lumi-happy')}${actor('mika')}${id==='everyone'?actor('cat'):''}</span>`;
  if(id==='listen')return actor('mika-listening');
  if(id==='wait')return '<span class="st-pause">Ⅱ<small>Пауза</small></span>';
  if(id==='music')return '<span class="st-record"><i>♫</i></span>';
  if(id==='love')return `<span class="st-love">${actor('mika-listening')}<b>♥</b></span>`;
  if(id==='new')return '<img src="/IGRA-SCHOOL-WEB/lesson10/new-ball-dec10.webp" alt="Новый мяч только что достали из подарочной упаковки">';
  return label(id);
 }
 const games=createLearningGamesUI({...d,object,actor:d.actor,terms:()=>game().courseLesson.terms,task,state});
 const actorAt=(id,x,y,h,cls='')=>`<div class="st-actor ${cls}" style="left:${x}px;top:${y}px;height:${h}px">${actor(id)}</div>`;
 function sceneVisual(v,answer={}){
  const single=id=>actorAt(id,790,215,415,'st-solo');
  if(['intro','lumi-worried'].includes(v))return actorAt('lumi',665,215,415,'st-lead')+(v==='intro'?actorAt('mika',1000,285,345,'st-companion'):'');
  if(['together','album','premiere','studio-win','music-pair','everyone'].includes(v))return actorAt('lumi-happy',650,215,415,'st-lead')+actorAt(v==='music-pair'?'mika-listening':'mika',940,255,375,'st-companion')+(v==='everyone'?actorAt('cat',1090,295,335,'st-third'):'');
  if(v==='pizza')return single('lumi-pizza');
  if(v==='eating'||v==='table-win')return single('lumi-eating');
  if(v==='hot')return '<div class="st-warm-light" aria-hidden="true"></div>'+single('lumi-hot')+'<div class="st-sun-rays" aria-hidden="true">☀</div>';
  if(v==='new-ball')return single('lumi-playing');
  if(v==='music')return single('mika-listening')+'<div class="st-music-notes" aria-hidden="true">♪ ♫ ♪</div>';
  if(v==='writing')return single('mika');
  if(v==='sound-check')return single('mika-listening');
  return single('lumi-happy');
 }
 function clueBox(c,t,s,readOnly=false){const heard=s.clues?.includes(c.id),shown=s.textMode?.filter(x=>x.startsWith(t.id+':')).at(-1)===t.id+':'+c.id&&hiddenClue!==c.id;return `<section class="st-clue ${heard?'heard':''}"><b>${names[c.speaker]||'Рассказчик'}${heard?' · ✓':''}</b>${readOnly?'':btn('st-clue','▶ Реплика',`data-id="${c.id}" aria-label="Послушать: ${names[c.speaker]||'Рассказчик'}"`)}${readOnly?'':btn('st-clue-text',shown?'Скрыть текст':'Показать текст',`data-id="${c.id}" class="st-text-link"`)}${shown?`<div class="st-clue-text">${label(c.audio,true)}</div>`:''}</section>`;}
 function arrangement(t,s,readOnly=false){const a=s.sceneDraft||{},table=t.sceneMode==='table',sound=t.sceneMode==='sound';let html='';
  if(table){html+=t.zones.map((z,i)=>{const x=z.id==='lumi'?575:990;return `<div class="st-place" style="left:${x-82}px;top:430px">${btn('st-place',a[z.id]?object(a[z.id]):'<span>＋</span>',`data-zone="${z.id}" ${readOnly?'disabled':''} aria-label="Поставить блюдо: ${z.label}" class="st-zone ${a[z.id]?'filled':''}"`)}<b>${z.label}</b></div>`;}).join('');}
  else if(sound){const points=[510,800,1080];html+=`<svg class="st-cables" viewBox="0 0 1280 720" aria-hidden="true">${t.zones.map((z,i)=>`<path class="${a[z.id]==='listen'?'on':''}" d="M135 510 Q${points[i]-100} 660 ${points[i]} 525"/>`).join('')}</svg>`;html+=t.zones.map((z,i)=>actorAt(z.id==='mika'&&a[z.id]==='listen'?'mika-listening':z.id==='lumi'?'lumi-happy':z.id,points[i]-107,205,345,a[z.id]==='listen'?'listening':'')+`<div class="st-sound-place" style="left:${points[i]-82}px">${btn('st-place',`${a[z.id]==='listen'?'♫':a[z.id]==='wait'?'Ⅱ':'＋'} <b>${z.label}</b>`,`data-zone="${z.id}" ${readOnly?'disabled':''} class="st-zone ${a[z.id]==='listen'?'on':''}" aria-label="Режим звука: ${z.label}"`)}</div>`).join('');}
  else if(t.sceneMode==='cast'){
   html+=actorAt(a.friend?'lumi-happy':'lumi',485,210,410,'st-cast-lead');
   html+=`<div class="st-friends ${a.friend?'has-friend':''}" role="group" aria-label="Друзья Луми">${(readOnly?[a.friend]:t.items).filter(Boolean).map(id=>`<button data-do="st-direct-place" data-zone="friend" data-item="${id}" aria-label="Пригласить ${id==='cat'?'Люси':'Мику'}" aria-pressed="${a.friend===id}" class="st-friend ${a.friend===id?'chosen':''}" ${readOnly?'disabled':''}>${actor(id)}<b>${names[id]}</b>${a.friend===id?'<small>Вместе с Луми ✓</small>':''}</button>`).join('')}</div>`;
  }
  else html+=`<div class="st-mood-place">${btn('st-place',actor(a.lumi==='glad'?'lumi-happy':'lumi'),`data-zone="lumi" ${readOnly?'disabled':''} class="st-zone" aria-label="Выражение лица Луми"`)}</div>`;
  if(!readOnly)html+=`<aside class="st-clues">${t.clues.map(c=>clueBox(c,t,s)).join('')}</aside>${t.sceneMode==='cast'?'':`<div class="st-tray ${table?'food-tray':''}" role="group" aria-label="Реквизит">${t.items.map(id=>btn('st-select',glow(sound&&id==='listen'?'<span class="st-headphones"><svg viewBox="0 0 80 70" aria-hidden="true"><path d="M13 46V32a27 27 0 0 1 54 0v14"/><rect x="7" y="33" width="16" height="29" rx="7"/><rect x="57" y="33" width="16" height="29" rx="7"/></svg></span>':object(id))+`<small>${id==='wait'?'Пауза':id==='listen'?'Слушать':names[id]||term(id)?.ru||id}</small>`,`data-id="${id}" aria-pressed="${selected===id}" class="${selected===id?'selected':''}"`)).join('')}</div>`}`;
  return html;
 }
 function postcard(s){const rows=Object.entries(s.sceneResults||{}),food=rows.filter(([,v])=>foods.includes(v.lumi)).at(-1)?.[1]||{},sound=rows.filter(([,v])=>v.lumi==='listen').at(-1)?.[1]||{};return `<section class="st-postcard" data-replay="${replay}"><div class="st-postcard-title">Твоя живая открытка <small>КАРНАВАЛ ДРУЗЕЙ</small></div><div class="st-postcard-food">${['lumi','mika'].map(id=>`<div>${actor(id==='lumi'?'lumi-happy':'mika')}${food[id]?img(food[id],'st-dish'):''}<b>${names[id]}</b></div>`).join('')}</div><div class="st-postcard-music">${['lumi','mika','cat'].map(id=>`<div class="${sound[id]==='listen'?'playing':''}">${actor(id==='lumi'?'lumi-happy':id==='mika'?(sound[id]==='listen'?'mika-listening':'mika'):'cat')}<b>${sound[id]==='listen'?'♫':'Ⅱ'}</b></div>`).join('')}</div><div class="st-postcard-caption">${label('everyoneGlad')}</div></section>`;}
 function render(){clearTimeout(sceneTimer);const t=task(),s=state(),f=s.feedback;if(t.type!=='c-game'||f)games.dispose();const changed=step!==t.id||reviewToken!==game().devReview?.token;d.stage.classList.toggle('st-enter',changed);if(changed){grammarExample=0;selected=null;focus=null;hidden=false;hiddenClue=null,reviewToken=null;resultChoice=null;step=t.id;reviewToken=game().devReview?.token;playing=false;moving=false;}const scene=f?.scene||t.event;const table=(f?.sceneLayout||t).sceneMode==='table';d.stage.classList.toggle('st-table',table);d.stage.dataset.arrangement=(f?.sceneLayout||t).sceneMode||'';d.stage.dataset.visual=f?.visual||t.visual||'';
  d.stage.classList.remove('cr-cinematic','cr-feedback','cr-has-visual','cr-books-context');d.stage.dataset.kind=f?'st-feedback':t.type;d.stage.dataset.scene=scene;d.stage.dataset.step=t.id;
  const src=table?'/IGRA-SCHOOL-WEB/lesson10/studio-table-friends.webp':scene==='L10B'?'/IGRA-SCHOOL-WEB/lesson10/L10B.webp':'/IGRA-SCHOOL-WEB/lesson10/studio-'+({L10A:'backstage',L10C:'theatre'}[scene]||'theatre')+'.webp';if(d.background.getAttribute('src')!==src)d.background.src=src;
  d.background.alt=game().courseLesson.locations.find(x=>x.id===scene)?.title||'Твоя премьера';d.title.textContent=d.background.alt;d.chapter.textContent='УРОК 10 · ЖИВАЯ ОТКРЫТКА';d.objective.textContent='';d.cast.innerHTML='';d.language.innerHTML='';d.action.innerHTML='';d.links.innerHTML='';
  const caption=f?.sceneLayout?.sceneMode==='mood'?(f.correct?'Выражение лица совпало с репликой. Теперь поможем Луми справиться с волнением.':'Луми говорит: «Я не рад». Посмотри на его грустное лицо и попробуй снова.'):f?.writing?(f.correct?'Подпись готова. Продолжим создавать открытку.':'Проверь направление и порядок черт. Можно посмотреть показ ещё раз.'):f?(f.correct?(f.note||'Кадр ожил! Прочитай и послушай свою реплику.'):(f.note||'Запомни правильный ответ. Затем попробуй снова.')):t.text;
  d.context.innerHTML=`<section class="st-director"><div class="st-speaker">${actor(f?.dialogue?.speaker||t.speaker||'cat')}</div><div><small>${s.progress.phase==='review'?'ВОЗВРАЩАЕМСЯ К ТРУДНОМУ':f?'РЕЗУЛЬТАТ КАДРА':t.final?'ТВОЯ ПРЕМЬЕРА':`${names[t.speaker]||'Люси'} · МАСТЕРСКАЯ ОТКРЫТКИ`}</small><p>${esc(caption)}</p></div><span class="st-progress" title="Обязательные задания, включая письмо">${game().devReview?.active?game().devReview.position:s.progress.mainDone}<small>${game().devReview?.active?'сцена / '+game().devReview.count:'этап / '+s.progress.mainTotal}</small></span></section>`;
  let html='',controls='';
  if(f){const clue=f.reviewClues?.find(q=>q.id===(resultChoice||f.clueFocus)),answerId=clue?.audio||f.audio||f.term;html=f.sceneLayout?arrangement(f.sceneLayout,{...s,sceneDraft:f.sceneLayout.sceneMode==='mood'?{lumi:f.term==='notGlad'?'notGlad':'glad'}:f.sceneDraft},true):sceneVisual(f.visual);html+=`<section class="st-result ${f.correct?'correct':'error'}"><h2>${f.correct?'Получилось!':'Запомни правильный ответ'}</h2>${f.reviewClues?.length>1?`<div class="st-answer-tabs">${f.reviewClues.map(q=>btn('st-result-clue',names[q.id]||names[q.speaker]||'Реплика',`data-id="${q.id}" aria-pressed="${q.id===clue?.id}"`)).join('')}</div>`:''}${label(clue?.audio||f.term,true)}${listen(answerId)}${f.dialogue?.reply?`<div class="st-reply"><b>Мика отвечает</b>${label(f.dialogue.reply,true)}${listen(f.dialogue.reply,'npc')}</div>`:''}${f.writing?`<p>${esc(f.writing.message)}</p>`:''}</section>`;controls=primary('c-ack',f.correct?'Следующий кадр':'Исправить сцену');}
  else if(t.type==='c-game'){html=games.render(t,s);}
  else if(t.type==='c-learn'){
   html=`<section class="st-new-word"><small>НОВОЕ СЛОВО</small>${label(t.term,true)}${listen(t.term)}</section><div class="st-word-image">${object(t.visual||t.term)}</div>`;
   controls=primary('c-next',t.next||'Дальше');
  }
  else if(t.type==='c-grammar'){
   const g=t.grammar;
   html=sceneVisual(t.visual)+`<section class="st-grammar"><small>СЕКРЕТ КИТАЙСКОЙ ФРАЗЫ</small><h2>${esc(g.title)}</h2><p class="st-grammar-rule">${esc(g.rule)}</p><div class="st-grammar-tabs">${g.model.map((_,i)=>btn('st-grammar-example','Пример '+(i+1),`data-example="${i}" aria-pressed="${i===grammarExample}"`)).join('')}</div><div class="st-grammar-models">${g.model.filter((_,i)=>i===grammarExample).map(id=>`<div>${label(id,true)}${listen(id)}</div>`).join('')}</div><p>${esc(g.meaning)}</p></section>`;
   controls=primary('c-next','Теперь попробую сам');
  }
  else if(t.type==='c-scene'){
   html=arrangement(t,s);const missing=t.clues.find(c=>!s.clues.includes(c.id)),placed=t.zones.every(z=>s.sceneDraft[z.id]);
   const tip=missing?'Послушай реплику или нажми «Показать текст».':placed?(t.continuousScene?'Проверяем заказ…':'Сцена готова. Проверь, совпала ли она с репликой.'):t.sceneMode==='cast'?'Нажми на друга, которого пригласишь.':t.sceneMode==='mood'?'Нажми на подходящее выражение лица.':selected?'Теперь нажми на подсвеченное место.':'Выбери предмет или действие внизу.';
   controls=`<span class="st-tip">${tip}</span>`+secondary('c-scene-clear','Сначала')+(missing?primary('st-clue','▶ Послушать реплику',`data-id="${missing.id}"`):primary('c-scene-check','Проверить сцену',placed?'':'disabled'));
  }
  else if(t.type==='c-explore'){const seen=id=>s.discoveries.includes(t.id+':'+id);html=`<div class="st-discoveries count-${t.words.length}">${t.words.map(id=>btn('st-discover',glow(object(id))+`<small>${seen(id)?'✓ Открыто':'Нажми и исследуй'}</small>`,`data-id="${id}" aria-label="Исследовать предмет ${t.words.indexOf(id)+1}" class="${seen(id)?'known':''}"`)).join('')}</div>`;if(focus&&t.words.includes(focus))html+=`<section class="st-word-reveal">${label(focus,true)}${listen(focus)}</section>`;else html+='<div class="st-discovery-note">В этой комнате вещи умеют рассказывать.<br>Исследуй каждую.</div>';controls=primary('c-next','Взять открытия с собой',t.words.every(seen)?'':'disabled');}
  else if(['c-build','c-dialogue'].includes(t.type)){html=sceneVisual(t.visual);const heard=!t.audio||s.heard.includes(t.id);if(t.audio)html+=`<section class="st-question">${btn('c-play','▶ Вопрос Мики')}${btn('c-text-mode','Показать текст','class="st-text-link"')}${s.textMode.includes(t.id)?label(t.audio,true):''}</section>`;html+=`<section class="st-script"><div class="st-script-heading">ТВОЯ РЕПЛИКА <small>${s.draft.length} / ${t.slots}</small></div><div class="st-slots">${Array.from({length:t.slots},(_,i)=>`<div>${s.draft[i]?label(s.draft[i]):'<span>·</span>'}</div>`).join('')}</div><div class="st-words">${t.choices.map(id=>btn('c-tile',label(id),`data-id="${id}" ${!heard||s.draft.includes(id)||s.draft.length===t.slots?'disabled':''}`)).join('')}</div></section>`;controls=secondary('c-clear','Собрать заново')+primary('c-answer','Снять кадр',s.draft.length===t.slots?'':'disabled');}
  else if(t.type==='c-choice'){const heard=!t.audio||s.heard.includes(t.id);html=(t.choiceMode==='picture'?'':sceneVisual(t.visual))+`<section class="st-sound-test ${t.choiceMode==='picture'?'st-picture-test':''}">${t.audio?btn('c-play','▶ Слушать слово')+btn('c-text-mode','Показать текст','class="st-text-link"'):''}${t.audio&&s.textMode.includes(t.id)?label(t.audio):''}<div>${t.choices.map(id=>btn('c-answer',t.choiceMode==='picture'?object(id):label(id),`data-answer="${id}" ${heard?'':'disabled'} aria-label="Выбрать вариант ${t.choices.indexOf(id)+1}"`)).join('')}</div></section>`;}

  else if(t.type==='c-complete'){d.context.innerHTML='';d.cast.innerHTML='';d.objects.innerHTML=pageReward(10)+`<div class="st-controls">${primary('map','На карту островов')}${secondary('c-restart','Новая постановка')}</div>`;return;}
  else if(t.visual==='studio-win'){html=postcard(s);controls=secondary('st-replay','▶ Оживить ещё раз')+(t.type==='c-complete'?primary('map','На карту островов')+secondary('c-restart','Новая постановка'):primary('c-next',t.next));}
  else {html=sceneVisual(t.visual);if(t.model&&!hidden)html+=`<section class="st-caption count-${t.model.length}">${t.model.map(id=>`<div>${label(id,true)}${listen(id)}</div>`).join('')}</section>`;else if(t.type==='c-speak')html+='<section class="st-caption"><h2>Твой голос — твоя история</h2><p>Расскажи вслух, что происходит.<br>Или разыграй разговор с другом.</p></section>';else html+=`<section class="st-story-card"><span>${scene==='L10A'?'01':scene==='L10B'?'02':'03'}</span><h2>${t.visual==='intro'?'Из-за занавеса — на сцену':t.visual==='writing'?'Подписи оживают':t.visual==='premiere'?'Теперь ты режиссёр':d.background.alt}</h2><p>${t.visual==='intro'?'Помоги Луми рассказать о себе. Решай, кто будет в кадре и что произойдёт.':t.visual==='writing'?'Знак за знаком — твоя история на китайском.':'Исследуй. Слушай. Меняй сцену.'}</p></section>`;controls=(t.type==='c-speak'?secondary('st-hide',hidden?'Показать опору':'Скрыть готовые фразы'):'')+primary('c-next',t.next||'Попробовать самому');}
  const flowing=f?.sceneLayout?.continuousScene||!f&&t.continuousScene;
  if(flowing){
   const token=game().devReview?.token;
   if(sceneRunToken!==token){sceneRunToken=token;sceneStarted=false;scenePaused=false;}
   controls=controls.replace(/<button\b[^>]*data-do="(?:c-scene-check|c-ack)"[^>]*>[\s\S]*?<\/button>/g,'')+secondary('st-flow-pause',scenePaused?'▶ Продолжить':'Ⅱ Пауза');
   if(!scenePaused){
    const at=t.id,feedbackStep=f?.step;
    const action=f?'c-ack':t.zones.every(z=>s.sceneDraft[z.id])&&t.clues.every(c=>s.clues.includes(c.id))?'c-scene-check':null;
    const missing=!f&&t.clues.find(c=>!s.clues.includes(c.id));
    const run=()=>{if(task().id!==at||game().devReview?.token!==token||state().feedback?.step!==feedbackStep||scenePaused)return;if(playing||moving||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){sceneTimer=setTimeout(run,200);return;}if(action)send({type:action});else if(missing&&sceneStarted)click('st-clue',{dataset:{id:missing.id}});};
    if(action||missing&&sceneStarted)sceneTimer=setTimeout(run,f?(f.correct?1500:2800):500);
   }
  }
  d.objects.innerHTML=html+`<div class="st-controls">${controls}</div>`;
 }
 async function click(a,b){if(await games.click(a,b))return true;if(moving)return true;if(!a.startsWith('st-'))return false;if(playing)return true;const t=task();
  if(a==='st-grammar-example'){grammarExample=Math.min(t.grammar.model.length-1,Math.max(0,Number(b.dataset.example)||0));render();return true;}
  if(a==='st-direct-place'){
   if(!d.canSend())return true;
   const item=b.dataset.item,from=b.getBoundingClientRect(),token=game().devReview?.token;
   await send({type:'c-place',zone:b.dataset.zone,item});
   const chosen=d.stage.querySelector(`[data-do="st-direct-place"][data-item="${item}"]`);
   if(chosen&&task().id===t.id&&game().devReview?.token===token&&!d.stage.classList.contains('quiet')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const to=chosen.getBoundingClientRect(),scale=document.getElementById('frame').getScreenCTM()?.a||1;
    chosen.animate([{transform:`translate(${(from.x-to.x)/scale}px,${(from.bottom-to.bottom)/scale}px)`},{transform:'translate(0,0)'}],{duration:700,easing:'cubic-bezier(.22,.7,.35,1)'});
   }
   return true;
  }
  if(a==='st-flow-pause'){scenePaused=!scenePaused;render();return true;}
  if(t.continuousScene&&scenePaused)return true;
  if(a==='st-select'){selected=b.dataset.id;if(t.sceneMode==='mood')await send({type:'c-place',zone:'lumi',item:selected});else render();return true;}
  if(a==='st-place'){if(!selected||!d.canSend())return true;moving=true;try{const origin=d.stage.querySelector(`[data-do="st-select"][data-id="${selected}"] .st-object`),zone=b;const item=selected,stepId=t.id;if(origin&&!d.stage.classList.contains('quiet')){const matrix=document.getElementById('frame').getScreenCTM(),scale=matrix?.a||1,from=origin.getBoundingClientRect(),to=zone.getBoundingClientRect(),ghost=origin.cloneNode(true);ghost.className='st-flying';ghost.style.cssText=`left:${(from.left-d.stage.getBoundingClientRect().left)/scale}px;top:${(from.top-d.stage.getBoundingClientRect().top)/scale}px;width:${from.width/scale}px;height:${from.height/scale}px`;d.objects.append(ghost);try{await ghost.animate([{transform:'translate(0,0)'},{transform:`translate(${(to.x+to.width/2-from.x-from.width/2)/scale}px,${(to.y+to.height/2-from.y-from.height/2)/scale}px) scale(.85)`}],{duration:430,easing:'cubic-bezier(.22,.7,.35,1)'}).finished;}catch{}ghost.remove();}if(task().id===stepId)await send({type:'c-place',zone:b.dataset.zone,item});return true;}finally{moving=false;}}
  if(a==='st-discover'){focus=b.dataset.id;await send({type:'c-discover',id:focus});return true;}
  if(a==='st-result-clue'){resultChoice=b.dataset.id;render();return true;}
  if(a==='st-hide'){hidden=!hidden;render();return true;}
  if(a==='st-replay'){replay++;render();return true;}
  if(a==='st-clue-text'){const id=b.dataset.id,key=t.id+':'+id;if(state().textMode.filter(x=>x.startsWith(t.id+':')).at(-1)===key&&hiddenClue!==id){hiddenClue=id;render();}else {hiddenClue=null;await send({type:'c-clue',step:t.id,id,text:true});}return true;}
  if(a==='st-clue'){sceneStarted=true;const c=t.clues.find(c=>c.id===b.dataset.id),id=t.id,token=game().devReview?.token;playing=true;const finish=async()=>{playing=false;if(task().id===id&&game().devReview?.token===token)await send({type:'c-clue',step:id,id:c.id});};try{await playRecording(term(c.audio)?.audio||'/IGRA-SCHOOL-WEB/lesson10/'+c.audio+'.mp3',b,finish);}finally{playing=false;}return true;}
  return true;
 }
 return{render,click,cues(mark){if(task().type==='c-game'&&!state().feedback){const v=state().learningGames[task().id],g=task().game;mark(v.feedback?'[data-do="lg-ack"]':g.kind==='memory'?'[data-do="lg-flip"]:not(:disabled)':g.kind==='claw'?v.heard.includes(v.round)?'[data-do="lg-grab"]':'[data-do="lg-listen"]':g.kind==='recall'?'[data-do="lg-recall"]':g.kind==='sort'?'[data-do="lg-answer"]':'[data-do="lg-tile"]:not(:disabled)');}else if(state().feedback)mark('[data-do="c-ack"]');else if(task().type==='c-explore')mark(task().words.every(id=>state().discoveries.includes(task().id+':'+id))?'[data-do="c-next"]':'[data-do="st-discover"]:not(.known)');else if(['c-build','c-dialogue'].includes(task().type))mark(task().audio&&!state().heard.includes(task().id)?'[data-do="c-play"]':state().draft.length===task().slots?'[data-do="c-answer"]':'[data-do="c-tile"]:not(:disabled)');else if(task().type==='c-choice')mark(!task().audio||state().heard.includes(task().id)?'[data-do="c-answer"]':'[data-do="c-play"]');else if(task().type==='c-scene')mark(task().zones.every(z=>state().sceneDraft[z.id])&&task().clues.every(q=>state().clues.includes(q.id))?'[data-do="c-scene-check"]':task().clues.some(q=>!state().clues.includes(q.id))?'[data-do="st-clue"]':task().sceneMode==='cast'?'[data-do="st-direct-place"]':selected?'[data-do="st-place"]':'[data-do="st-select"]');else mark('[data-do="c-next"]');}};
}
