import {platformArt} from './platform-art.js';
import {menuIcons as icon} from './system-menu.js';
import {systemObject} from './system-visuals.js';
const root=document.querySelector('#system-app'),notice=document.querySelector('#system-notice');
const reviewMode=new URLSearchParams(location.search).get('review')==='1';
const lessonNumber=Number(new URLSearchParams(location.search).get('lesson')||10);
const endpoint='/api/game-system?lesson='+lessonNumber+(reviewMode?'&review=1':'');
let motion=null,clawPosition=50,library=null,dictionaryLesson=lessonNumber,dictionaryEpoch=0,brokenAudio=null;
let continuousSound=false,lastNarration='',lastReplay='';
let packet,busy=false,paused=false,selected=null,strokeData=null,strokes=[],drawing=null,guided=false,autoTimer,noticeTimer,audio=null,frame=0,boardKey='',modal=null;
const stageNames={'sounds-and-strokes':'Звуки и кисточка','words-and-writing':'Знакомимся со словами','word-recognition':'Узнаём слова','word-games':'Возвращаем вещи','introduce-chunks':'Соединяем слова','chunk-games':'Действуем вместе','introduce-sentences':'Герои рассказывают','sentence-games':'Оживляем предложения','dialogue':'Разговариваем','new-situation':'Новая встреча'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(id,cls='')=>`<img class="${cls}" src="${id.startsWith('/')?id:'/IGRA-SCHOOL-WEB/lesson10/'+id+'.webp'}" alt="">`;
const term=id=>packet.terms[id]||{hanzi:id,pinyin:'',ru:id};
const button=(action,text,attrs='')=>`<button data-action="${action}" ${attrs}>${text}</button>`;
const label=(id,pinyin=false)=>`<div class="word" lang="zh">${esc(term(id).hanzi)}</div>${pinyin?`<div class="pinyin">${esc(term(id).pinyin)}</div><div class="translation">${esc(term(id).ru)}</div>`:''}`;
const food=['cake','rice','pizza','chocolate'];
const theme=()=>packet.lesson.theme||{hero:'/IGRA-SCHOOL-WEB/lesson10/mika.webp',heroName:'Мика',friend:'/IGRA-SCHOOL-WEB/lesson10/lumi.webp',creature:'/IGRA-SCHOOL-WEB/lesson10/arcade-creature.png.webp'};
const worldsUrl=()=>'/system/worlds'+(reviewMode?'?review=1':'');
function object(id){
 if(packet.lesson.number!==10)return `<div class="object course-object">${systemObject(packet,id,esc)}</div>`;
 if(food.includes(id))return `<div class="object">${img(id)}</div>`;
 const single={glad:'lumi-happy',eat:'lumi-eating',listen:'mika-listening',hot:'lumi-hot',love:'mika-listening',very:'lumi-happy',new:'/IGRA-SCHOOL-WEB/lesson06/basketball.webp',thanksSound:'mika',friendSound:'lumi-happy',whatSound:'lumi'};
 if(single[id])return `<div class="object">${img(single[id])}${id==='love'?'<b class="heart">♥</b>':''}${['very','new','thanksSound','friendSound','whatSound'].includes(id)?`<span class="caption">${esc(term(id).ru)}</span>`:''}</div>`;
 if(['with','together','everyone'].includes(id))return `<div class="object group ${id==='everyone'?'three':''}">${img('lumi-happy')}${img(theme().hero)}${id==='everyone'?img('/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp'):''}<span class="caption">${esc(term(id).ru)}</span></div>`;
 if(id==='today')return '<div class="object"><div class="calendar"><b>Сегодня</b><span>☀</span></div></div>';
 if(id==='music')return '<div class="object"><div class="record">♫</div></div>';
 return `<div class="object"><span class="translation">${esc(term(id).ru)}</span></div>`;
}
function message(text){notice.textContent=text;notice.style.display='block';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.style.display='none',4500);}
async function send(action){
 if(busy)return;busy=true;
 try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:packet.state.revision,requestId:crypto.randomUUID(),action:{exerciseId:packet.exercise?.id,round:packet.state.round,...action}})});const next=await r.json();if(!r.ok){if(r.status===409){packet=next;render();}throw Error(next.error||'Не удалось сохранить шаг.');}packet=next;render();}
 catch(e){message(e.message);}finally{busy=false;}
}
async function listen(id,register=true){
 if(audio){audio.pause();audio=null;}const file=term(id).audio;if(!file)return message('Запись не найдена.');
 const at=packet.exercise?.id,round=packet.state.round;
 audio=new Audio(file);audio.onended=()=>{if(register&&packet.exercise?.id===at&&packet.state.round===round)send({type:'listen',id});};audio.onerror=()=>{if(packet.exercise?.id===at&&packet.state.round===round){brokenAudio=id;render();message('Запись не открылась. Можно повторить или воспользоваться текстом.');}};try{await audio.play();}catch{message('Нажми «Слушать», чтобы включить звук.');}
}
function header(){return `<div class="topbar"><a class="brand" href="${worldsUrl()}">IGRA</a><div class="title"><small>УРОК ${packet.lesson.number} · ${esc(theme().heroName)}</small><h1>${esc(packet.lesson.title)}</h1></div><nav class="menu" aria-label="Меню">${[['dictionary','Словарь'],['games','Игры'],['results','Мои успехи'],['worlds','15 миров']].map(([id,text])=>button(id,`<svg viewBox="0 0 32 32" aria-hidden="true">${icon[id]}</svg><span>${text}</span>`)).join('')}</nav></div>`;}
function prompt(r,mode){
 if(packet.lesson.number!==10&&['dialogue','transfer'].includes(mode))return `<aside class="panel prompt dialogue-prompt">${img(mode==='transfer'?theme().friend:theme().hero)}<b>${mode==='transfer'?'Новая встреча':esc(theme().heroName)}</b><p>${esc(r.sceneText||'Ответь другу по сцене.')}</p>${r.audio?button('listen','▶ Слушать',`data-id="${r.audio}" class="primary"`):''}</aside>`;
 if(mode==='dialogue-gap')return `<aside class="panel prompt dialogue-prompt"><b>Вопрос потерялся: …</b>${sceneMini(r)}<small>Ответ героя</small>${label(r.reply)}${button('listen','▶ Послушать ответ',`data-id="${r.audio}" class="primary"`)}</aside>`;
 if(['dialogue','transfer'].includes(mode))return `<aside class="panel prompt dialogue-prompt"><div>${img(mode==='transfer'?'/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp':'mika')}<b>${mode==='transfer'?'Люси спрашивает':'Мика спрашивает'}</b>${button('listen','▶ Слушать вопрос',`data-id="${r.audio}" class="primary"`)}</div><div>${object(r.delivery||(r.term==='gladI'?'glad':'listen'))}<small>${r.delivery?'На твоей тарелке':r.term==='gladI'?'Луми рад встрече':'Ты слушаешь музыку'}</small></div></aside>`;
 return `<aside class="panel prompt">${['audio-image','moles','catapult','serve','sound-platform','platforms','claw'].includes(mode)?`<div><b>${mode==='moles'?esc(term(r.term).ru):'Слушай внимательно'}</b>${button('listen','▶ Слушать',`data-id="${r.audio||r.term}" class="primary"`)}</div>`:label(r.term)}</aside>`;
}
function choices(r,mode){return `<div class="options">${r.choices.map((id,i)=>mode==='hanzi-audio'?`<section class="option audio-choice ${packet.heard.includes(id)?'heard':''}"><div class="sound">♪</div>${button('listen','▶ Запись '+(i+1),`data-id="${id}"`)}${button('answer','Этот звук',`data-id="${id}" class="primary" ${packet.heard.includes(id)?'':'disabled'}`)}</section>`:button('answer',['audio-image','hanzi-image','rush'].includes(mode)?object(id):label(id),`data-id="${id}" class="option"`)).join('')}</div>`;}
function wordLab(r,writing=false){
 const character=writing?r.character:r.characters[packet.state.character];
 const strokeName=({'一':'Горизонтальная черта','丨':'Вертикальная черта','丶':'Точка','丿':'Откидная влево','㇚':'Вертикальная с крюком','扌':'Элемент «рука»','讠':'Элемент «речь»'})[character]||'Порядок черт';
 return `<div class="word-lab"><section class="panel">${writing?`<div class="object">${img(theme().hero)}</div>`:object(r.term)}<div style="text-align:center">${writing?`<div class="word" lang="zh">${esc(character)}</div><p class="translation">${strokeName}</p>`:label(r.term,true)}${r.audio?button('listen','▶ Слушать',`data-id="${r.audio}" class="primary"`):''}</div></section><section class="panel writing-area"><div class="char-strip">${(writing?[character]:r.characters).map((c,i)=>`<b class="${writing||i===packet.state.character?'current':''}">${esc(c)}</b>`).join('')}</div><canvas id="writing" width="320" height="320" aria-label="Поле для написания иероглифа ${esc(character)}"></canvas><div>${button('show-strokes','▶ Показ черт')}${button('erase','Стереть')}</div><p class="help">Проведи каждую черту пальцем или мышью. Показ поможет начать.</p></section></div>`;
}
function arcade(r,mode){
 const help=prompt(r,mode);
 if(mode==='sound-platform'&&packet.lesson.number===7)return help+`<div class="sound-bookmarks">${r.choices.map((id,i)=>`<section class="sound-bookmark" data-sound-bookmark="${id}">${img('/IGRA-SCHOOL-WEB/lesson07/express-bookmark.png.webp')}<div>${button('listen','▶ Голос '+(i+1),`data-id="${id}"`)}${button('answer','Эта закладка',`data-id="${id}" class="primary"`)}</div></section>`).join('')}</div>`;
 if(['sound-platform','platforms'].includes(mode))return help+`<div class="jump-options"><div class="jump-hero">${img(theme().hero)}</div>${r.choices.map((id,i)=>`<section class="island" data-landing="${id}" style="--step:${i}">${img(platformArt(lessonNumber),'island-art')}<div>${mode==='sound-platform'?button('listen','▶ Голос '+(i+1),`data-id="${id}"`):label(id)}${button('jump','Сюда',`data-id="${id}" class="primary"`)}</div></section>`).join('')}<div class="altitude">${mode==='platforms'?'↑ '+(packet.state.round+1)+' / 25':'Узнай голос'}</div></div>`;
 if(mode==='catapult')return `<div class="arcade">${help}<div class="slingshot">Y</div><div class="guest" style="position:absolute;right:10%;top:15px">${img(theme().hero)}<div class="plate"></div></div><div class="catapult-tray">${r.choices.map(id=>button('select-food',object(id),`data-id="${id}" class="${selected===id?'selected':''}"`)).join('')}</div><label style="position:absolute;left:5%;bottom:160px;background:#fffbe9;padding:12px;border-radius:15px">Направление <input id="aim" type="range" min="25" max="75" value="45" aria-label="Угол броска"></label></div>`;
 return `<div data-lesson="${packet.lesson.number}" class="arcade ${paused?'paused':''}"><div class="goal">${mode==='moles'?`<small>${esc(term(r.term).ru)}</small>${button('listen','▶ Слушать',`data-id="${r.audio}"`)}`:label(r.term)}</div>${mode==='moles'?'<div class="mole-ground" aria-hidden="true"></div>'+Array.from({length:6},(_,i)=>{const id=r.choices[i%r.choices.length];return button('mole',`<span class="mole" style="--delay:-${i*1.25}s">${img(theme().creature)}<strong lang="zh">${esc(term(id).hanzi)}</strong></span>`,`class="hole" data-id="${id}" style="--x:${[12,42,72][i%3]}%;--y:${i<3?44:70}%"`);}).join(''):r.choices.map((id,i)=>`<div class="lane" style="--y:${i*29+7}%"></div>${button('answer',img(theme().creature)+object(id),`class="runner" data-id="${id}" style="--y:${i*29+2}%;--delay:-${i*3}s"`)}`).join('')}${paused?'<div class="play-paused">Пауза</div>':''}</div>`;
}
function claw(r){return `<div class="claw-game"><div class="claw-rail"></div><div class="claw-arm" style="left:${clawPosition}%"><div class="claw-rope"></div><svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 0v28M50 28L18 48 10 72 26 84M50 28L82 48 90 72 74 84M50 28v50"/></svg></div><div class="claw-prizes">${r.choices.map((id,i)=>`<div data-prize="${id}" style="left:${12.5+i*25}%">${object(id)}</div>`).join('')}</div><label class="claw-slider">Передвинь клешню <input id="claw-position" type="range" min="3" max="97" value="${clawPosition}" aria-label="Положение клешни"></label></div>`;}
function sceneMini(r){
 if(packet.lesson.number!==10)return `<div class="scene-mini course-scene ${packet.state.feedback?.kind==='correct'?'scene-alive':''}">${object(r.reply||r.term)}${r.sceneText?`<b class="scene-caption">${esc(r.sceneText)}</b>`:''}</div>`;
 const id=r.reply||({whatListen:'iListenMusic',gladQuestion:'gladI'}[r.term])||r.term,hot=['hotChunk','todayHot'].includes(id),together=['withChunk','togetherChunk','withFriends','everyoneGlad'].includes(id),music=['iListenMusic','listenMusic','loveMusic'].includes(id),newBall=['newBallChunk','ballNew'].includes(id);
 const actor=r.actor==='cat'?'/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp':hot?'lumi-hot':music?'mika-listening':r.delivery?'lumi-eating':'lumi-happy';
 const caption={gladChunk:'Луми очень рад',withChunk:'Луми с другом',togetherChunk:'Друзья вместе',hotChunk:'Очень жарко',newBallChunk:'Новый мяч',withFriends:'Я вместе с другом',everyoneGlad:'Все очень рады',loveMusic:'Я люблю слушать музыку',gladToday:'Сегодня я очень рад',todayHot:'Сегодня жарко'}[id]||'';
 return `<div class="scene-mini ${packet.state.feedback?.kind==='correct'?'scene-alive':''}">${img(actor)}${together?img(theme().hero)+(id==='everyoneGlad'?img('/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp'):''):object(r.delivery||(music?'music':newBall?'new':hot?'today':'glad'))}${id==='loveMusic'?'<b class="heart">♥</b>':''}${caption?`<b class="scene-caption">${caption}</b>`:''}</div>`;
}
function build(r,mode){
 const repaired=packet.state.feedback?.kind==='correct',errorTokens=r.errorTokens?[...r.errorTokens]:[];if(mode==='repair'&&repaired)errorTokens[r.errorIndex]=r.target;
 return `<section class="construction panel">${sceneMini(r)}${mode==='repair'?`<p>${repaired?'Подпись снова подходит к сцене.':'В подписи одно слово не подходит к сцене.'}</p><div class="error-line">${errorTokens.map((id,i)=>button('mark-error',esc(term(id).hanzi),`data-index="${i}" class="${packet.state.selected===i?'selected-error':''}"`)).join('')}</div><div class="tiles">${r.choices.map(id=>button('answer',esc(term(id).hanzi||term(id).ru),`data-id="${id}" ${packet.state.selected===null?'disabled':''}`)).join('')}</div>`:`<div class="slots">${Array.from({length:r.slotCount??r.tokens.length-(mode==='dialogue-order'?0:1)},(_,i)=>`<div class="slot">${packet.state.draft[i]?esc(term(packet.state.draft[i]).hanzi):'·'}</div>`).join('')}</div><div class="tiles">${r.tokens.map(id=>button('tile',esc(term(id).hanzi),`data-id="${id}" ${packet.state.draft.filter(x=>x===id).length>=r.tokens.filter(x=>x===id).length?'disabled':''}`)).join('')}</div>`}</section>`;
}
function serving(r){return `<section class="table-scene"><div class="table-targets">${['lumi','mika'].map(id=>`<div class="guest"><div class="plate">${id===r.actor&&packet.state.feedback?.kind!=='correct'?button('serve','Поставить',`data-id="${selected||''}" ${selected?'':'disabled'} class="primary"`):packet.state.world.table[id]?object(packet.state.world.table[id]):''}</div><b>${id==='lumi'?'Луми':'Мика'}</b></div>`).join('')}</div><div class="tray">${r.choices.map(id=>button('select-food',object(id),`data-id="${id}" class="${selected===id?'selected':''}"`)).join('')}</div></section>`;}
function model(r,mode){return `<section class="model-scene">${sceneMini(r)}<div class="panel">${label(r.term,true)}${button('listen','▶ Слушать',`data-id="${r.audio}"`)}${mode==='dialogue-model'?`<div class="dialogue-line">${label(r.reply,true)}${button('listen','▶ Ответ друга',`data-id="${r.reply}"`)}</div>`:''}${button('answer',mode==='dialogue-model'?'Разыграть разговор':'Оживить сцену',`data-id="${r.target}" class="primary"`)}</div></section>`;}
function feedback(){
 const f=packet.state.feedback;if(!f)return '';
 const right=f.kind==='correct',r=packet.round;
 return `<div class="feedback ${right?'correct':''}" role="status"><h2>${esc(f.message||'Попробуй ещё раз')}</h2>${f.pinyin?`<div class="pinyin">${esc(f.pinyin)}</div>`:''}${f.kind==='hint'?object(r.delivery||r.term):''}${f.showAnswer?`<div>${r.sequence?r.sequence.map(id=>term(id).hanzi).join(' '):label(r.target,true)}</div>`:''}${right?`<div class="badge">${f.independent?'Получилось самостоятельно':'Получилось с помощью'}</div>${button('ack','Дальше','class="primary"')}`:button('ack',f.kind==='demo'?'Теперь попробую сам':'Попробовать ещё раз','class="primary"')}</div>`;
}
function render(){
 clearTimeout(autoTimer);if(motion){motion.cancel();motion=null;}
 if(!packet)return;
 const {exercise:e,round:r,state:s}=packet,newKey=e?.id+':'+s.round+':'+s.character;
 if(boardKey!==newKey){selected=null;strokes=[];strokeData=null;guided=false;brokenAudio=null;boardKey=newKey;}
 if(s.completed){root.innerHTML=`<div class="shell" style="background-image:url('${packet.exercise?.background||'/IGRA-SCHOOL-WEB/art/G01.png.webp'}')">${header()}<div class="board"><section class="panel complete"><h1>${s.practice?'Тренировка завершена!':'Приключение завершено!'}</h1><div class="complete-cast">${img(theme().hero)}${img(theme().friend)}</div><p>${esc(theme().payoff||'Ты помог друзьям узнать слова и поговорить с новой гостьей.')}</p><p>Самостоятельных ответов: ${packet.summary.independent}. С помощью: ${packet.summary.supported}.</p>${s.practice?button('return-to-story','Вернуться в историю','class="primary"'):button('dictionary','Наши слова','class="primary"')}${button('worlds','К 15 мирам')}</section></div></div>`;return;}
 let body='',controls='';
 if(['word-lab','writing'].includes(e.mode)){body=wordLab(r,e.mode==='writing');controls=button('write-check','Проверить написание','class="primary"');}
 else if(e.mode==='number-match')body=`<aside class="panel prompt">${r.direction==='digits-hanzi'?`<b class="number-ticket">${esc(term(r.term).ru)}</b>`:label(r.term)}</aside><div class="options">${r.choices.map(id=>button('answer',r.direction==='digits-hanzi'?label(id):`<b class="number-ticket">${esc(term(id).ru)}</b>`,`data-id="${id}" class="option"`)).join('')}</div>`;
 else if(['audio-image','hanzi-audio','hanzi-image','dialogue','dialogue-gap','transfer'].includes(e.mode))body=prompt(r,e.mode)+choices(r,e.mode);
 else if(['moles','rush','catapult','sound-platform','platforms'].includes(e.mode)){body=arcade(r,e.mode);controls=button('pause',paused?'Продолжить':'Пауза')+(e.mode==='catapult'?button('launch','Отправить герою',`class="primary" ${selected?'':'disabled'}`):'');}
 else if(['builder','repair','dialogue-order'].includes(e.mode)){body=build(r,e.mode);controls=button('clear','Собрать заново')+(e.mode==='repair'?'':button('check','Оживить сцену','class="primary"'));}
 else if(e.mode==='claw'){body=prompt(r,'claw')+claw(r);controls=button('grab','Забрать блюдо','class="primary"');}
 else if(e.mode==='serve')body=serving(r);
 else if(['model','dialogue-model'].includes(e.mode))body=model(r,e.mode);
 if(r.audio&&!['word-lab','model','dialogue-model','audio-image','moles','catapult','sound-platform','platforms','claw'].includes(e.mode))controls=button('listen','▶ Слушать',`data-id="${r.audio}" class="primary"`)+controls;
 if(!['model','dialogue-model','word-lab','writing'].includes(e.mode))controls+=button('hint','Помоги мне');
 if(brokenAudio)controls+=button('audio-fallback','Показать текст вместо звука',`data-id="${brokenAudio}"`);
 if(s.practice)controls+=button('return-to-story','Вернуться в историю');
 const progress=(s.cursor+s.round/e.rounds)/packet.totalExercises*100;
 const review=packet.review?`<div class="review-bar"><b>Просмотр преподавателя · отдельно от результатов ребёнка</b><select id="review-stage" aria-label="Перейти к заданию">${packet.stages.map(x=>`<option value="${x.id}" ${x.id===e.id?'selected':''}>${stageNames[x.stage]} · ${x.title}</option>`).join('')}</select><label>Раунд <input id="review-round" type="number" min="1" max="${e.rounds}" value="${s.round+1}"></label>${button('review-go','Открыть')}</div>`:'';
 root.innerHTML=`<div class="shell mode-${e.mode} ${paused?'paused':''}" style="background-image:url('${e.background}')">${header()}${review}<div class="taskbar">${img(theme().hero,'avatar')}<div><small>${stageNames[e.stage]} · ${esc(e.problem)}</small><p>${esc(e.instruction)}</p></div><div class="count"><strong>${s.round+1} / ${e.rounds}</strong>раунд</div></div><div class="progress" aria-label="Прогресс истории"><i style="width:${progress}%"></i></div><section class="board" aria-label="Игровая сцена">${body}</section><div class="footer">${controls}</div></div>${feedback()}${paused?`<div class="resume-shade"><div class="panel"><p>Продолжим с того же места.</p>${button('resume','Продолжить','class="primary"')}</div></div>`:''}`;
 if(['writing','word-lab'].includes(e.mode))setupWriting(e.mode==='writing'?r.character:r.characters[s.character]);
 if(s.feedback?.kind==='correct'){
  if(['audio-image','hanzi-image','hanzi-audio'].includes(e.mode)){
   const chosen=root.querySelector(`.option[data-id="${r.target}"]`)||root.querySelector(`.audio-choice [data-action="answer"][data-id="${r.target}"]`)?.closest('.audio-choice');
   if(chosen){chosen.classList.add('label-restored');const tag=document.createElement('div');tag.className='restored-label';tag.innerHTML=`<strong lang="zh">${esc(term(r.term).hanzi)}</strong><small>${esc(term(r.term).ru)}</small>`;chosen.append(tag);}
  }
  if(e.mode==='rush')root.querySelector(`.runner[data-id="${r.target}"]`)?.classList.add('returning-runner');
  if(e.mode==='catapult'){const plate=root.querySelector('.guest .plate');if(plate)plate.innerHTML=object(r.delivery);}
  if(e.mode==='moles'){
   root.querySelectorAll(`.hole[data-id="${r.target}"]`).forEach(el=>el.classList.add('returned-mole'));
   const label=document.createElement('div');label.className='returned-word';label.innerHTML=`${object(r.term)}<b>Подпись вернулась: <span lang="zh">${esc(term(r.term).hanzi)}</span></b>`;root.querySelector('.arcade').append(label);
  }
  if(e.mode==='sound-platform'&&packet.lesson.number===7)root.querySelector(`[data-sound-bookmark="${r.target}"]`)?.classList.add('bookmark-returned');
  if(['platforms','sound-platform'].includes(e.mode)){
   const hero=root.querySelector('.jump-hero'),target=root.querySelector(`[data-landing="${r.target}"]`);
   if(hero&&target){const h=hero.getBoundingClientRect(),b=target.getBoundingClientRect();hero.style.transform=`translate(${b.x+b.width/2-h.x-h.width/2}px,${b.y+55-h.y-h.height}px)`;}
  }
  if(e.mode==='claw'){
   root.querySelector(`[data-prize="${r.target}"]`)?.classList.add('collected-prize');
   const output=document.createElement('div');output.className='claw-output';output.innerHTML=object(r.delivery)+'<b>Для гостей</b>';root.querySelector('.claw-game').append(output);
  }
 }
 if(s.feedback?.kind==='correct'&&!paused&&!modal)autoTimer=setTimeout(()=>send({type:'ack'}),1600);
 if(e.mode==='moles'&&continuousSound&&!s.feedback&&!paused&&!modal&&!packet.heard.includes(r.audio)&&lastNarration!==boardKey){
  const at=boardKey;lastNarration=at;queueMicrotask(()=>{if(boardKey===at&&!paused&&!modal)listen(r.audio);});
 }
 if(s.feedback?.kind==='replay'&&r.audio&&!paused&&!modal&&lastReplay!==s.revision){lastReplay=s.revision;listen(r.audio,false);}
 if(modal)openModal(modal);
}
async function setupWriting(char){
 const at=boardKey;
 try{if(!strokeData){const data=await fetch('/api/library/stroke?character='+encodeURIComponent(char)).then(r=>{if(!r.ok)throw Error();return r.json();});if(at!==boardKey)return;strokeData=data;}if(at!==boardKey)return;const canvas=root.querySelector('#writing');if(!canvas)return;const ctx=canvas.getContext('2d');drawWriting(ctx);
 const point=e=>{const b=canvas.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))];};
 canvas.onpointerdown=e=>{if(packet.state.feedback)return;canvas.setPointerCapture(e.pointerId);drawing=[point(e)];};
 canvas.onpointermove=e=>{if(drawing){drawing.push(point(e));if(drawing.length>115)drawing=drawing.filter((_,i)=>i%2===0);drawWriting(ctx);}};
 const finish=()=>{if(drawing?.length>=2)strokes.push(drawing);drawing=null;drawWriting(ctx);};canvas.onpointerup=finish;canvas.onpointercancel=finish;
 }catch{message('Образец не загрузился. Попробуй ещё раз.');}
}
function line(ctx,points,color,width){if(!points?.length)return;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x*320,y*320):ctx.moveTo(x*320,y*320));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
function drawWriting(ctx,show=0){ctx.clearRect(0,0,320,320);ctx.strokeStyle='#d7dfb5';ctx.lineWidth=1;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(160,0);ctx.lineTo(160,320);ctx.moveTo(0,160);ctx.lineTo(320,160);ctx.stroke();ctx.setLineDash([]);if(show)strokeData.medians.slice(0,show).forEach((p,i)=>line(ctx,p,i===show-1?'#d7498a':'#a1b865',10));strokes.forEach(p=>line(ctx,p,'#345933',10));if(drawing)line(ctx,drawing,'#345933',10);}
async function showStrokes(){if(!strokeData)return;guided=true;const at=boardKey,ctx=root.querySelector('#writing')?.getContext('2d');if(!ctx)return;for(let i=1;i<=strokeData.medians.length;i++){if(at!==boardKey)return;drawWriting(ctx,i);await new Promise(resolve=>setTimeout(resolve,500));}if(at===boardKey)setTimeout(()=>{if(at===boardKey)drawWriting(ctx);},900);}
const gameNames={'number-match':'Билеты с двузначными числами',moles:'Поймай помощника',rush:'Верни пушистиков · 25 слов',platforms:'Заберись выше · 25 шагов',catapult:'Катапульта находок',claw:'Клешня с угощениями',serve:'Угости друзей',builder:'Поезд слов',repair:'Найди ошибку','dialogue-order':'Собери разговор','dialogue-gap':'Верни потерянную реплику',dialogue:'Ответь другу',transfer:'Новая встреча'};
function openModal(kind){
 audio?.pause();lastNarration='';
 modal=kind;root.querySelector('.modal-shade')?.remove();let body='';
 if(kind==='dictionary'){
  const words=library?.find(x=>x.number===dictionaryLesson)?.words||packet.lesson.newWords.map(id=>({id,...term(id)}));
  body='<h2>Словарь и написание</h2><label>Урок <select id="dictionary-lesson">'+(library||[{number:10,title:packet.lesson.title}]).map(x=>`<option value="${x.number}" ${x.number===dictionaryLesson?'selected':''}>${x.number}. ${esc(x.title)}</option>`).join('')+'</select></label><div id="dictionary-stroke"></div><div class="dictionary">'+words.map(w=>`<section class="panel"><div class="word" lang="zh">${esc(w.hanzi)}</div><div class="pinyin">${esc(w.pinyin)}</div><div class="translation">${esc(w.ru)}</div>${button('library-sound','▶ Слушать',`data-url="${esc(w.audio)}"`)}<div class="stroke-buttons">${[...new Set([...w.hanzi].filter(c=>/[\u3400-\u9fff]/.test(c)))].map(c=>button('dictionary-stroke',esc(c),`data-character="${c}" title="Показать написание ${c}"`)).join('')}</div></section>`).join('')+'</div>';
  if(!library)fetch('/api/game-system/library').then(r=>r.json()).then(data=>{library=data;if(modal==='dictionary')openModal('dictionary');}).catch(()=>message('Не удалось загрузить словарь. Попробуй открыть его снова.'));
 }
 if(kind==='results')body=`<h2>Мои успехи</h2><p>Самостоятельных ответов: <b>${packet.summary.independent}</b></p><p>Ответов с опорой или после показа: <b>${packet.summary.supported}</b></p><p>Слова, к которым ещё вернёмся: ${packet.summary.reviewWords.map(id=>esc(term(id).hanzi)).join('、')||'пока нет'}.</p><p>Подписи готовы: ${packet.state.world.labels.length} / ${packet.lesson.newWords.length}.</p>`;
 if(kind==='games')body='<h2>Выбери игру</h2><p>После тренировки вернёшься на своё место в истории.</p><div class="route-list">'+packet.stages.filter(x=>gameNames[x.mode]).map(x=>button('practice',gameNames[x.mode],`data-id="${x.id}" ${packet.state.practice?'disabled':''}`)).join('')+'</div>';
 const shade=document.createElement('div');shade.className='modal-shade';shade.innerHTML=`<section class="modal" role="dialog" aria-modal="true"><div>${button('close-modal','Закрыть','class="modal-close"')}</div>${body}</section>`;root.append(shade);root.querySelector('.shell')?.classList.add('paused');clearTimeout(autoTimer);
}
async function dictionaryStroke(char){
 const epoch=++dictionaryEpoch,box=root.querySelector('#dictionary-stroke');if(!box)return;
 box.innerHTML=`<section class="writing-area panel"><b>Порядок черт: ${esc(char)}</b><canvas id="dictionary-canvas" width="320" height="320"></canvas>${button('dictionary-stroke','▶ Ещё раз',`data-character="${esc(char)}"`)}</section>`;box.scrollIntoView({block:'nearest',behavior:'smooth'});
 try{const r=await fetch('/api/library/stroke?character='+encodeURIComponent(char));if(!r.ok)throw Error();const data=await r.json(),ctx=box.querySelector('canvas')?.getContext('2d');if(!ctx)return;
  for(let stroke=0;stroke<data.medians.length;stroke++)for(let point=1;point<=data.medians[stroke].length;point++){
   if(epoch!==dictionaryEpoch||modal!=='dictionary')return;ctx.clearRect(0,0,320,320);data.medians.slice(0,stroke).forEach(p=>line(ctx,p,'#345933',11));line(ctx,data.medians[stroke].slice(0,point),'#d7498a',11);await new Promise(r=>setTimeout(r,45));
  }
 }catch{box.innerHTML='<p>Образец пока недоступен. Открой другой знак.</p>';}
}
async function animate(el,keyframes,duration){
 const animation=el.animate(keyframes,{duration,easing:'ease-in-out',fill:'forwards'});motion=animation;
 try{await animation.finished;return motion===animation;}catch{return false;}finally{if(motion===animation)motion=null;}
}
async function launch(){
 if(!selected||busy||motion||paused)return;const at=boardKey,area=root.querySelector('.arcade'),b=area.getBoundingClientRect(),angle=Number(root.querySelector('#aim').value)*Math.PI/180,range=Math.sin(2*angle)*.82,chosen=selected;
 const el=document.createElement('div');el.className='object';el.style.cssText=`position:fixed;z-index:40;width:100px;height:100px;pointer-events:none;left:${b.left+b.width*.07}px;top:${b.bottom-120}px`;el.innerHTML=object(chosen);document.body.append(el);
 const keys=Array.from({length:21},(_,i)=>{const t=i/20;return {transform:`translate(${b.width*range*t}px,${-b.height*1.6*t*(1-t)-140*t}px)`};});
 const finished=await animate(el,keys,1100);el.remove();if(!finished||boardKey!==at)return;
 if(Math.abs(range-.73)>.14){message('Не долетело до стола. Измени направление и попробуй ещё.');await send({type:'motor'});}else await send({type:'answer',answer:chosen});
}
async function grab(){
 if(motion||busy||paused)return;const at=boardKey,arm=root.querySelector('.claw-arm'),r=packet.round;
 const index=Math.round((clawPosition-12.5)/25),distance=Math.abs(clawPosition-(12.5+index*25)),id=r.choices[index];
 if(!await animate(arm,[{transform:'translateX(-50%) translateY(0)'},{transform:'translateX(-50%) translateY(175px)'}],650)||boardKey!==at)return;
 if(id&&distance<=9){const prize=root.querySelector(`[data-prize="${id}"]`);prize.classList.add('gripped');if(!await animate(prize,[{transform:'translateX(-50%) translateY(0)'},{transform:'translateX(-50%) translateY(-190px)'}],650)||boardKey!==at)return;await send({type:'answer',answer:id});}
 else{message('Клешня прошла между блюдами. Подведи её точнее.');await send({type:'motor'});}
}
async function jump(id){
 if(motion||busy||paused)return;const at=boardKey,hero=root.querySelector('.jump-hero'),target=root.querySelector(`[data-landing="${id}"]`),b=hero.getBoundingClientRect(),t=target.getBoundingClientRect();
 const dx=t.x+t.width/2-b.x-b.width/2,dy=t.y+15-b.y-b.height;
 if(await animate(hero,[{transform:'translate(0,0)'},{transform:`translate(${dx/2}px,${dy-100}px)`},{transform:`translate(${dx}px,${dy}px)`}],750)&&at===boardKey)await send({type:'answer',answer:id});
}
root.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,id=b.dataset.id;
 if(a==='dictionary'||a==='games'||a==='results')return openModal(a);
 if(a==='close-modal'){modal=null;dictionaryEpoch++;render();return;}
 if(a==='resume'){paused=false;lastNarration='';render();return;}
 if(a==='review-go'){paused=false;modal=null;return send({type:'review-seek',id:root.querySelector('#review-stage').value,round:Number(root.querySelector('#review-round').value)-1});}
 if(a==='practice'){modal=null;paused=false;return send({type:'practice',id});}
 if(a==='return-to-story'){paused=false;return send({type:'return-to-story'});}
 if(a==='dictionary-stroke')return dictionaryStroke(b.dataset.character);
 if(a==='library-sound'){audio?.pause();audio=new Audio(b.dataset.url);return audio.play().catch(()=>message('Нажми ещё раз, чтобы послушать.'));}
 if(a==='worlds'){location.href=worldsUrl();return;}
 if(a==='dictionary-sound')return listen(id,false);
 if(busy||packet.state.completed||motion)return;
 if(a==='listen'){if(packet.exercise?.mode==='moles'){continuousSound=true;lastNarration=boardKey;}return listen(id);}
 if(a==='audio-fallback'){brokenAudio=null;return send({type:'audio-fallback',id});}
 if(a==='pause'){paused=!paused;render();return;}
 if(a==='select-food'){selected=id;render();return;}
 if(a==='show-strokes')return showStrokes();
 if(a==='erase'){strokes=[];drawing=null;drawWriting(root.querySelector('#writing').getContext('2d'));return;}
 if(a==='write-check')return send({type:'answer',strokes,guided});
 if(a==='launch')return launch();
 if(a==='grab')return grab();
 if(a==='mole'){if(paused)return;if(Number(getComputedStyle(b.querySelector('.mole')).opacity)<.5)return send({type:'motor'});return send({type:'answer',answer:id});}
 if(a==='jump')return jump(id);
 if(a==='answer'||a==='serve'){if(paused)return;return send({type:'answer',answer:id});}
 if(a==='tile')return send({type:'tile',id});
 if(a==='mark-error')return send({type:'mark-error',index:Number(b.dataset.index)});
 if(a==='check')return send({type:'answer'});
 if(['ack','hint','clear'].includes(a)){if(a==='ack'&&packet.state.feedback?.kind!=='correct'){strokes=[];drawing=null;}return send({type:a});}
});
root.addEventListener('input',e=>{if(e.target.id==='claw-position'&&!motion){clawPosition=Number(e.target.value);root.querySelector('.claw-arm').style.left=clawPosition+'%';}});
root.addEventListener('change',e=>{if(e.target.id==='dictionary-lesson'){dictionaryEpoch++;dictionaryLesson=Number(e.target.value);openModal('dictionary');}if(e.target.id==='review-stage'){root.querySelector('#review-round').value=1;root.querySelector('#review-round').max=packet.stages.find(x=>x.id===e.target.value).rounds;}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&packet&&!packet.state.completed){paused=true;audio?.pause();render();}});
addEventListener('pagehide',()=>{clearTimeout(autoTimer);cancelAnimationFrame(frame);audio?.pause();});
fetch(endpoint).then(async r=>{if(!r.ok)throw Error('Не удалось открыть урок.');packet=await r.json();document.title='IGRA · '+packet.lesson.title;render();const panel=new URLSearchParams(location.search).get('panel');if(['dictionary','games','results'].includes(panel))openModal(panel);}).catch(e=>{root.innerHTML='<p class="loading">'+esc(e.message)+' Обнови страницу.</p>';});

