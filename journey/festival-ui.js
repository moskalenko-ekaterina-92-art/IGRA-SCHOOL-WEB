import {lessonMessages,storyTimeline} from './lesson-messages-dec10.js';
import {koalaPainter,koalaPhone} from './family-dec10.js';
import {sendClubPhoto} from './club-motion.js';
import {harborCast,harborConversation} from './late-dec6-ui.js';
import {cipherView} from './cipher-view.js';
import {animateRevisionMove} from './revision-game-ui.js';
import {birthdayGame} from './birthday-ui.js';
import {birthdayDialogue} from './birthday-dialogue-ui.js';
import {basketArt,animateFestivalAction} from './festival-action-motion.js';
import {flyIntoMirror,turnSyllableWheel} from './learning-motion.js';
import {renderLostProperty} from './lost-property-ui.js';
import {renderSceneQuest} from './scene-quest-ui.js';
import {animateShopAction} from './shop-scenes-ui.js';
import {sceneArt} from './scene-quest-art.js';
import {characterSupport} from './character-support.js';
import {renderQuest} from './quest-ui.js';
import {animateQuest} from './quest-motion.js';
import {audioObject,audioThemes,listeningSymbol} from './audio-visuals.js';
import {heroArt} from './mission-scenes.js';
import {strokeShape} from './stroke-curriculum.js';
import {renderStrokePlay} from './stroke-play-ui.js';
import {deliverEnvelope} from './postal-flight.js';
import {combinationSafe} from './combination-safe.js';
import {pandaStones,hopPanda} from './panda-stones.js';
import {frogPond,hopFrog} from './frog-journey.js';
import {festivalDetail} from './festival-detail-ui.js';
const picture=(src,alt='')=>`<img src="${src}" alt="${alt}" draggable="false">`;
const tones=['M12 40L148 40','M12 85L148 15','M12 36Q55 102 80 90Q110 80 148 18','M12 15L148 95'];
const glyph=(r,indices,extra='',hidden=[],highlight=-1)=>`<svg class="fest-glyph ${r.character&&!hidden.length?'tap-chinese':''}" viewBox="0 0 1024 1024" ${r.character&&!hidden.length?`data-pronunciation="${r.character}" data-pronunciation-text="${r.character}" title="Нажми, чтобы послушать"`: ""} ${extra}><g transform="translate(0,900) scale(1,-1)">${r.glyph.strokes.map((p,i)=>hidden.includes(i)?'':`<path d="${p}" data-index="${i}" ${extra.includes('data-direct-strokes')?'data-do="lg-work-stroke" role="button" tabindex="0" aria-label="Черта '+(i+1)+'"':''} class="${indices?.includes(i)?'lit':''}${i===highlight?' found-stroke':''}"/>`).join('')}</g></svg>`;
export function renderFestival(g,v,r,d){
 const {button,bare,object,esc,terms}=d,w=v.work||{heard:[],draft:[],matches:{},cleaned:[],placed:{},config:{},node:0,lane:1,phase:0},code=+g.catalogId.slice(1);let content='',controls='';
 const b=(type,label,attrs='')=>button('work-'+type,label,attrs+(r.audio&&!v.heard.includes(v.round)&&!attrs.includes('disabled')?' disabled':'')),word=id=>bare(id)+(g.pinyinSupport&&terms[id]?.pinyin&&terms[id]?.pinyin!==terms[id]?.hanzi?`<small class="revision-pinyin">${esc(terms[id].pinyin)}</small>`:''),tile=(id,action='choose',extra='')=>b(action,word(id),`data-id="${id}" ${extra}`),audio=(id,index,label)=>b('audio','▶ '+(label||'Запись '+(index+1)),`data-id="${id}" data-index="${index}" class="fest-audio"`);
 const art=object(idOr(r.term,r.expected)),prop=picture(g.asset,'Игровая мастерская'),host=heroArt(g.hero,v.feedback?.correct?'success':v.feedback?'problem':'working');
 const opts=(ids,mode='picture',action='choose')=>ids.map(id=>b(action,mode==='word'?word(id):`<span class="fest-option-art">${object(id)}</span>`,`data-id="${id}"`)).join('');
 const detail=festivalDetail(g,v,r,{b,word,object,esc,audio,w});
 if(g.phoneMessages){content=lessonMessages(g,v,r,{b,esc,terms,w,audio});
 }else if(g.variedStories){content=storyTimeline(g,v,r,{b,esc,w});controls=b('undo','← Убрать последний');
 }else if(g.familyPainter){content=koalaPainter(g,v,r,{b,esc,terms});
 }else if(g.familyPhoneV2){content=koalaPhone(g,v,r,{b,word,audio,w,esc,terms});
 }else if(g.birthdayDialogue){content=birthdayDialogue(g,v,r,{b,esc,terms});
 }else if(g.zodiacGame){content=birthdayGame(g,v,r,{b,word,esc,terms});
 }else if(g.mode==='scene-quest'){const panel=renderSceneQuest(g,v,r,{b,esc,audio,w,terms});content=panel.content;controls=panel.controls;
 }else if(g.mode==='quest'){
  const panel=renderQuest(g,v,r,{b,esc,audio,w,terms});content=panel.content;controls=panel.controls;
 }else if(g.mode==='lost-property'){
  const panel=renderLostProperty(g,v,r,{b,word,esc,audio,w,terms});content=panel.content;controls=panel.controls;
 }else if(g.mode==='stroke-play'){
  const panel=renderStrokePlay(g,v,r,{b,esc,terms,w});content=panel.content;controls=panel.controls;
 }else if(g.mode==='stroke-names'){
  const show=id=>r.direction==='name-shape'?strokeShape(terms[id],'aria-hidden="true"'):`<b>${esc(terms[id].ru)}</b>`;
  content=`<div class="stroke-bridge-world"><div class="stroke-river"></div><div class="stroke-bridge-pieces">${Array.from({length:Math.min(v.round+(v.feedback?.correct?1:0),10)},()=>'<i></i>').join('')}</div><img src="${g.hero}" alt="Друг строит мост" class="stroke-bridge-hero"></div>${r.direction==='shape-name'?`<div class="stroke-name-cue">${strokeShape(terms[r.term])}</div>`:''}<div class="stroke-name-options">${r.choices.map((id,i)=>b('choose',show(id),`data-id="${id}" aria-label="Вариант ${i+1}"`)).join('')}</div>`;
 }else if(g.pandaJourney){content=pandaStones(g,v,r,{esc,terms,button});}else if(detail){content=detail.content;controls=detail.controls;}else if(g.mode==='compare'||g.mode==='odd'){
  content=`<div class="fest-radio-pair ${v.feedback?'sounds-revealed':''}">${r.voices.map((id,i)=>`<div class="fest-radio-unit">${picture('/IGRA-SCHOOL-WEB/mechanics-art/musical-safe.png.webp')}<div class="fest-radio-face"><strong ${v.feedback?'lang="zh" data-revealed-sound="'+id+'"':''}>${v.feedback?esc(terms[id].hanzi||terms[id].pinyin):i+1}</strong>${v.feedback?button('reveal-audio','▶ '+esc(terms[id].hanzi||terms[id].pinyin),`data-id="${id}" class="fest-reveal-audio"`):audio(id,i)}<span>${v.feedback?'Так звучала запись '+(i+1):w.heard?.includes('voice:'+i)?'✓ Прослушано':'Послушай запись'}</span></div></div>`).join('')}</div>`;
  controls=(g.mode==='compare'?[['same','Одинаковые'],['different','Разные']]:r.answers.map(x=>[x,'Отличается запись '+(+x+1)])).map(([value,title])=>b('choose',title,`data-value="${value}" class="primary" ${r.voices.every((_,i)=>w.heard?.includes('voice:'+i))?'':'disabled'}`)).join('');
 }else if(g.mode==='tone'){
  content=`<div class="fest-tone-rides">${tones.map((path,i)=>b('tone',`<svg viewBox="0 0 160 120"><path class="fest-track" d="${path}"/><g class="fest-car"><image href="/IGRA-SCHOOL-WEB/mechanics-art/tone-cart.png.webp" x="-29" y="-48" width="58" height="58"/><animateMotion dur="3s" repeatCount="indefinite" path="${path}"/></g></svg><b>${i+1} тон</b>`,`data-tone="${i+1}"`)).join('')}</div>`;
 }else if(g.mode==='accent'){
  content=`<div class="fest-letter-work">${r.letters.map((c,i)=>b('slot',esc(c),`data-index="${i}" class="${w.slot===i?'selected':''}"`)).join('')}</div><p class="fest-help">Сначала выбери гласную, затем поставь знак тона.</p>`;
  controls=['ˉ','ˊ','ˇ','ˋ'].map((t,i)=>b('tone',t,`data-tone="${i+1}" class="fest-tone-key" ${w.slot!==undefined?'':'disabled'}`)).join('');
 }else if(g.mode==='sequence'){
  content=g.combinationSafe?combinationSafe(g,v,r,{b,word,w}):`<div class="fest-safe ${v.feedback?.correct?'safe-opened':''}">${prop}${v.feedback?.correct?'<div class="safe-treasure">✉ ✦ ✉<b>Письма свободны!</b></div>':''}<div class="fest-safe-screen">${b('sequence','▶ Послушать секрет','class="primary"')}<div class="fest-sequence-slots">${r.sequence.map((_,i)=>`<span>${w.draft?.[i]?word(w.draft[i]):'•'}</span>`).join('')}</div></div></div><div class="fest-piano">${r.choices.map(id=>tile(id,'key',r.sequence.every(x=>w.heard?.includes(x))?'':'disabled')).join('')}</div>`;
  controls=b('undo','← Убрать последний')+(g.autoCheck?'':b('check',v.round===g.rounds.length-1?'Открыть сейф':'Проверить часть кода','class="primary" '+(w.draft?.length===r.sequence.length?'':'disabled')));
 }else if(g.mode==='tuner'){
  content=`<div class="syllable-wheel"><img class="wheel-frame" src="/IGRA-SCHOOL-WEB/mechanics-art/syllable-wheel-v2.png.webp" alt="Волшебное колесо с указателем"><div class="wheel-disc" style="--wheel-angle:${-((w.lane??1)+(g.noWheelHint&&!w.wheelTouched ? .5 : 0))*360/r.choices.length}deg">${r.choices.map((id,i)=>`<button data-do="lg-work-wheel-select" data-index="${i}" class="wheel-spoke ${!g.noWheelHint&&i===(w.lane??1)?'wheel-selected':''}" style="--spoke:${i*360/r.choices.length}deg" aria-label="Подвести ${esc(terms[id]?.pinyin||terms[id]?.hanzi)} к указателю" aria-pressed="${!!w.wheelTouched&&i===(w.lane??1)}"><span>${word(id)}</span></button>`).join('')}</div></div><div class="wheel-selection" role="status"><small>У указателя</small>${!g.noWheelHint||w.wheelTouched?word(r.choices[w.lane??1]):'<b class="wheel-question">?</b>'}<span>Выбери этот слог или поверни колесо</span></div>`;
  controls=b('turn','↶','data-delta="-1" aria-label="Предыдущий слог"')+b('check','Отправить этот слог','class="primary" '+(g.noWheelHint&&!w.wheelTouched?'disabled':''))+b('turn','↷','data-delta="1" aria-label="Следующий слог"');
 }else if(g.sportGap){
  const chosen=w.draft?.[0],piece=r.pieces.find(p=>p.id===chosen);
  content=`<div class="sport-gap-photo">${sceneArt(r.sport,esc)}</div><div class="sport-gap-board"><small>ВОССТАНОВИ НАЗВАНИЕ СПОРТА</small><div class="sport-gap-word" lang="zh">${r.sentence.map((ch,i)=>i===r.blank?`<span class="sport-gap-slot">${piece?esc(piece.text):'?'}</span>`:`<span>${esc(ch)}</span>`).join('')}</div><div class="sport-gap-pronunciation">${esc(r.pinyin)}</div><p>${esc(r.translation)}</p><div class="sport-gap-options">${r.pieces.map(p=>b('piece',`<strong lang="zh">${esc(p.text)}</strong><small>${esc(p.pinyin)}</small>`,`data-id="${p.id}" ${v.feedback?'disabled':''}`)).join('')}</div></div>`;
 }else if(g.familyPhone){
  const chosen=w.draft||[],pool=r.pieces;
  content=`<div class="family-phone"><div class="family-phone-top"><span>●</span><img src="/IGRA-SCHOOL-WEB/lesson14/hero.png.webp" alt="Кики"><strong>Семейный чат</strong><span>● ● ●</span></div><div class="family-phone-screen"><div class="family-phone-incoming"><small>Сообщение от родных</small>${word(r.message)}${audio(r.message,0,'Послушать')}</div><div class="family-phone-reply ${v.feedback?.correct?'sent':''}"><small>${v.feedback?.correct?'Доставлено':'Твоё сообщение'}</small><div lang="zh">${chosen.map(id=>esc(pool.find(p=>p.id===id).text)).join('')}<i class="typing-caret"></i></div></div></div><div class="family-phone-keyboard">${pool.map(p=>b('piece',esc(p.text),`data-id="${p.id}" ${chosen.includes(p.id)||v.feedback?'disabled':''}`)).join('')}</div><div class="family-phone-actions">${b('undo','Стереть')}${b('check','Отправить','class="primary" '+(chosen.length===r.targetPieces.length?'':'disabled'))}</div></div>`;
 }else if(['assemble','gap','remove','timeline'].includes(g.mode)){
  const cv=g.randomCipher&&r.cipher?cipherView(r,(v.cipherSeed||g.id)+':'+v.round):null;
  const chosen=w.draft||[],pool=cv?cv.pieces:r.pieces,show=p=>esc(p.text)+(g.randomCipher&&p.pinyin?`<small class="cipher-pin">${esc(p.pinyin)}</small>`:''),context=r.context?`<div class="fest-context">${esc(r.context)}</div>`:'';
  content=context+(r.message?`<div class="fest-incoming-message">${word(r.message)}</div>`:'')+(r.cipher?`<div class="fest-cipher-legend">${(cv?cv.legend:r.cipher).map(x=>`<span>${x.symbol} = ${show(pool.find(p=>p.id===x.id))}</span>`).join('')}</div>`:'')+(g.letterBank?'':`<div class="fest-build-prop">${prop}</div>`);
  if(g.mode==='remove')content+=`<div class="fest-passengers">${pool.filter(p=>!v.feedback?.correct||p.id!==r.extra).map(p=>b('piece',`<span>${show(p)}</span><i></i>`,`data-id="${p.id}"`)).join('')}</div>`;
  else{
   content+=g.mode==='gap'?`<div class="fest-gap-line">${r.sentence.map((s,i)=>i===r.blank?`<span class="fest-slot">${chosen.length?show(pool.find(p=>p.id===chosen[0])):'?'}</span>`:`<span>${esc(s)}</span>`).join('')}</div>`:`<div class="fest-build-slots">${r.targetPieces.map((_,i)=>`${g.letterBank?`<button data-do="lg-work-edit-slot" data-index="${i}" class="fest-slot ${w.editSlot===i?'selected':''}" ${g.letterBank&&chosen[i]&&!v.feedback?'':'disabled'} aria-label="Изменить часть ${i+1}">${chosen[i]?show(pool.find(p=>p.id===chosen[i])):r.cipher?(cv?cv.encoded[i]:r.cipher[i].symbol):'·'}</button>`:`<span class="fest-slot">${chosen[i]?show(pool.find(p=>p.id===chosen[i])):r.cipher?(cv?cv.encoded[i]:r.cipher[i].symbol):'·'}</span>`}`).join('')}</div>`;
   content+=`<div class="fest-piece-pool ${g.letterBank?'letter-bank':''}" style="--bank-columns:${Math.ceil(pool.length/Math.ceil(pool.length/8))};--bank-rows:${Math.ceil(pool.length/8)}">${pool.map(p=>b('piece',show(p),`data-id="${p.id}" ${!g.letterBank&&chosen.includes(p.id)?'disabled':''}`)).join('')}</div>`;
   controls=b('undo','← Убрать последний')+(g.autoCheck?'':b('check',code===72?'Проверить мост':code===91?'Отправить сообщение':code===85?'Проверить возраст':code===54?'Показать роботу':'Проверить','class="primary" '+(chosen.length===r.targetPieces.length?'':'disabled')));
  }
 }else if(g.mode==='strokes'){
  const lit=v.feedback?.correct?r.glyph.strokes.map((_,i)=>i):w.draft||[],special=!v.feedback?.correct&&(g.operation==='missing'||g.operation==='error'),indices=special?r.glyph.strokes.map((_,i)=>i).filter(i=>i!==r.stroke):lit;
  if(g.operation==='hunt'){
   const all=r.glyph.strokes.map((_,i)=>i),selected=v.feedback?.correct?v.feedback.answer:v.feedback?.reveal?r.stroke:-1;
   content=`<div class="stroke-hunt-world"><div class="stroke-hunt-name"><small>Найди черту</small><strong>${esc(terms[r.strokeName]?.ru||'')}</strong><p>Нажми на неё в целом иероглифе.</p></div><div class="fest-glyph-main stroke-hunt-character">${glyph(r,all,v.feedback?'':'data-direct-strokes',[],selected)}</div></div>`;
  }else{
   const interactive=g.operation==='order'||g.operation==='error';
   content=`<div class="fest-glyph-desk"><div class="fest-glyph-main ${special?'fest-glyph-complete':''}">${glyph(r,g.operation==='error'?r.glyph.strokes.map((_,i)=>i):indices,interactive?'data-direct-strokes':'',special?[r.stroke]:[],v.feedback?.correct&&g.operation==='missing'?v.feedback.answer:-1)}${special&&g.operation==='error'?`<svg class="fest-wrong-stroke" viewBox="0 0 1024 1024"><g transform="translate(65,900) scale(1,-1)"><path d="${r.glyph.strokes[r.stroke]}"/></g></svg>`:''}${v.feedback?`<b>${esc(r.character)}</b>`:''}</div><div class="fest-stroke-parts"><p>${g.operation==='missing'?'Какая черта пропала?':g.operation==='error'?'Какая черта сдвинута?':'Нажимай черты по порядку'}</p>${(r.strokeOrder||r.glyph.strokes.map((_,i)=>i)).map((i,j)=>b('stroke',`<svg viewBox="0 0 1024 1024"><g transform="translate(0,900) scale(1,-1)"><path d="${r.glyph.strokes[i]}"/></g></svg>`,`data-index="${i}" ${lit.includes(i)?'disabled':''} aria-label="Вариант ${j+1}"`)).join('')}</div></div>`;
  }
 }else if(g.mode==='reveal'){
  content=`<div class="fest-dig-site ${code===44?'underwater':''}">${code===44?prop:''}<div class="fest-buried-word">${word(r.term)}</div><div class="fest-dust-grid">${Array.from({length:6},(_,i)=>b('brush','✦',`data-index="${i}" class="fest-dust ${w.cleaned?.includes(i)?'cleared':''}" ${w.cleaned?.includes(i)?'disabled':''} aria-label="Очистить участок ${i+1}"`)).join('')}</div></div><div class="fest-dig-choices">${opts(r.choices,'picture','choose')}</div>`;
 }else if(g.mode==='mirror'){
  content=`<div class="fest-mirrors">${r.answers.map(value=>b('choose',`${picture('/IGRA-SCHOOL-WEB/adventure-mirror.webp')}<span class="${value}">${bare(r.term)}</span>`,`data-value="${value}"`)).join('')}</div>`;
 }else if(g.deliverySorting){
  const matches=w.matches||{},current=r.cargo.find(id=>!matches[id]);
  content=`<div class="sound-post ${g.flowingPost?'flowing-post':''}"><div class="sound-parcel ${v.feedback?.correct?'delivered':''}"><img class="sound-parcel-art" src="/IGRA-SCHOOL-WEB/lesson03/gift-0.webp" alt="Письмо с золотой каймой и печатью">${current?audio(current,r.cargo.indexOf(current),'Послушать письмо'):'<strong>Письмо доставлено!</strong>'}<small>${g.flowingPost?`${v.round+1} / ${g.rounds.length}`:`${Object.keys(matches).length} / ${r.cargo.length}`}</small></div><div class="sound-mailboxes">${r.stations.map(id=>b('place',`<img class="sound-mailbox-art" src="/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp" alt=""><i class="mailbox-flight-slot" aria-hidden="true"></i><strong>${word(id)}</strong><span>${Object.values(matches).includes(id)?'✓ Доставлено':'Отправить сюда'}</span>`,`data-id="${id}" ${!current||!w.heard.includes(current)?'disabled':''}`)).join('')}</div></div>`;
 }else if(['match','sort'].includes(g.mode)){
  const matches=w.matches||{};content=`<div class="fest-sorting ${g.gardenPairs?'garden-pairs':''} ${g.mode==='sort'?'conveyor':''} ${code===53?'web':code===50?'portals':''} ${code===60?'room':''}"><div class="fest-cargo">${r.cargo.map((id,i)=>`<div class="fest-cargo-unit">${r.soundSorting?audio(id,i):''}${b('select',`${r.soundSorting?'Выбрать запись':object(id)}${matches[id]?'<strong class="fest-tick">✓</strong>':''}`,`data-id="${id}" class="${w.selected===id?'selected':''} ${matches[id]?'placed':''}" ${matches[id]||(r.soundSorting&&!w.heard.includes(id))?'disabled':''}`)}</div>`).join('')}</div><div class="fest-connection">${r.cargo.map(id=>`<i class="${matches[id]?'connected':''}">➜</i>`).join('')}</div><div class="fest-destinations">${r.stations.map((id,j)=>b('place',`${code===50?'<i class="fest-portal-ring"></i>':''}${r.roomSlots?'<small>'+r.roomSlots[j]+'</small>':''}${word(id)}<small>${Object.values(matches).includes(id)?'✓ На месте':'Положить сюда'}</small>`,`data-id="${id}" ${w.selected?'':'disabled'}`)).join('')}</div></div>`;
 }else if(g.swampPath){
  content=(g.readingPond?`<div class="pond-reading-cue">${esc(r.context)}</div>`:'')+frogPond(g,v,r,{word});
 }else if(g.mode==='navigate'){
  const node=w.node||0,graph=r.graph;
  content=`<div class="fest-route ${g.swampPath?'swamp-route':''} ${g.mazeMonsters?'monster-maze':''} ${v.feedback&&!v.feedback.correct?'sinking':''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${graph.flatMap((p,i)=>p.next.map(j=>`<path d="M${p.x} ${p.y}L${graph[j].x} ${graph[j].y}" class="${i===node?'active':''}"/>`)).join('')}</svg>${graph.map((p,i)=>`<button data-do="lg-work-node" data-index="${i}" class="fest-route-node ${i===node?'current':''}" style="left:${p.x}%;top:${p.y}%" ${graph[node].next.includes(i)&&(!r.audio||v.heard.includes(v.round))?'':'disabled'}>${p.term?word(p.term):i===node?picture(code===42?'/IGRA-SCHOOL-WEB/mechanics-art/garden-rocket.png.webp':code===51?'/IGRA-SCHOOL-WEB/mechanics-art/delivery-car.png.webp':g.mazeMonsters?g.mazeMonsters[v.round%g.mazeMonsters.length]:g.hero):'✦'}</button>`).join('')}</div>`;
 }else if(['aim','collect'].includes(g.mode)){
  const lane=w.lane??1,aim=w.aim;
  content=`<div class="fest-range range-${code}">${[35,44].includes(code)?picture('/IGRA-SCHOOL-WEB/mechanics-art/enchanted-pond.png.webp'):''}<div class="fest-target-row">${r.choices.map((id,i)=>b('aim',`<span class="fest-target-art">${code===35?picture('/IGRA-SCHOOL-WEB/lesson04/stroke-fish.webp'):[36,46].includes(code)?picture('/IGRA-SCHOOL-WEB/mechanics-art/word-balloon.png.webp'):code===43?picture('/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp'):code===63?object(id):code===37?'<span class="fest-word-capsule"><i>✦</i></span>':''}</span><span class="fest-target-label">${code===63?'':word(id)}</span>`,`data-id="${id}" data-lane="${i}" style="--fall-lane:${i}" class="fest-target ${!g.flowingCatch&&(i===lane||id===aim)?'aimed':''}" aria-label="Цель ${i+1}"`)).join('')}</div><div class="fest-tool-lanes"><div class="fest-tool tool-${code}" style="left:${(lane+.5)*100/r.choices.length}%">${code===47?picture('/IGRA-SCHOOL-WEB/mechanics-art/toy-hammer.png.webp'):code===63?'▣':code===55?'∩':code===43?picture('/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp'):code===35?'<svg viewBox="0 0 110 110"><path d="M10 108Q38 10 90 8" fill="none" stroke="#ad7431" stroke-width="9"/><path d="M90 8V80q0 25-18 12" fill="none" stroke="#ffe18b" stroke-width="4"/></svg>':code===40?basketArt:code===41?'':code===49?'●':picture(g.hero)}</div></div></div>`;
  if(!r.audio)content+=`<div class="fest-visual-order">${code===63?word(r.term):object(r.term)}</div>`;
  controls=g.control==='direct'?'<small class="fest-gesture-help">'+(code===37?'Проведи по нужной капсуле.':'Нажми на нужную цель.')+'</small>':b('move','◀','data-delta="-1" aria-label="Инструмент влево"')+b('fire',({35:'Закинуть удочку',40:'Поймать корзиной',41:'Бросить снежок',43:'Отправить поезд',49:'Запустить шарик',55:'Притянуть магнитом',63:'Сделать снимок'})[code]||'Выполнить действие','class="primary"')+b('move','▶','data-delta="1" aria-label="Инструмент вправо"');
 }else if(g.mode==='configure'){
  const config=w.config||{},selected=r.fields.flatMap(f=>f.options).find(o=>o.value===config.item||o.value===config.dish||o.value===config.role),count=code===69?1:+config.count||1;
  const portrait=[56,69].includes(code),preview=portrait?`<div class="fest-portrait-card"><small>${code===56?'ЗНАКОМИМСЯ В ШКОЛЕ':'КАРТОЧКА ГОСТЯ'}</small><div class="fest-card-picture">${selected?.term?object(selected.term):'<span class="fest-empty-portrait">?</span>'}</div><div class="fest-card-caption">${code===56?(config.badge?word(config.badge):'Выбери подпись'):(config.count?'<b>'+esc(config.count)+' лет</b>':'Выбери возраст')}</div></div>`:null;
  content=(r.wrongPicture?`<div class="fest-wrong-picture">${object(r.wrongPicture)}<b>?</b></div>`:'')+`<div class="fest-config-preview preview-${code}">${preview||`${code===65?picture('/IGRA-SCHOOL-WEB/mechanics-art/delivery-car.png.webp'):code===57?picture('/IGRA-SCHOOL-WEB/mechanics-art/friendly-robot.png.webp'):code===59?picture('/IGRA-SCHOOL-WEB/mechanics-art/artists-palette.png.webp'):code===68?picture('/IGRA-SCHOOL-WEB/art/flower.png.webp'):prop}${code===57?`<div class="fest-robot-badge chest">${config.item?object(config.item):'?'}<small>На груди</small></div><div class="fest-robot-badge backpack">${config.badge?object(config.badge):'?'}<small>На рюкзаке</small></div>`:`<div class="fest-created-items">${Array.from({length:Math.min(count,6)},()=>selected?.term?object(selected.term):'<span>✦</span>').join('')}</div>`}`}<div class="fest-order-label">${code===69?word(r.recipientWord)+' · '+word(r.term)+'<b>岁</b>':word(r.term)}${r.second?' + '+word(r.second):''}${r.recipientWord&&code!==69?' · '+word(r.recipientWord):''}${r.address?' → '+word(r.address):''}${r.numberTerm?' × '+word(r.numberTerm):''}</div></div><div class="fest-setting-panels">${r.fields.map(field=>`<section><h3>${esc(field.label)}</h3><div>${field.options.map(o=>b('setting',o.term?object(o.term):o.word?word(o.word):o.image?picture(o.image,esc(o.text)):esc(o.text),`data-field="${field.id}" data-value="${esc(o.value)}" class="${config[field.id]===o.value?'selected':''}"`)).join('')}</div></section>`).join('')}</div>`;
  controls=b('check',({56:'Представить героя',57:'Отправить робота на праздник',58:'Отправить заказ',59:'Раскрасить',61:'Подать блюдо',65:'Выпустить машину',66:'Превратить',68:'Посадить цветы',69:'Карточка готова',70:'Исправить рисунок',77:'Мотор! Начали!'})[code]||'Запустить мастерскую','class="primary" '+(r.fields.every(f=>config[f.id]!==undefined)?'':'disabled'));
 }else if(g.mode==='truth'){
  content=`<div class="fest-truth-picture">${object(r.picture)}</div><div class="fest-truth-sign">${word(r.caption)}</div>`;
  controls=w.phase===1?opts(r.choices,'word'):b('verdict','✓ Подходит','data-value="true" class="primary"')+b('verdict','Исправить подпись','data-value="false"');
 }else if(g.harborCast){content=harborCast(g,v,r,{b,esc,terms,w,audio});
 }else if(g.harborConversation){content=harborConversation(g,v,r,{b,esc,terms,w,audio});
 }else if(g.mode==='cast'){
  content=`<div class="fest-theatre">${picture('/IGRA-SCHOOL-WEB/mechanics-art/storybook-theatre.png.webp')}<div class="fest-cast">${[g.hero,g.friend].map((src,i)=>b('speaker',`${picture(src)}<b>${i?'Отвечает':'Спрашивает'}</b><div>${r.lines.filter(l=>w.placed?.[l.id]===i).map(l=>word(l.term)).join('')}</div>`,`data-index="${i}" data-scene-drop='${JSON.stringify({type:'work-place-line',index:i})}' ${v.feedback?'disabled':''}`)).join('')}</div></div><div class="fest-dialogue-strips">${r.lines.map((l,j)=>(g.listenCast?audio(l.term,j):'')+b('line',g.listenCast?'Эта реплика':word(l.term),`data-id="${l.id}" data-scene-source data-scene-value="${l.id}" class="${w.selected===l.id?'selected':''}" ${w.placed?.[l.id]!==undefined||(g.listenCast&&!w.heard.includes(l.term))?'disabled':''}`)).join('')}</div>`;
 }else if(g.mode==='conversation'){
  const turn=(w.branch==='second'&&!g.branchKeepsOrder?[...r.turns].reverse():r.turns)[w.phase||0];content=`<div class="fest-conversation-object">${picture(code===90||code===91?'/IGRA-SCHOOL-WEB/lesson07/phone.webp':'/IGRA-SCHOOL-WEB/mechanics-art/storybook-theatre.png.webp')}${host}</div><div class="fest-conversation-turn"><small>РЕПЛИКА ${(w.phase||0)+1} ИЗ ${r.turns.length}</small>${audio(turn.prompt,0,'Послушать собеседника')}${r.branches&&!w.branch?`<div class="fest-branch-choice">${[['first','Первый друг'],['second','Второй друг']].map(([value,title])=>b('branch',title,`data-value="${value}"`)).join('')}</div>`:''}${r.wrongReply&&!w.foundReply?b('find-reply',word(r.wrongReply)+'<small>Найти и заменить ответ</small>','class="fest-wrong-reply"'):''}<div class="fest-answer-strips">${turn.choices.map(id=>b('reply',word(id),`data-id="${id}" ${w.heard?.includes(turn.prompt)&&(!r.branches||w.branch)&&(!r.wrongReply||w.foundReply)?'':'disabled'}`)).join('')}</div></div>`;
 }else if(g.mode==='mission'){
  const part=r.missions[w.phase||0];content=`<div class="fest-mission-locks">${r.missions.map((p,i)=>`<span class="${i<(w.phase||0)?'opened':''}">${i<(w.phase||0)?'✓':i+1}</span>`).join('')}</div><div class="fest-mission-guide">${host}<strong>${esc(part.prompt)}</strong>${part.audio?audio(part.audio,0,'Инструкция'):word(part.expected)}</div><div class="fest-mission-choices">${opts(part.choices,part.type==='reply'?'word':'picture')}</div>`;
 }else if(g.mode==='choice'&&code===22){
  content=`<div class="fest-listening-doors">${r.choices.map((id,i)=>`<button class="scene-door ${v.feedback?.correct&&id===r.expected?'unlocked':''}" data-scene-drop='${JSON.stringify({type:'work-choose',id})}' ${r.audio&&!v.heard.includes(v.round)?'disabled':''} aria-label="Замок двери ${i+1}">${picture(v.feedback?.correct&&id===r.expected?'/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door-open.png.webp':'/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door.png.webp')}<span>${word(id)}</span><i class="door-lock">●</i></button>`).join('')}</div>${v.feedback?'':`<button class="scene-key" data-scene-source ${r.audio&&!v.heard.includes(v.round)?'disabled':''} aria-label="Перетащи ключ к замку нужной двери"><img class="enchanted-key-art" src="/IGRA-SCHOOL-WEB/journey/enchanted-key.svg" alt="" draggable="false"><small>Перенеси этот ключ к правильной двери.</small></button>`}`;
 }else if(g.mode==='choice'){
  content=`<div class="fest-choice-cue">${[26].includes(code)?art:r.context?esc(r.context):r.audio?'♪':word(r.term)}</div><div class="fest-choice-options ${g.choiceMode==='audio'?'themed-audio-options':''}" data-audio-theme="${g.lessonId}">${g.choiceMode==='audio'?r.choices.map((id,i)=>`<div class="audio-object-choice">${b('audio',audioObject(g.lessonId,i)+`<span class="audio-object-listen">▶ Слушать ${i+1}</span>`,`data-id="${id}" data-index="${i}" class="audio-object-play" aria-label="Прослушать запись ${i+1}"`)}${b('choose','Выбрать',`data-id="${id}" class="audio-object-select" ${w.heard?.includes(id)?'':'disabled'}`)}</div>`).join(''):opts(r.choices,g.choiceMode||'picture')}</div>`;
 }
 const support=['mirror','mosaic'].includes(g.mode)||(g.mode==='strokes'&&['missing','hunt','error'].includes(g.operation));
 return {content:`<section class="fest-play fest-${g.mode} fest-${g.catalogId} ${support?'has-word-support':''} ${g.familyPainter?'koala-painter-game':''} ${g.familyPhoneV2?'koala-phone-game':''} ${g.questionFirst?'courier-question-first':''} ${g.flowingPieces?'courier-pieces':''} ${g.clubSignup?'club-signup-game':''} ${g.sportGap?'sport-gap-game':''} ${g.largeMemory?'large-memory-game':''} ${g.letterBank?'has-letter-bank':''} ${g.largeWheel?'large-wheel':''} ${g.noWheelHint?'neutral-wheel':''} ${g.combinationSafe?'has-combination-safe':''} ${g.strokeTheme==='bridge'?'has-bridge-world':''}" data-mechanic="${g.catalogId}">${g.strokeTheme==='bridge'||['compare','cast','conversation','mission'].includes(g.mode)?'':`<aside class="fest-host">${host}</aside>`}${support?characterSupport(r,terms,esc):''}<div class="fest-action-area">${content}</div></section>`,controls};
}
const idOr=(a,b)=>a||b;
export async function festivalClick(type,b,d){
 if(!type.startsWith('work-'))return false;
 const {g,v,r,send,stage,terms,playRecording,audioUrl,alive}=d,kind=type.slice(5),w=v.work||{},code=+g.catalogId.slice(1);
 const hear=(id,index,button=b)=>new Promise(async resolve=>{let settled=false;const done=value=>{if(!settled){settled=true;clearTimeout(timer);resolve(value);}},timer=setTimeout(()=>done(false),20000);try{await playRecording(audioUrl?.(id)||terms[id]?.audio,button,async()=>{if(alive()){await send({type:'work-heard',id,index});done(true);}else done(false);});const player=stage.querySelector('#speech-player');if(!player)done(false);else {player.addEventListener('error',()=>done(false),{once:true});if(g.flowingRelay)player.addEventListener('pause',()=>{if(!alive())done(false);},{once:true});}}catch{done(false);}});
 if(kind==='line'&&g.speakSelectedLine){const line=r.lines.find(x=>x.id===b.dataset.id);if(line&&await hear(line.term,r.lines.indexOf(line))&&alive())await send({type:'work-line',id:line.id});return true;}
 if(g.mode==='tuner'&&['turn','wheel-select'].includes(kind)){
  const next=kind==='turn'?((w.lane??1)+Number(b.dataset.delta)+r.choices.length)%r.choices.length:Number(b.dataset.index);
  await turnSyllableWheel(stage,(w.lane??1)+(g.noWheelHint&&!w.wheelTouched ? .5 : 0),next,r.choices.length,kind==='turn'?Number(b.dataset.delta):null);
  if(alive())await send(kind==='turn'?{type:'work-turn',delta:Number(b.dataset.delta)}:{type:'work-wheel-select',index:next});return true;
 }
 if(kind==='choose'&&g.choiceMode==='audio'&&g.lessonId===2&&b.dataset.id===r.expected&&w.heard?.includes(b.dataset.id)){
  if(await flyIntoMirror(stage,b,alive))await send({type:'work-choose',id:b.dataset.id});return true;
 }
 if(kind==='scene-pick'&&r.variant==='contact'&&g.photoDispatch){if(!w.heard?.includes(r.cue))return true;if(b.dataset.id===r.expected&&!await sendClubPhoto(stage,b,alive))return true;if(alive())await send({type,id:b.dataset.id});return true;}
 if(kind==='audio'){await hear(b.dataset.id,Number(b.dataset.index));return true;}
 if(kind==='reply'&&g.birthdayDialogue){const turn=r.turns[w.phase||0];if(!w.heard?.includes(turn.prompt))return true;await send({type:'work-reply',id:b.dataset.id});if(turn.accepted.includes(b.dataset.id)&&alive())await playRecording(audioUrl(b.dataset.id),stage.querySelector('.bd-dialogue-last'));return true;}
 if(kind==='place'&&g.deliverySorting){
  const id=r.cargo.find(id=>!w.matches?.[id]),destination=r.destinations?.[id]||id;
  if(!id||!w.heard?.includes(id))return true;
  if(b.dataset.id===destination&&!await deliverEnvelope(stage,b,alive))return true;
  if(alive())await send({type:'work-place',id:b.dataset.id});return true;
 }
 if(g.mode==='quest'&&['quest-add','quest-pick','quest-hop','quest-item'].includes(kind)){
  await animateQuest(stage,b,kind,r,w,alive);
  if(alive())await send({type,...(b.dataset.id?{id:b.dataset.id}:{})});return true;
 }
 if(kind==='node'&&g.pandaJourney){const correct=r.graph[Number(b.dataset.index)]?.term===r.expected;if(await hopPanda(stage,b,alive,v.round===g.rounds.length-1&&correct,correct))await send({type:'work-node',index:Number(b.dataset.index)});return true;}
 if(kind==='node'&&!g.swampPath){await animateRevisionMove(stage,b,alive);if(alive())await send({type:'work-node',index:Number(b.dataset.index)});return true;}
 if(kind==='node'&&g.swampPath){if(await hopFrog(stage,b,alive))await send({type:'work-node',index:Number(b.dataset.index)});return true;}
 if(kind==='sequence'){
  b.disabled=true;
  for(const [i,id]of r.sequence.entries()){if(!alive()||!await hear(id,i,b))break;}
  if(alive())b.disabled=false;return true;
 }
 if(kind==='jump'){const racer=stage.querySelector('.fest-racer');await racer.animate([{transform:'translateX(-50%)'},{transform:'translate(-50%,-110px) scale(.6)'}],{duration:stage.classList.contains('quiet')?1:600,fill:'forwards',easing:'ease-in-out'}).finished;if(alive())await send({type:'work-jump'});return true;}
 if(kind==='fire'){
  await animateFestivalAction(stage,code,stage.querySelectorAll('.fest-target')[w.lane??1],alive);
  if(alive())await send({type:'work-fire'});return true;
 }
 if(kind==='aim'){
  if(code===37&&!b.dataset.swiped){b.closest('.fest-action-area').querySelector('.fest-gesture-help')?.classList.add('attention');return true;}
  await send({type:'work-aim',id:b.dataset.id});
  if(g.control==='direct'&&alive()){await animateFestivalAction(stage,code,stage.querySelector('[data-do="lg-work-aim"][data-id="'+b.dataset.id+'"]'),alive);if(alive())await send({type:'work-fire'});}return true;
 }
 if(g.mode==='scene-quest'){await animateShopAction(stage,r,w,b,kind,alive);if(!alive())return true;}
 const a={type,...(b.dataset.id?{id:b.dataset.id}:{}),...(b.dataset.value!==undefined?{value:kind==='verdict'?b.dataset.value==='true':b.dataset.value}:{}),...(b.dataset.field?{field:b.dataset.field}:{}),...(b.dataset.index!==undefined?{index:Number(b.dataset.index)}:{}),...(b.dataset.tone?{tone:Number(b.dataset.tone)}:{}),...(b.dataset.delta?{delta:Number(b.dataset.delta)}:{})};
 await send(a);return true;
}
