import {lateDialogue} from './late-dec6-ui.js';
import {carnivalDialogue} from './carnival-dialogue.js';
import {heroArt} from './mission-scenes.js';
import {createFluffyMaze} from './fluffy-maze.js';
import {strokeFeedback} from './stroke-play-ui.js';
import {bridgeReady,crossStrokeBridge} from './stroke-bridge-ui.js';
import {createSceneActions,recognitionScene,conversationScene,detectiveScene} from './scene-actions.js';
import {newGameMarkup} from './adventure-ui.js';
import {renderFestival,festivalClick} from './festival-ui.js';
import {magicThemes} from './magic-themes.js';
import {renderMarket,marketOrder} from './market-ui.js';
import {gardenPlant,gardenStage} from './learning-garden.js';
import {memoryFace,memoryMode} from './memory-modes.js';
import {markTone} from './pinyin-input.js';
import {createEchoRecorder} from './echo-recorder.js';
import {createTripleDrag} from './triple-drag.js';
import {contextualAssembly} from './contextual-assembly.js';
export function createLearningGamesUI(d){
 const fluffyMaze=createFluffyMaze(d);
 let active=false,lastStep=null,recorder=createEchoRecorder(),nextTimer=0,paused=false;const listeningRuns=new Set();
 let exampleTask=null,exampleIndex=0,exampleOpen=false,dialoguePlay=0;
 const tripleDrag=createTripleDrag(d.stage,{
  ready:()=>d.task()?.game?.kind==='triple'&&!active&&d.canSend()&&!state()?.feedback,
  context:()=>d.task()?.id+':'+state()?.round+':'+d.game().devReview?.token,
  drop:async(channel,id)=>{const step=d.task().id;active=true;d.stage.dataset.learningBusy='true';try{if(d.task().game.dragMatching)await d.send({type:'c-game-action',step,action:{type:'drop-key',channel,id}});else{await d.send({type:'c-game-action',step,action:{type:'select-key',channel,id}});if(state()?.selection?.hanzi&&state()?.selection?.audio)await d.send({type:'c-game-action',step,action:{type:'connect'}});}}finally{active=false;delete d.stage.dataset.learningBusy;}}
 });
 const sceneActions=createSceneActions(d.stage,{ready:()=>!active&&d.canSend()&&!state()?.feedback,context:()=>d.task()?.id+':'+state()?.round+':'+d.game().devReview?.token,commit:async action=>{const step=d.task().id;active=true;try{await d.send({type:'c-game-action',step,action});}finally{active=false;}}});
 let swipeStart=null;
 d.stage.addEventListener('pointerdown',e=>{const b=e.target.closest('.fest-G037 .fest-target');if(b){swipeStart={b,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId);}});
 d.stage.addEventListener('pointerup',e=>{const start=swipeStart;swipeStart=null;if(start&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>25){start.b.dataset.swiped='true';void click('lg-work-aim',start.b);}});
 d.stage.addEventListener('keydown',e=>{const b=e.target.closest('.fest-G037 .fest-target');if(b&&['Enter',' '].includes(e.key)){e.preventDefault();b.dataset.swiped='true';void click('lg-work-aim',b);}});
 const esc=d.esc,button=(a,text,attrs='')=>`<button data-do="lg-${a}" ${attrs}>${text}</button>`;
 const state=()=>d.state().learningGames?.[d.task().id];
 const data=()=>d.task().game;
 const practiceLabel=id=>{const t=d.terms()[id]||{};return `<span class="cr-han" lang="zh">${esc(t.hanzi||'')}</span><span class="cr-pin">${esc(t.pinyin||'')}</span>`;};
 const label=id=>data().finalPractice||data().robotPinyin?practiceLabel(id):d.label(id,true);
 const bare=id=>d.terms()[id]?.hanzi===''?'<span class="og-remove-word">Убрать лишнее</span>':'<span class="cr-han" lang="zh">'+esc(d.terms()[id]?.hanzi||'')+'</span>';
 function render(t,s){
  tripleDrag.reset();sceneActions.reset();
  clearTimeout(nextTimer);const g=t.game,v=s.learningGames[t.id],r=g.rounds?.[v.round],f=v.feedback;const current=t.id+':'+v.round+':'+d.game().devReview?.token;if(current!==lastStep){recorder.dispose();lastStep=current;exampleOpen=false;}
  if(g.mazeMonsters)return fluffyMaze.render(t,v);
  fluffyMaze.dispose();
  const exampleKey=t.id+':'+d.game().devReview?.token;
  if(exampleTask!==exampleKey){exampleTask=exampleKey;exampleIndex=0;exampleOpen=false;}
  if(f)exampleOpen=false;
  const resultHero=g.hero||(g.conversationOrder?magicThemes[g.lessonId]?.hero:null);let content='',controls='';
  if(r?.dialoguePresentation==='late'||g.lateConversation&&r?.dialoguePresentation!=='standard'){content=lateDialogue(g,v,r,{button,esc,terms:d.terms()});controls='<span class="lg-counter">'+(v.round+1)+' / '+g.rounds.length+'</span>';if(f)controls+=button('ack',f.correct?'Дальше':'Попробовать ещё раз','class="primary"');}
  else if(r?.dialoguePresentation==='carnival'||g.carnivalConversation&&r?.dialoguePresentation!=='standard'){content=carnivalDialogue(g,v,r,{button,esc,terms:d.terms()});controls='<span class="lg-counter">'+(v.round+1)+' / '+g.rounds.length+'</span>';if(f)controls+=button('ack',f.correct?'Дальше':'Попробовать ещё раз','class="primary"');}
  else if(f&&g.kind==='market'){content=`<div class="lg-result lg-market-result ${f.correct?'win':'retry'}"><h2>${f.correct?'Заказ готов!':'Проверь заказ'}</h2>${marketOrder(f.order,{label:d.label})}<p>${esc(f.explanation)}</p>${r.replies?label(f.expected)+d.listen(f.expected):''}</div><div class="lg-market-delivery ${f.correct?'leaving':''}">${f.correct?d.actor('squirrel'):'<b class="lg-basket-caption">У тебя в корзине</b>'}<div>${(f.correct?f.order:Object.entries(f.answer||{}).filter(([,n])=>n>0).map(([id,count])=>({id,count}))).map(x=>`<span>${d.object(x.id)}<b>× ${x.count}</b></span>`).join('')||'<span>Пока пусто</span>'}</div></div>`;controls=button('ack',f.correct?'Следующий заказ':'Исправить заказ','class="primary"');}
  else if(f&&g.assemblyScene){const panel=contextualAssembly(g,v,r,{esc,button,bare,label:d.label,listen:d.listen});content=panel.content;controls=panel.controls;}
  else if(f&&g.kind==='festival'){
   const snapshot=structuredClone(v);if(g.simpleRetryFeedback&&!f.correct)snapshot.feedback.reveal=false;if(snapshot.work&&r.turns)snapshot.work.phase=Math.min(snapshot.work.phase,r.turns.length-1);if(snapshot.work&&r.missions)snapshot.work.phase=Math.min(snapshot.work.phase,r.missions.length-1);
   content=renderFestival(g,snapshot,r,{button,bare,object:d.object,esc,terms:d.terms()}).content+`<div class="fest-result-banner ${f.correct?'win':'retry'}"><strong>${f.correct?'✓ Получилось!':g.simpleRetryFeedback?esc(g.retryMessage||'Ответ неверный, попробуй ещё раз.'):f.reveal===false?'Попробуем ещё раз':'Посмотри образец'}</strong>${g.praiseOnly||!f.correct&&g.simpleRetryFeedback?'':'<p>'+esc(f.explanation)+'</p>'}${!f.correct&&f.reveal&&!g.simpleRetryFeedback?((g.mode==='stroke-play'||g.pandaJourney)?strokeFeedback(r,d.terms(),esc):label(f.expected)):''}</div>`;
   controls=bridgeReady(g,v)?button('bridge-cross','Перейти мост','class="primary"'):button('ack',f.correct?'Дальше':'Попробовать ещё раз','class="primary"');
  }
  else if(f?.correct&&(g.kind==='triple'||g.kind==='recognition'&&g.mode!=='number-match')){content=g.kind==='triple'?newGameMarkup(g,v,r,{button,bare,object:d.object,esc,terms:d.terms()}).content:recognitionScene(g,v,r,{button,label:d.label,object:d.object,esc,terms:d.terms()});content+=`<div class="scene-complete win">${g.kind==='triple'?'Спасибо! Карточка готова: друг сможет прочитать и послушать слово.':g.mode==='hanzi-audio'?'Спасибо! Теперь запись подписана правильно.':g.readingChoice?'Верно! Ты выбрал подходящую картинку.':'Спасибо! Теперь у картинки есть правильная подпись.'}</div>`;}
  else if(f){content=`<div class="lg-result ${f.correct?'win':'retry'}"><h2>${f.correct?'Получилось!':f.reveal===false?'Попробуй ещё раз':'Посмотри образец'}</h2>${f.reveal===false||f.correct&&g.answerOnlyOnError?'':label(f.expected)+d.listen(f.expected)}<p>${esc(g.kind==='recall'&&f.correct?(gardenStage(s.skillEvidence,f.expected)?'Ты вспомнил слово самостоятельно — в саду вырос цветок.':'Ты справился с опорой. Вернёмся к слову позже — самостоятельный ответ вырастит цветок.'):f.explanation)}</p></div><div class="lg-result-world ${f.correct?'celebrate':''}">${g.kind==='recall'&&f.correct?gardenPlant(s.skillEvidence,f.expected):(resultHero?heroArt(resultHero,f.correct?'success':'problem'):(d.object(f.expected)||d.actor(f.correct?'lumi-happy':'lumi')))}</div>`;controls=button('ack',f.correct?'Дальше':'Попробовать ещё раз','class="primary"');}
  else if(g.kind==='memory'){
   const face=(card)=>{const id=card.slice(0,-3),term=d.terms()[id],kind=memoryFace(g,card);if(kind==='picture')return d.object(id);if(kind==='hanzi')return bare(id);if(kind==='hanzi-only')return `<span class="cr-han" lang="zh">${esc(term.hanzi)}</span>`;if(kind==='pinyin')return `<span class="cr-pin">${esc(term.pinyin)}</span>`;if(kind==='audio')return `<span class="lg-audio-face" aria-hidden="true">♪<i></i><i></i><i></i></span><small>${v.memoryHeard?.includes(card)?'Прослушано':'Послушай карточку'}</small>`;return `<span class="lg-memory-meaning" lang="ru">${esc(term.ru)}</span>`;};
   const audioCards=v.open.filter(card=>memoryFace(g,card)==='audio');const audioCard=audioCards[0];
   const wideMeanings=memoryMode(g).faces.includes('meaning')&&!g.compactMemory&&g.words.length>4&&g.words.some(id=>(d.terms()[id]?.ru||'').length>30);
   content=`<div class="lg-memory ${g.compactMemory?'club-memory':''} ${wideMeanings?'lg-memory-wide':''}" style="--memory-columns:${wideMeanings?4:Math.min(6,g.words.length)};--memory-rows:${wideMeanings?Math.ceil(v.cards.length/4):2};--memory-meaning-size:${g.compactMemory?24:g.words.length<=4?32:wideMeanings?26:28}px" role="group" aria-label="${esc(memoryMode(g).label)}">${v.cards.map((card,i)=>{const shown=v.open.includes(card)||v.matched.includes(card),match=v.matched.includes(card);return button('flip',`<span class="lg-card-inner"><span class="lg-card-back themed-memory" style="background-image:url('${g.cardBack?.scene||t.background}')"><img class="memory-host" src="${g.cardBack?.hero||g.hero}" alt=""><span class="memory-back-title">${esc(g.cardBack?.title||'Игра с друзьями')}</span></span><span class="lg-card-front">${face(card)}</span></span>`,`data-card="${card}" class="lg-card ${shown?'flipped':''} ${match?'matched':''}" ${shown?'disabled':''} aria-label="Карточка ${i+1}${shown?' · открыта':''}"`);}).join('')}</div>`;
   controls=`<span class="lg-counter">Пары: ${v.matched.length/2} / ${g.words.length}</span>${audioCards.map((card,i)=>button('card-audio','▶ Карточка '+(v.cards.indexOf(card)+1),`data-card="${card}" class="primary"`)+button('card-text','Текст '+(i+1),`data-card="${card}" class="secondary"`)).join('')}`;
   if(audioCard&&v.memoryText?.includes(audioCard))content+=`<div class="lg-memory-transcript">${label(audioCard.slice(0,-3))}</div>`;
  }else{
   const heard=!r.audio||v.heard.includes(v.round),text=!g.guidanceNoAnswers&&v.textUsed.includes(v.round);
   content=`<div class="lg-round-prompt"><b>${esc(r.prompt||t.text)}</b>${r.audio?`<div>${button('listen','▶ Слушать')}${!g.guidanceNoAnswers&&(!g.hideAnswerUntilAttempt||v.failures?.[v.round])?button('text','Показать текст','class="lg-text"'):''}${text?label(r.audio):''}</div>`:''}</div>`;
   if(g.kind==='festival'){const panel=renderFestival(g,v,r,{button,bare,object:d.object,esc,terms:d.terms()});content+=panel.content;controls=panel.controls;}else if(['triple','parcel','missing'].includes(g.kind)){const panel=newGameMarkup(g,v,r,{button,bare,object:d.object,esc,terms:d.terms()});content+=panel.content;controls=panel.controls;}else if(g.kind==='recognition'&&g.mode!=='number-match'){content+=recognitionScene(g,v,r,{button,label:bare,object:d.object,esc,terms:d.terms()});}else if(g.kind==='recognition'){
    content+='<img class="lg-conversation-hero" src="'+esc(g.hero)+'" alt="Герой ждёт подпись">';
    if(g.mode!=='audio-image')content+='<div class="lg-before">'+(g.mode==='number-match'&&r.direction==='digits-hanzi'?'<strong class="cr-han">'+esc(r.number)+'</strong>':bare(r.term))+'</div>';
    content+='<div class="lg-dialogue-choices">'+r.choices.map((id,i)=>g.mode==='hanzi-audio'?'<div class="lg-sound-choice">'+button('option-audio','▶ Запись '+(i+1),'data-id="'+id+'" class="secondary"')+button('answer','Этот звук','data-answer="'+id+'" class="primary" '+(v.optionHeard?.includes(v.round+':'+id)?'':'disabled'))+'</div>':button('answer',g.mode==='number-match'?(r.direction==='hanzi-digits'?'<strong class="cr-han">'+esc(id.slice(1))+'</strong>':bare(id)):'<div class="og-illustration">'+d.object(id)+'</div><span class="og-caption">'+esc(d.terms()[id]?.ru||'')+'</span>','data-answer="'+id+'" '+(heard?'':'disabled'))).join('')+'</div>';
   }else if(g.kind==='detective'){
    const panel=detectiveScene(g,v,r,{button,label:g.finalPractice?practiceLabel:d.label,esc});content+=panel.content;controls=panel.controls;
   }else if(g.kind==='market'){content+=renderMarket(g,v,{button,object:d.object,actor:d.actor,terms:d.terms,label:d.label,esc});if(v.marketPhase!=='reply')controls=button('order-check','Заказ собран','class="primary" '+(heard?'':'disabled'));}
   else if(g.kind==='claw'){
    content+=`<div class="lg-machine"><div class="lg-rail"></div><div class="lg-claw" style="left:${16.67+33.33*v.position}%"><i></i><svg viewBox="0 0 100 95" aria-hidden="true"><path d="M50 0V30M48 30L20 53L24 83M52 30L80 53L76 83"/><circle cx="50" cy="32" r="12"/></svg></div><div class="lg-prizes">${r.choices.map((id,i)=>`<div class="lg-prize ${i===v.position?'aimed':''}">${d.object(id)}</div>`).join('')}</div><div class="lg-machine-base">${esc(g.machineLabel||"МАСТЕРСКАЯ МИКИ")}</div></div>`;
    controls=button('left','◀','class="secondary" aria-label="Клешня влево" '+(!heard?'disabled':''))+button('grab',esc(g.grabLabel||'Забрать угощение'),'class="primary" '+(!heard?'disabled':''))+button('right','▶','class="secondary" aria-label="Клешня вправо" '+(!heard?'disabled':''));
   }else if(g.kind==='sort'){
    content+=`<div class="lg-conveyor"><div class="lg-belt-lines"></div><div class="lg-cargo">${d.object(r.item)}<div>${d.label(r.item)}</div></div></div><div class="lg-sort-bins">${g.bins.map(b=>button('answer',`<span>${esc(b.label)}</span><small>Положить сюда</small>`,`data-answer="${b.id}" class="lg-bin"`)).join('')}</div>`;
   }else if(g.assemblyScene){const panel=contextualAssembly(g,v,r,{esc,button,bare,label:d.label,listen:d.listen});content+=panel.content;controls=panel.controls;}
   else if(g.conversationOrder){content+=conversationScene(g,v,r,{button,label:d.label,esc});controls=(v.draft.length===r.target.length?button('dialogue-play','▶ Послушать мой разговор','class="secondary"'):'')+button('clear','Заново','class="secondary"')+button('check','Проверить разговор','class="primary" '+(v.draft.length===r.target.length?'':'disabled'));}
   else if(['transform','repair','train'].includes(g.kind)){
    if(r.from)content+=`<div class="lg-before"><small>БЫЛО</small>${label(r.from)}</div>`;
    if(r.error)content+=`<div class="lg-error-line"><small>В ЭТОЙ ЗАПИСИ ОШИБКА</small>${r.error.map(id=>`<span>${d.label(id)}</span>`).join('')}</div>`;
    content+=`<div class="lg-assembly ${g.kind==='train'?'lg-train':''} ${g.conversationOrder?'lg-conversation-order':''}">${g.styledTrain?'<span class="l7-locomotive"><img src="/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp" alt="Книжный паровоз"></span>':''}${Array.from({length:r.target.length},(_,i)=>`<div class="lg-slot">${g.conversationOrder?'<b class="lg-line-number">'+(i+1)+'</b>':''}${v.draft[i]?(g.finalPractice?practiceLabel(v.draft[i]):g.gentleCorrection?bare(v.draft[i]):d.label(v.draft[i])):'<span>·</span>'}${g.kind==='train'&&!g.conversationOrder?'<i class="lg-wheels"></i>':''}</div>`).join('')}</div><div class="lg-word-pool ${g.conversationOrder?'lg-conversation-pool':''}">${r.choices.map(id=>button('tile',g.finalPractice?practiceLabel(id):g.gentleCorrection?bare(id):d.label(id),`data-id="${id}" ${v.draft.includes(id)||v.draft.length===r.target.length?'disabled':''}`)).join('')}</div>`;
    controls=button('clear','Собрать заново','class="secondary"')+button('check',g.submitLabel||(g.kind==='train'?'Отправить поезд':'Оживить фразу'),'class="primary" '+(v.draft.length===r.target.length?'':'disabled'));
   }else if(g.kind==='echo'){
    content+=`<section class="lg-echo"><div>${g.shopSpeaking?(r.digits?`<div class="shop-spoken-number">${esc(r.digits.split('').join(' '))}</div>`:`<div class="shop-spoken-goods">${Array.from({length:r.quantity},()=>d.object(r.item)).join('')}</div>`):g.hero?`<img src="${esc(g.hero)}" alt="Собеседник">`:d.actor('mika-listening')}</div><div><h3>Твой голос</h3><p>${g.shopSpeaking?'Сначала скажи сам. Затем послушай образец и сравни. Можно записать свою речь и прослушать её.':'Говори за одного героя и отвечай за другого. Запиши и послушай свой разговор.'}</p><p class="lg-record-status" role="status">${v.playedBack?'Ты прослушал себя. Можно повторить или продолжить.':recorder.hasRecording()?'Запись готова. Теперь послушай себя.':'Нажми «Записать». Браузер попросит доступ к микрофону.'}</p><div>${button('record','● Записать','class="primary" '+(g.independentSpeech||heard?'':'disabled'))}${button('stop-record','■ Остановить','class="secondary" disabled')}${button('play-record','▶ Послушать себя','class="secondary" '+(recorder.hasRecording()?'':'disabled'))}</div><small>Автоматическую оценку произношения не ставим.</small></div></section>`;
    controls=button('teacher-practice',g.shopSpeaking?'Произнёс и сверил без записи':'Произнёс учителю без записи','class="secondary" '+(heard?'':'disabled'))+button('self-review','Я сравнил запись','class="primary" '+(v.playedBack&&(!g.shopSpeaking||heard)?'':'disabled'));
   }else if(g.kind==='recall'){
    content+=`<div class="lg-garden-row">${g.rounds.map(q=>gardenPlant(s.skillEvidence,q.expected)).join('')}</div><div class="lg-recall-image">${d.object(r.image)}</div><div class="lg-recall"><label for="lg-recall">Напиши по-китайски</label><input id="lg-recall" lang="zh" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="100" placeholder="Твой ответ"><small>Иероглифы или пиньинь с тонами. Курсор — после нужной гласной.</small><div class="lg-tone-tools">${[1,2,3,4].map(n=>button('tone',['ˉ','ˊ','ˇ','ˋ'][n-1],`data-tone="${n}" aria-label="${n} тон над гласной"`)).join('')}</div>${text?`<div class="lg-hint">${label(r.expected)}<small>Эта попытка будет отмечена как ответ с опорой.</small></div>`:''}</div>`;
    controls=(!g.hideAnswerUntilAttempt||v.failures?.[v.round]?button('hint','Нужна подсказка','class="secondary"'):'')+button('recall','Вырастить растение','class="primary"');
   }else if(g.kind==='dialogue')content+=`${g.hero?`<img class="lg-conversation-hero" src="${esc(g.hero)}" alt="Собеседник">`:''}<div class="lg-dialogue-choices">${r.choices.map(id=>g.numericChoices?button('answer','<strong class="lg-numeric-answer">'+esc(id.slice(1))+'</strong>',`data-answer="${id}" ${heard?'':'disabled'}`):`<div class="lg-reply-choice">${button('answer',d.label(id),`data-answer="${id}" ${heard?'':'disabled'}`)}${button('dialogue-line','▶ Слушать',`data-id="${id}" class="lg-reply-listen" aria-label="Прослушать вариант ответа"`)}</div>`).join('')}</div>`;
   controls=`<span class="lg-counter">${v.round+1} / ${g.rounds.length}</span>`+controls;
  }
  // A filled answer is submitted once, after the last tile has settled.
  if((g.flowingAssembly||g.flowingShop)&&!f&&!paused){
   const ready=()=>g.flowingAssembly?state()?.draft?.length===r.target.length:!!state()?.work?.dish&&state()?.work?.draft?.length===r.targetPieces.length;
   if(ready()){
    const at=t.id,round=v.round,token=d.game().devReview?.token;
    const submit=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused||!ready())return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(submit,200);return;}click(g.flowingShop?'lg-work-shop-serve':'lg-check',{dataset:{}});};
    nextTimer=setTimeout(submit,550);
   }
  }
  if(g.flowingPost&&!f&&!paused&&listeningRuns.has(t.id)){
   const id=r.cargo.find(id=>!v.work?.matches?.[id]);
   if(id&&!v.work?.heard?.includes(id)){
    const at=t.id,round=v.round,token=d.game().devReview?.token;
    const playNext=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(playNext,200);return;}const b=d.stage.querySelector('[data-do="lg-work-audio"][data-id="'+id+'"]');if(b)click('lg-work-audio',b);};
    nextTimer=setTimeout(playNext,350);
   }
  }
  if(g.continuous&&!f&&!paused&&r?.audio&&!v.heard.includes(v.round)&&listeningRuns.has(t.id)){const at=t.id,round=v.round,token=d.game().devReview?.token;const playNext=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(playNext,200);return;}const b=d.stage.querySelector('[data-do="lg-listen"]');if(b)click('lg-listen',b);};nextTimer=setTimeout(playNext,400);}
  if(g.flowingRelay&&!f&&!paused&&listeningRuns.has(t.id)&&!r.sequence.every((_,i)=>v.work?.heard?.includes('sequence:'+i))){
   const at=t.id,round=v.round,token=d.game().devReview?.token;
   const playNext=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(playNext,200);return;}const b=d.stage.querySelector('[data-do="lg-work-sequence"]');if(b)click('lg-work-sequence',b);};
   nextTimer=setTimeout(playNext,500);
  }
  if(g.birthdayDialogue&&!f&&!paused&&listeningRuns.has(t.id)){
   const turn=r.turns[v.work?.phase||0],at=t.id,phase=v.work?.phase||0,round=v.round,token=d.game().devReview?.token;
   if(turn&&!v.work?.heard?.includes(turn.prompt)){
    const nextQuestion=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||(state()?.work?.phase||0)!==phase||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(nextQuestion,200);return;}const button=d.stage.querySelector('.bd-dialogue-listen');if(button)click('lg-work-audio',button);};
    nextTimer=setTimeout(nextQuestion,600);
   }
  }
  if(g.flowingChat&&!f&&!paused&&listeningRuns.has(t.id)&&!v.work?.heard?.includes(r.message)){
   const at=t.id,round=v.round,token=d.game().devReview?.token;
   const playMessage=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(playMessage,250);return;}const b=d.stage.querySelector('[data-do="lg-work-audio"][data-id="'+r.message+'"]');if(b)click('lg-work-audio',b);};nextTimer=setTimeout(playMessage,450);
  }
  if(g.flowingClub&&!f&&!paused&&listeningRuns.has(t.id)){
   const id=r.variant==='contact'?r.cue:r.variant==='clubVisitor'?r.request:null;
   if(id&&!v.work?.heard?.includes(id)){
    const at=t.id,round=v.round,token=d.game().devReview?.token;
    const playNext=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.feedback||paused)return;if(active||!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(playNext,200);return;}const b=d.stage.querySelector('[data-do="lg-work-audio"][data-id="'+id+'"]');if(b)click('lg-work-audio',b);};
    nextTimer=setTimeout(playNext,350);
   }
  }
  if(g.continuous&&!f&&!paused&&['compare','odd'].includes(g.mode)&&listeningRuns.has(t.id)){
   const next=(r.voices||[]).findIndex((_,i)=>!v.work?.heard?.includes('voice:'+i));
   if(next>=0){const at=t.id,round=v.round;nextTimer=setTimeout(()=>{const b=d.stage.querySelector('[data-do="lg-work-audio"][data-index="'+next+'"]');if(b&&d.task().id===at&&state()?.round===round&&!state()?.feedback)click('lg-work-audio',b);},450);}
  }
  if(g.continuous&&f&&(f.correct||g.autoRetry)&&!paused&&!bridgeReady(g,v)&&!(g.courierSafe&&f.correct&&v.round===g.rounds.length-1)){const at=t.id,turn=v.turn,round=v.round,token=d.game().devReview?.token;const advance=()=>{if(d.task().id!==at||d.game().devReview?.token!==token||state()?.round!==round||state()?.turn!==turn||!state()?.feedback||paused)return;if(!d.canSend()||document.hidden||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){nextTimer=setTimeout(advance,300);return;}d.send({type:'c-game-action',step:at,action:{type:'ack'}});};nextTimer=setTimeout(advance,g.flowingFinal?(f.correct?900:3000):g.combinationSafe&&f.correct&&v.round===g.rounds.length-1?4500:g.flowingPost?(f.correct?550:1800):g.bridgeBuild?2300:g.zodiacGame==='hide'?1800:g.zodiacGame==='painter'||g.familyPainter?2600:g.familyPhoneV2||g.phoneMessages?2400:g.birthdayDialogue?3000:['compare','odd'].includes(g.mode)?4800:g.assemblyScene?3200:g.swampPath?1800:['triple','recognition'].includes(g.kind)?3000:f.correct?1200:3400);}
  if((g.flowingPost||g.flowingRoute||g.flowingClub||g.flowingRelay)&&f)controls='';
  if(g.continuous&&!g.birthdayDialogue&&!g.zodiacGame&&!g.flowingPost&&!g.flowingRoute&&!g.flowingClub&&!g.flowingRelay&&f?.correct&&!controls.includes('lg-ack')&&!bridgeReady(g,v))controls+=button('ack','Следующий раунд →','class="secondary lg-next-round"');
  if((g.flowingFinal||g.flowingPieces)&&f)controls='';
  if(g.courierSafe&&f?.correct&&v.round===g.rounds.length-1)controls=button('ack','Забрать деньги и продолжить','class="primary"');
  if(g.flowingAssembly||g.flowingShop)controls=f?'':controls.replace(/<button\b[^>]*data-do="lg-(?:check|work-shop-serve)"[^>]*>[\s\S]*?<\/button>/g,'');
  if(g.continuous)controls+=button('pause',paused?'▶ Продолжить':'Ⅱ Пауза','class="secondary lg-pause"');
  const turn=v.turn??v.round??0;const turnBadge=g.classSize?`<div class="adv-class-turn"><span>Ход ${turn%g.classSize+1}</span>${Array.from({length:g.classSize},(_,i)=>`<i class="${i===turn%g.classSize?'active':''}">${i+1}</i>`).join('')}${v.retryQueue?.length?'<small>Вернёмся к трудным словам</small>':''}</div>`:'';
  if(g.numberProjector&&!f)content+=`<div class="lg-ticket-number"><small>Билет зрителя</small><strong>${r.number}</strong></div>`;
  if(s.spacedPractice?.kind==='extra')controls+=button('return-main','Вернуться к уроку','class="secondary lg-return"');
  const exampleId=g.exampleTerms?.[exampleIndex],example=g.exampleTerms?.length&&!f&&(!g.hideAnswerUntilAttempt||v.failures?.[v.round])?`<aside class="lg-example-guide ${g.languageGuide?'has-language-guide':''}">${button('example-toggle',exampleOpen?'Закрыть подсказку':'Как сказать?',`class="secondary" aria-expanded="${exampleOpen}"`)}${exampleOpen?`<div class="lg-example-bubble"><small>${esc(g.exampleSpeaker||'Герой')} · послушай пример</small>${g.languageGuide?'<p class="lg-language-rule">'+esc(g.languageGuide)+'</p>':''}${d.label(exampleId,true)}${button('example-audio','▶ Послушать',`data-id="${exampleId}" class="secondary"`)}<nav>${button('example-prev','←',`aria-label="Предыдущая фраза" ${exampleIndex===0?'disabled':''}`)}<span>${exampleIndex+1} / ${g.exampleTerms.length}</span>${button('example-next','→',`aria-label="Следующая фраза" ${exampleIndex===g.exampleTerms.length-1?'disabled':''}`)}</nav></div>`:''}</aside>`:'';
  return `<section class="lg-game kind-${g.kind} ${g.finalPractice?'lg-final-practice':''} ${g.assemblyScene?'has-contextual-assembly':''} ${paused?'is-paused':''} ${f?'has-feedback':''} ${f?.correct?'correct-feedback':''} ${g.shopPriceTags?'shop-price-tags':''} ${g.numberProjector?'number-projector':''} ${g.styledTrain?'l7-styled-train':''} ${g.flowingCatch?'flowing-catch':''}" aria-label="${esc(g.name)}"><h2 class="lg-title" style="max-width:230px;box-sizing:border-box">${esc(g.name)}</h2>${turnBadge}${content}${example}<div class="lg-controls">${controls}</div></section>`;
 }
 async function click(a,b){
  if(data()?.mazeMonsters&&a==='lg-listen'){await fluffyMaze.listen();return true;}
  if(data()?.mazeMonsters&&a.startsWith('ca-'))return fluffyMaze.click(a,b);
  if(data()?.mazeMonsters&&a==='c-ack')return d.send({type:'c-game-action',step:d.task().id,action:{type:'ack'}}).then(()=>true);
  if(!a.startsWith('lg-'))return false;
  if(a==='lg-pause'&&data()?.flowingRelay){paused=!paused;clearTimeout(nextTimer);if(paused)document.getElementById('speech-player')?.pause();d.stage.querySelector('.lg-game')?.replaceWith(document.createRange().createContextualFragment(render(d.task(),d.state())));return true;}
  if(active||!d.canSend()||paused&&(data()?.flowingRelay||data()?.flowingAssembly||data()?.flowingShop||data()?.flowingPieces||data()?.familyPhoneV2||data()?.phoneMessages||data()?.familyPainter)&&a!=='lg-pause')return true;
  const g=data(),v=state(),r=g.rounds?.[v.round],type=a.slice(3);
  const expectedTask=d.task().id,expectedReview=d.game().devReview?.token;
  if(type==='bridge-cross'&&bridgeReady(g,v)){await crossStrokeBridge(d.stage,b,()=>d.task().id===expectedTask&&d.game().devReview?.token===expectedReview&&state()?.round===v.round);return true;}
  if(type==='dialogue-play'||type==='dialogue-line'){
   const ids=type==='dialogue-play'?v.draft:[b.dataset.id];
   if(ids.some(id=>!d.terms()[id]))return true;
   const stamp=++dialoguePlay,round=v.round;
   const play=async i=>{
    if(stamp!==dialoguePlay||d.task().id!==expectedTask||state()?.round!==round||d.game().devReview?.token!==expectedReview)return;
    if(i<ids.length)await d.playRecording(d.audioUrl(ids[i]),b,()=>play(i+1));
    d.stage.querySelectorAll('[data-dialogue-line]').forEach(el=>el.classList.toggle('is-speaking',i<ids.length&&document.getElementById('speech-player')?.paused===false&&Number(el.dataset.dialogueLine)===(type==='dialogue-play'?i:(v.draft||[]).indexOf(ids[i]))));
   };
   await play(0);return true;
  }
  const send=action=>{if(d.task().id!==expectedTask||d.game().devReview?.token!==expectedReview)return;return d.send({type:'c-game-action',step:expectedTask,action});};
  if(type==='example-audio'){if(g.exampleTerms?.includes(b.dataset.id))await d.playRecording(d.audioUrl(b.dataset.id),b);return true;}
  if(type==='example-toggle'){exampleOpen=!exampleOpen;await send({type:exampleOpen?'hint':'example-close'});return true;}
  if(type==='example-prev'||type==='example-next'){exampleIndex=Math.max(0,Math.min(g.exampleTerms.length-1,exampleIndex+(type==='example-next'?1:-1)));await send({type:'hint'});return true;}
  if(type==='reveal-audio'&&v.feedback&&r.voices?.includes(b.dataset.id)){await d.playRecording(d.audioUrl(b.dataset.id),b);return true;}
  if(g.kind==='festival'&&type.startsWith('work-')){if(type==='work-audio'||type==='work-sequence'&&g.flowingRelay)listeningRuns.add(d.task().id);active=true;d.stage.dataset.learningBusy='true';try{const handled=await festivalClick(type,b,{g,v,r,send,stage:d.stage,terms:d.terms(),playRecording:d.playRecording,audioUrl:d.audioUrl,alive:()=>!(g.flowingRelay&&paused)&&d.task().id===expectedTask&&d.game().devReview?.token===expectedReview&&state()?.round===v.round});
   const same=d.task().id===expectedTask&&d.game().devReview?.token===expectedReview&&state()?.round===v.round;
   const chosen=g.speakChosenWord&&type==='work-scene-pick'&&['photo','reveal'].includes(r.variant)&&r.choices.includes(b.dataset.id)?b.dataset.id:null;
   const correct=g.speakCorrectWord&&!v.feedback&&state()?.feedback?.correct?r.expected:null;
   if(same&&(chosen||correct))await d.playRecording(d.audioUrl(chosen||correct),d.stage.querySelector('.fest-result-banner'));
   return handled;}finally{active=false;delete d.stage.dataset.learningBusy;}}
  if(type==='pause'){paused=!paused;clearTimeout(nextTimer);d.stage.querySelector('.lg-game')?.classList.toggle('is-paused',paused);b.textContent=paused?'▶ Продолжить':'Ⅱ Пауза';if(!paused){if(v.feedback&&!bridgeReady(g,v))await send({type:'ack'});else d.stage.querySelector('.lg-game')?.replaceWith(document.createRange().createContextualFragment(render(d.task(),d.state())));}return true;}
  if(type==='select-key'){await send({type,id:b.dataset.id,channel:b.dataset.channel});return true;}
  if(type==='deliver'){
   active=true;try{const box=d.stage.querySelector('.adv-parcel-box'),from=box.getBoundingClientRect(),to=b.getBoundingClientRect(),scale=d.stage.getBoundingClientRect().width/1280;
    await box.animate([{transform:'none'},{transform:`translate(${(to.x-from.x)/scale}px,${(to.y-from.y)/scale-30}px) scale(.35)`}],{duration:d.stage.classList.contains('quiet')?1:620,easing:'ease-in-out',fill:'forwards'}).finished;
    await send({type,recipient:Number(b.dataset.recipient)});
   }finally{active=false;}return true;
  }
  if(type==='cover'){
   active=true;try{const display=d.stage.querySelector('.adv-display-case');await display.animate([{filter:'blur(0)',opacity:1},{filter:'blur(12px)',opacity:.2},{filter:'blur(0)',opacity:1}],{duration:d.stage.classList.contains('quiet')?1:650}).finished;await send({type});}finally{active=false;}return true;
  }
  if(type==='triple-audio'){const id=b.dataset.id;await d.playRecording(d.audioUrl?.(id)||d.terms()[id].audio,b);return true;}
  if(type==='return-main'){await d.send({type:'c-practice-return'});return true;}
  if(type==='card-audio'){const card=b.dataset.card;await d.playRecording(d.audioUrl?.(card.slice(0,-3))||d.terms()[card.slice(0,-3)]?.audio||'/lesson'+String(g.lessonId).padStart(2,'0')+'/'+card.slice(0,-3)+'.mp3',b,async()=>{if(d.task().id===expectedTask&&state()?.open.includes(card))await send({type:'card-heard',card});});return true;}
  if(type==='listen'){listeningRuns.add(d.task().id);const step=d.task().id,round=v.round;await d.playRecording(d.audioUrl?.(r.audio)||d.terms()[r.audio]?.audio||('/lesson'+String(g.lessonId).padStart(2,'0')+'/'+r.audio+'.mp3'),b,async()=>{if(d.task().id===step&&state().round===round)await send({type:'listen'});});return true;}
  if(type==='record'){
   const at=d.task().id,round=v.round;
   try{await recorder.record(async seconds=>{if(d.task().id===at&&state().round===round){try{await send({type:'recorded',seconds});}catch{d.stage.querySelector('.lg-record-status').textContent='Фраза слишком короткая. Попробуй записать ещё раз.';}}});b.disabled=true;d.stage.querySelector('[data-do="lg-stop-record"]').disabled=false;d.stage.querySelector('.lg-record-status').textContent='Идёт запись. Говори спокойно, затем нажми «Остановить».';}
   catch{d.stage.querySelector('.lg-record-status').textContent='Микрофон недоступен. Можно произнести фразу без записи и сверить с образцом.';}return true;
  }
  if(type==='stop-record'){recorder.stop();return true;}
  if(type==='play-record'){const at=d.task().id,round=v.round;try{await recorder.play(async()=>{if(d.task().id===at&&state().round===round)await send({type:'playback'});});}catch(e){d.stage.querySelector('.lg-record-status').textContent=e.message;}return true;}
  if(type==='find-error'||type==='select-error'){await send({type,index:Number(b.dataset.index)});return true;}
  if(type==='replacement'){if(Number.isInteger(v.errorSelected))await send({type:'replace-error',index:v.errorSelected,answer:b.dataset.id});return true;}
  // Previewing another recording must not lock a destination or rerender an active drag.
  if(type==='option-audio'){const id=b.dataset.id;await d.playRecording(d.audioUrl?.(id)||d.terms()[id].audio,b);return true;}
  if(type==='basket-add'||type==='basket-remove'){
   active=true;try{if(type==='basket-add'){const target=d.stage.querySelector('.lg-shopping-cart'),object=b.closest('.lg-product').querySelector('.lg-shop-object'),fly=object.cloneNode(true),from=object.getBoundingClientRect(),to=target.getBoundingClientRect(),rect=d.stage.getBoundingClientRect(),scale=rect.width/1280;
    fly.classList.add('lg-flying-product');Object.assign(fly.style,{left:(from.x-rect.x)/scale+'px',top:(from.y-rect.y)/scale+'px'});d.stage.append(fly);
    try{await fly.animate([{transform:'none',opacity:1},{transform:`translate(${(to.x-from.x)/scale+90}px,${(to.y-from.y)/scale+30}px) scale(.45)`,opacity:1}],{duration:d.stage.classList.contains('quiet')?1:420,easing:'ease-in-out',fill:'forwards'}).finished;}finally{fly.remove();}}
    await send({type:'basket',id:b.dataset.id,delta:type==='basket-add'?1:-1});
   }finally{active=false;}return true;
  }
  if(type==='flip'){
   active=true;try{const quiet=d.stage.classList.contains('quiet');if(v.open.length===2)await Promise.all([...d.stage.querySelectorAll('.lg-card.flipped:not(.matched) .lg-card-inner')].map(el=>el.animate([{transform:'rotateY(180deg)'},{transform:'rotateY(0)'}],{duration:quiet?1:200,fill:'forwards'}).finished));await b.querySelector('.lg-card-inner').animate([{transform:'rotateY(0)'},{transform:'rotateY(180deg)'}],{duration:quiet?1:280,fill:'forwards',easing:'ease-in-out'}).finished;await send({type:'flip',card:b.dataset.card});}finally{active=false;}return true;
  }
  if(type==='grab'){
   active=true;try{const claw=d.stage.querySelector('.lg-claw'),prize=d.stage.querySelectorAll('.lg-prize')[v.position],quiet=d.stage.classList.contains('quiet');await claw.animate([{transform:'translateX(-50%)'},{transform:'translate(-50%,105px)'}],{duration:quiet?1:340,easing:'ease-in-out',fill:'forwards'}).finished;
    await Promise.all([claw.animate([{transform:'translate(-50%,105px)'},{transform:'translateX(-50%)'}],{duration:quiet?1:360,fill:'forwards'}).finished,prize.animate([{transform:'translateY(0)'},{transform:'translateY(-95px)'}],{duration:quiet?1:360,fill:'forwards'}).finished]);
    if(r.choices[v.position]!==r.expected)await prize.animate([{transform:'translateY(-95px)'},{transform:'translateY(12px) rotate(6deg)',offset:.78},{transform:'none'}],{duration:quiet?1:470,fill:'forwards',easing:'ease-in'}).finished;
    await send({type:'grab'});
   }finally{active=false;}return true;
  }
  if(type==='left'||type==='right'){
   active=true;try{const delta=type==='left'?-1:1,next=Math.max(0,Math.min(r.choices.length-1,v.position+delta));await d.stage.querySelector('.lg-claw').animate([{left:(16.67+33.33*v.position)+'%'},{left:(16.67+33.33*next)+'%'}],{duration:d.stage.classList.contains('quiet')?1:240,fill:'forwards',easing:'ease-in-out'}).finished;await send({type:'move',delta});}finally{active=false;}return true;
  }
  if(type==='check'&&g.kind==='train'&&!g.conversationOrder&&!g.assemblyScene){
   active=true;try{const ok=[r.target,...(r.accepted||[])].some(x=>JSON.stringify(x)===JSON.stringify(v.draft)),train=d.stage.querySelector('.lg-train');await train.animate(ok?[{transform:'none'},{transform:'translateX(950px)'}]:[{transform:'none'},{transform:'translateX(-9px)'},{transform:'none'}],{duration:d.stage.classList.contains('quiet')?1:ok?850:250,easing:'ease-in',fill:'forwards'}).finished;await send({type:'check'});}finally{active=false;}return true;
  }
  if(type==='answer'&&g.kind==='sort'){
   active=true;try{const el=d.stage.querySelector('.lg-cargo'),from=el.getBoundingClientRect(),to=b.getBoundingClientRect(),scale=d.stage.getBoundingClientRect().width/1280,dx=(to.x+to.width/2-from.x-from.width/2)/scale,dy=(to.y-from.y)/scale;
    await el.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(.7)`}],{duration:d.stage.classList.contains('quiet')?1:500,fill:'forwards',easing:'ease-in-out'}).finished;await send({type:'answer',answer:b.dataset.answer});}finally{active=false;}return true;
  }
  if(type==='tone'){const input=d.stage.querySelector('#lg-recall'),r=markTone(input.value,input.selectionStart,Number(b.dataset.tone));input.value=r.text;input.focus();input.setSelectionRange(r.caret,r.caret);return true;}
  if(type==='recall'){await send({type:'recall',answer:d.stage.querySelector('#lg-recall').value});return true;}
  await send({type,...(b.dataset.card?{card:b.dataset.card}:{}),...(b.dataset.id?{id:b.dataset.id}:{}),...(b.dataset.answer?{answer:b.dataset.answer}:{})});return true;
 }
 return {render,click,dispose(){clearTimeout(nextTimer);recorder.dispose();fluffyMaze.dispose();lastStep=null;}};
}
