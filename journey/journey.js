import {createImageCache} from './image-cache.js';
import {installTapPronunciation,keepTapForAction,canStartTapPronunciation} from './tap-pronunciation.js';
import {startupAssets,warmStartupImages} from './startup-assets.js';
const orderedGameStyles=document.createElement('link');orderedGameStyles.rel='stylesheet';orderedGameStyles.href='/IGRA-SCHOOL-WEB/journey/adventure.css';document.head.insertBefore(orderedGameStyles,document.querySelector('link[href="/IGRA-SCHOOL-WEB/journey/hero-speech.css"]'));
import './fullscreen-control.js';
import {createChildMenu} from './child-menu.js';
import {createMissionConclusion} from './mission-conclusion.js';
import {lateKeys,lateIslands} from './late-islands.js';
import {createReviewNavigation} from './studio-review.js';
const courseKey=n=>({6:'lessonSix',7:'lessonSeven',8:'lessonEight',9:'lessonNine',10:'lessonTen',...lateKeys})[n];
import {createCourseUI} from './course-lessons.js';
import {createLessonFiveUI} from './lesson-five.js';
import {createLessonFourUI} from './lesson-four.js';
import {createLessonThreeUI} from './lesson-three.js';
import {createLessonTwoUI} from './lesson-two.js';
import {routeMap} from './route-map.js';
import {createFinaleUI} from './finale.js';
import {createWorkshopUI} from './workshop.js';
import {createLakeUI} from './lake.js';
import {createTowerUI} from './tower.js';
import {createBridgeUI} from './bridge.js';
const $=id=>document.getElementById(id),stage=$('stage');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let game=null,study=null,modal=null,carried=false,help=false,review=null,busy=false,pending=null,travelTimer;
let keyboardMode=false;addEventListener('pointerdown',()=>keyboardMode=false);addEventListener('keydown',e=>{if(e.key==='Tab')keyboardMode=true;});
let prefs={effects:true,speech:true,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.hardwareConcurrency<=2};
try{prefs={...prefs,...JSON.parse(localStorage.getItem('igra-journey-v2-prefs')||'{}')}}catch{}
prefs.speech=true;
const warmedPortraits=[];
const imageCache=createImageCache();
async function prepareVisuals(next,interactive=false){const sources=next.courseLesson?.visualWarmup?.current||startupAssets(next,lateIslands);if(interactive){void imageCache.prefetch(sources);return;}await imageCache.ready(sources);}
function prefetchVisuals(){if(game?.courseLesson?.visualWarmup)void imageCache.prefetch(game.courseLesson.visualWarmup.nearby);}
const img=(src,alt='',cls='')=>`<img decoding="sync" src="${src}" alt="${esc(alt)}" class="${cls}">`;
const hero=(id,pose='0',alt='')=>img(`/IGRA-SCHOOL-WEB/hero/motion-${id}-${pose}.webp`,alt);
const names={cat:'Люси · Игра-кошка',chick:'Игра-цыпа',turtle:'Учитель Тими',rabbit:'Игра-кролик',panda:'Игра-панда',dragon:'Искорка'};
const primary=(action,text,extra='')=>`<button class="primary" data-do="${action}" ${extra}>${text}</button>`;
const secondary=(action,text,extra='')=>`<button class="secondary" data-do="${action}" ${extra}>${text}</button>`;
function speechButton(id){return `<button class="listen-word" data-do="listen" data-id="${id}" aria-label="Прослушать: ${esc(game.terms[id].ru)}" aria-pressed="false" title="Слушать произношение">▶ Слушать</button>`;}
let speechPlayer=null;
function stopSpeech(preserveTap=false){
 if(preserveTap===true&&speechPlayer?.tapReading&&!speechPlayer.paused)return;
 if(speechPlayer){speechPlayer.pause();speechPlayer.currentTime=0;speechPlayer=null;}
 document.querySelectorAll('.listen-word,.playing').forEach(b=>{b.classList.remove('playing');b.setAttribute('aria-pressed','false');});
 document.querySelectorAll('.scene-dialogue-order .is-speaking').forEach(el=>el.classList.remove('is-speaking'));
}
// A short silent lead-in keeps the first consonant out of audio-device wake-up.
const speechLeadIn=(()=>{const bytes=new Uint8Array(44+9600),v=new DataView(bytes.buffer);const str=(at,s)=>[...s].forEach((c,i)=>bytes[at+i]=c.charCodeAt(0));str(0,'RIFF');v.setUint32(4,bytes.length-8,true);str(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,9600,true);return URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));})();
async function playRecording(source,button,onEnded,rate=1,{tap=false}={}){
 if(tap&&!canStartTapPronunciation(speechPlayer))return;
 if(!prefs.speech){notice('Озвучка выключена. Включи её в настройках.');return;}
 // The answer handler can request the word already started by the same tap.
 if(!tap&&speechPlayer?.tapReading&&!speechPlayer.paused&&speechPlayer.recordingSource===source&&speechPlayer.playbackRate===rate){if(onEnded)speechPlayer.afterSpeech.push(onEnded);return;}
 stopSpeech();const player=new Audio(speechLeadIn);player.recordingSource=source;player.leadingIn=true;player.playbackRate=rate;player.preservesPitch=true;player.tapReading=tap;player.afterSpeech=onEnded?[onEnded]:[];
 player.setAttribute('data-preserves-pitch',String(player.preservesPitch));document.getElementById('speech-player')?.remove();player.id='speech-player';player.hidden=true;stage.append(player);speechPlayer=player;
 button?.classList.add('playing');button?.setAttribute('aria-pressed','true');
 player.onended=async()=>{if(speechPlayer!==player)return;if(player.leadingIn){player.leadingIn=false;player.src=source;try{await player.play();}catch{player.onerror();}return;}const callbacks=player.afterSpeech;stopSpeech();for(const callback of callbacks)await callback();};
 player.onerror=()=>{if(speechPlayer===player){stopSpeech();notice(tap?'Не удалось включить произношение. Нажми на слово ещё раз.':'Запись недоступна. Ответ не засчитывается: попробуй прослушать снова.');}};
 try{await player.play();}catch(error){if(error.name==='AbortError'||speechPlayer!==player)return;stopSpeech();notice(error.name==='NotAllowedError'?'Нажми «Слушать»: браузеру нужен первый щелчок для звука.':'Не удалось открыть запись. Попробуй ещё раз или используй кнопку «Показать текст».');}
}
installTapPronunciation({stage,terms:()=>game?.courseLesson?.terms||game?.terms||{},play:playRecording,canPlay:()=>!!game&&!busy&&!stage.classList.contains('traveling')});
async function speak(id,button){const source=game.terms[id]?.audio;if(source)await playRecording(source,button);}
function term(id,ru=true,withAudio=true){const t=game.terms[id];return t?`<span class="han" lang="zh">${esc(t.hanzi)}</span><span class="pin">${esc(t.pinyin)}</span>${ru?`<span class="ru">${esc(t.ru)}</span>`:''}${withAudio?speechButton(id):''}`:'';}
function portrait(id='cat'){return `<span class="portrait">${hero(id,'0',names[id])}</span>`;}
function conversation(id,text,cls='voice-talk',after=''){return `<section class="conversation ${cls}"><div class="speaker">${portrait(id)}<strong>${esc(names[id])}</strong></div><p>${esc(text)}</p>${after}</section>`;}
function fit(){const w=Math.max(innerWidth,innerHeight),h=Math.min(innerWidth,innerHeight);stage.classList.toggle('compact',Math.min(w/1280,h/720)<.72);}fit();addEventListener('resize',fit);
stage.addEventListener('pointermove',e=>{if(prefs.quiet||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();stage.style.setProperty('--depth',`${((e.clientX-r.left)/r.width-.5)*5}px`);});
stage.addEventListener('pointerleave',()=>stage.style.setProperty('--depth','0px'));
let audio;
function sound(kind='touch'){if(!prefs.effects)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const notes=kind==='victory'?[523,659,784,1047]:kind==='success'?[660,830,1040]:kind==='error'?[330,300]:[570];notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.085;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.03,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+.17);o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.18);});}catch{}}
function notice(text){$('notice').innerHTML=`<div class="notice-popup">${esc(text)}</div>`;clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('notice').replaceChildren(),3100);}
function clearPendingStorage(){try{sessionStorage.removeItem('igra-journey-v2-pending');}catch{}}
function showSaveStatus(){const failed=game.save?.status==='unsaved';saveStatus(failed?'Прогресс пока не сохранён':game.devReview?.active?'Просмотр: учебный прогресс не изменяется':'Магия сохранена',failed);let warning=document.getElementById('save-warning');if(failed&&!warning){warning=document.createElement('button');warning.id='save-warning';warning.dataset.do='save-info';warning.setAttribute('role','status');stage.append(warning);}if(warning){warning.hidden=!failed;warning.textContent='Прогресс пока не сохранён · Повторить';}}
async function retrySave(){if(busy)return;busy=true;saveStatus('Сохраняем…');try{const response=await fetch('/api/journey/save',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({requestId:crypto.randomUUID().replaceAll('-','_'),revision:game.state.revision,reviewToken:game.devReview?.token||null})}),p=await response.json();if(!response.ok&&!(response.status===409&&p.state))throw Error(p.error);game=p;modal=null;if(p.error)notice(p.error);render();showSaveStatus();}catch(e){notice('Не удалось сохранить. Не закрывай вкладку и попробуй ещё раз.');saveStatus('Прогресс пока не сохранён',true);}finally{busy=false;}}
function saveStatus(text,failed=false){$('save-status').title=text;$('save-status').setAttribute('aria-label',text);stage.classList.toggle('failed',failed);}
async function send(action){if(busy||pending)return;if(missionConclusion.intercept(action))return;pending={requestId:crypto.randomUUID().replaceAll('-','_'),revision:game.state.revision,reviewToken:game.devReview?.token||null,action};try{sessionStorage.setItem('igra-journey-v2-pending',JSON.stringify(pending))}catch{}await transmit();}
async function transmit(){if(!pending||busy)return;busy=true;stage.classList.add('pending');saveStatus('Сохраняем…');try{
 const response=await fetch('/api/journey/action',{signal:AbortSignal.timeout(12000),method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(pending)}),p=await response.json();
 if(!response.ok){if(response.status===409&&p.state){game=p;review=null;notice(p.error);}else throw Object.assign(Error(p.error),{definitive:response.status<500});}
 else{await prepareVisuals(p,pending.action.type==='c-game-action'&&p.task.id===game.task.id);stopSpeech(keepTapForAction(pending.action));if(p.state.replayCount>game.state.replayCount)$('cast').dataset.scene='';const oldScene=game.state.practice?.active?(game.state.practice.session.feedback?.scene||game.task.event):[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)?(game.state[courseKey(game.state.activeLesson)]?.feedback?.scene||game.task.event):game.state.activeLesson===5?(game.state.lessonFive?.feedback?.scene||game.task.event):game.state.activeLesson===4?(game.state.lessonFour?.feedback?.scene||game.task.event):game.state.activeLesson===3?(game.state.lessonThree?.feedback?.scene||game.task.event):game.state.activeLesson===2&&game.state.lessonTwo?.feedback?.jump?'L2J':game.task.event,oldColor=game.state.repairedWords.length,oldLinks=game.state.links.length;game=p;study=null;modal=modal==='map'&&pending.action.type!=='course-lesson'?'map':null;help=false;carried=false;review=null;
  const actionFeedback=p.state.practice?.active?p.state.practice.session.feedback:[6,7,8,9,10,11,12,13,14,15].includes(p.state.activeLesson)?p.state[courseKey(p.state.activeLesson)]?.feedback:p.state.activeLesson===5?p.state.lessonFive?.feedback:p.state.activeLesson===4?p.state.lessonFour?.feedback:p.state.activeLesson===3?p.state.lessonThree?.feedback:p.state.activeLesson===2?p.state.lessonTwo?.feedback:p.task.event==='G07'?p.state.lake?.feedback:p.task.event==='G13'?p.state.workshop?.feedback:p.task.event==='G24'?p.state.finale?.feedback:p.state.lastFeedback;if(!(pending.action.type==='c-game-action'&&['listen','card-heard'].includes(pending.action.action?.type))&&!['lake-listened','final-listened','l2-listened','l3-listened','l4-listened','l5-listened','c-listened','c-clue'].includes(pending.action.type)){if(actionFeedback)sound(['final-complete','l2-complete','l3-complete','l4-complete','l5-complete','c-complete'].includes(p.task.type)&&actionFeedback.correct&&['final-answer','l2-answer','l3-answer','l4-answer','l5-answer','c-answer'].includes(pending.action.type)?'victory':actionFeedback.correct?'success':actionFeedback.launch?.outcome==='miss'?'touch':'error');else sound();}
  const nextScene=p.state.practice?.active?(p.state.practice.session.feedback?.scene||p.task.event):[6,7,8,9,10,11,12,13,14,15].includes(p.state.activeLesson)?(p.state[courseKey(p.state.activeLesson)]?.feedback?.scene||p.task.event):p.state.activeLesson===5?(p.state.lessonFive?.feedback?.scene||p.task.event):p.state.activeLesson===4?(p.state.lessonFour?.feedback?.scene||p.task.event):p.state.activeLesson===3?(p.state.lessonThree?.feedback?.scene||p.task.event):p.state.activeLesson===2&&p.state.lessonTwo?.feedback?.jump?'L2J':p.task.event;if(oldScene!==nextScene){beginTravel(nextScene);}else if(p.state.repairedWords.length>oldColor&&p.state.repairedWords.length===5)notice('Все пять цветов снова цветные!');else if(p.state.links.length>oldLinks)notice(p.state.links.length===3?'Все три голоса вернулись!':'Приветствие нашло адресата');
 }
 pending=null;clearPendingStorage();showSaveStatus();render();
 }catch(e){if(e.definitive){pending=null;clearPendingStorage();notice(e.message);saveStatus('Действие не принято',true);}else{saveStatus('Не сохранено — нажми, чтобы повторить',true);notice('Связь потеряна. Действие ждёт повторного сохранения.');}}
 finally{busy=false;stage.classList.remove('pending');}}
function beginTravel(id){const l=game.courseLesson?.locations.find(x=>x.id===id)||game.locations.find(x=>x.id===id);$('transition').innerHTML=`<small>ПУТЕШЕСТВИЕ ПРОДОЛЖАЕТСЯ</small><b>${esc(l?.title||'Следующая локация')}</b>`;stage.classList.add('traveling','busy-world');clearTimeout(travelTimer);travelTimer=setTimeout(()=>{stage.classList.remove('traveling','busy-world','jump-flight','launch-flight');$('transition').replaceChildren();focusWorld();},prefs.quiet?360:1250);}
function catWorld(small=false){return `<div class="character lucy-world ${small?'guide-mini':''}">${img('/IGRA-SCHOOL-WEB/hero/garden-cat-original.webp',names.cat,'base')}${img('/IGRA-SCHOOL-WEB/hero/garden-cat-blink.png.webp','','blink')}${img('/IGRA-SCHOOL-WEB/hero/motion-cat-4.webp','','reaction')}</div>`;}
function cast(scene){const s=game.state;if(scene==='G04')return bridge.cast();if(scene==='G05')return tower.cast();if(scene==='G07')return lake.cast();if(scene==='G13')return workshop.cast();if(scene==='G24')return finale.cast();if(scene==='G01')return catWorld()+`<div class="character chick-world ${s.rescued?'free':''}">${hero('chick',s.learned.length===5?'4':'0',s.rescued?'Игра-цыпа спасён':'Игра-цыпа за воротами')}</div>${s.rescued?rescueTeam():''}`;
 if(scene==='G03')return catWorld(true)+[{id:'friend',x:31.1,y:72.1,role:'Друг',heroes:['rabbit']},{id:'class',x:57,y:72.5,role:'Класс',heroes:['panda','dragon']},{id:'teacher',x:84,y:71.5,role:'Учитель Тими',heroes:['turtle']}].map(n=>{const awake=s.links.includes(n.id),ready=!review&&(game.task.type==='deliver'&&carried||game.task.type==='greeting-model'&&game.task.recipient===n.id);return `<button class="npc ${n.id==='class'?'group':n.id} ${awake?'awake':''} ${ready?'ready':''}" style="left:${n.x}%;top:${n.y}%" data-do="npc" data-id="${n.id}" aria-label="${n.role} · ${n.heroes.map(h=>names[h]).join(' и ')}"><span class="figures">${n.heroes.map(h=>`<span class="hero-slot">${img(`/IGRA-SCHOOL-WEB/hero/motion-${h}-0.webp`,names[h],'neutral')}${img(`/IGRA-SCHOOL-WEB/hero/motion-${h}-4.webp`,'','reaction')}</span>`).join('')}</span><span class="role">${n.role}</span></button>`;}).join('');
 return '';}
const plants=[{id:'LEX-01',x:15.8,y:75.7},{id:'LEX-02',x:33.7,y:79.1},{id:'LEX-03',x:51.3,y:76.4},{id:'LEX-04',x:68.5,y:79.5},{id:'LEX-05',x:85,y:75.7}];
const explanations={
 'LEX-01':'Ты — тот, к кому обращаются.',
 'LEX-02':'Так называют хороший поступок.',
 'LEX-03':'Учитель помогает нам учиться.',
 'LEX-04':'Тот, кто учится вместе с тобой.',
 'LEX-05':'Объединяет людей в группу. Произноси нулевым тоном.'};
function rescueTeam(){return `<div class="rescue-team">${hero('rabbit','4','Игра-кролик')}${hero('panda','4','Игра-панда')}${hero('dragon','4','Искорка')}</div>`;}
function objects(scene){const t=game.task,s=game.state;if(scene==='G04')return bridge.objects(review);if(scene==='G05')return tower.objects(review);if(scene==='G07')return lake.objects(review);if(scene==='G13')return workshop.objects(review);if(scene==='G24')return finale.objects(review);
 if(scene==='G01')return `<button class="gate-object ${s.rescued?'opened':''} ${!review&&t.object==='gate'?'calling':''}" data-do="${t.type==='rescue'?'tower-rescue':'gate'}" aria-label="${s.rescued?'Ворота открыты':'Коснуться замка Нефритовых ворот'}">${img('/IGRA-SCHOOL-WEB/art/grille.png.webp',s.rescued?'Открытая решётка ворот':'Закрытая прозрачная решётка ворот')}</button>${!review&&t.object==='chick'?`<button class="chick-call" data-do="chick">Я здесь!</button>`:''}${!review&&t.type==='story'&&t.object==='gate'?'<span class="gate-spark">✦</span>':''}${!review&&t.type==='travel'?path(t.to,'gate-path','В оранжерею'):''}`;
 if(scene==='G02')return plants.map(n=>{const known=s.learned.includes(n.id),active=!review&&t.type==='discover'&&t.term===n.id,selected=study?.id===n.id;return `<button class="blossom ${known?'awake':'sleeping'} ${active?'current':''} ${selected?'studying':''} ${s.repairedWords.includes(n.id)?'repaired':'needs-color'}" style="left:${n.x}%;top:${n.y}%" data-do="plant" data-id="${n.id}" ${!known&&!active?'disabled':''} aria-label="${active?'Открыть цветок':t.type==='recognise'?'Выбрать слово':'Рассмотреть слово'} ${known?esc(game.terms[n.id].hanzi):Number(n.id.slice(-2))}">${img('/IGRA-SCHOOL-WEB/art/flower.png.webp','Волшебный говорящий цветок')}<span class="word-inside">${known||selected?`<b lang="zh" class="${game.terms[n.id].hanzi.length>1?'two':''}">${esc(game.terms[n.id].hanzi)}</b><em>${esc(game.terms[n.id].pinyin)}</em>`:`<b class="sleep">${active?'✦':'·'}</b>`}</span></button>`;}).join('')+(!review&&t.type==='travel'?path(t.to,'glass-path','К площади голосов'):'');
 if(scene==='G03'&&!review&&t.type==='travel')return path(t.to,'bridge-path','К Мосту дружбы');
 return '';}
function path(to,cls,label){return `<button class="path-exit ${cls}" data-do="travel" data-to="${to}" aria-label="Перейти: ${esc(label)}"><span class="exit-glow"></span><span class="direction">${label}</span><span class="arrow">☝</span></button>`;}
function render(){renderWorld();if(game){missionConclusion.sync();prefetchVisuals();}}
function renderWorld(){if(!game)return;stage.dataset.garden="";stage.classList.remove('late-island','lantern-lesson');reviewNavigation.render(game);stage.classList.toggle('word-mission',!!game.courseLesson?.wordMission);stage.classList.remove('word-mission-result');stage.classList.toggle('teaching-word',game.task.type.endsWith('-learn'));stage.dataset.word=game.task.term||'';stage.classList.toggle('intro-lesson',!!game.courseLesson?.intro);stage.classList.toggle('studio',game.courseLesson?.design==='studio'&&!game.state.practice?.active);stage.classList.toggle('quiet',prefs.quiet);stage.classList.toggle('course-screen',!!game.state.practice?.active||[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson));if(game.state.orderedCourseSession||game.state.practice?.active||[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)){courseUI.render();markActionable();renderModal();return;}if(game.state.activeLesson===5){lessonFive.render();markActionable();renderModal();return;}if(game.state.activeLesson===4){lessonFour.render();markActionable();renderModal();return;}if(game.state.activeLesson===3){lessonThree.render();markActionable();renderModal();return;}if(game.state.activeLesson===2){lessonTwo.render();markActionable();renderModal();return;}const scene=review||game.task.event,t=game.task;stage.dataset.scene=scene;stage.dataset.step=review?'review-'+review:t.id;stage.classList.toggle('quiet',prefs.quiet);stage.classList.toggle('studying',!!study);const loc=game.locations.find(x=>x.id===scene);
 stage.classList.toggle('final-success',scene==='G24'&&!!game.state.finale?.feedback?.correct);stage.classList.toggle('rescued',!!game.state.rescued);stage.classList.toggle('bridge-crossed',!!game.state.bridgeCrossed);stage.dataset.kind=t.type;stage.dataset.term=t.term||'';stage.style.setProperty('--garden-gray',String(1-game.state.repairedWords.length/5));
 const art=scene==='G24'?'G13':scene;if($('background').getAttribute('src')!==`/IGRA-SCHOOL-WEB/art/${art}.png.webp`){$('background').src=`/IGRA-SCHOOL-WEB/art/${art}.png.webp`;} $('background').alt=loc.title;
 $('location-name').textContent=loc.title;$('chapter').textContent=review?'ОТКРЫТАЯ ЛОКАЦИЯ':scene==='G24'?'УРОК 1 · ФИНАЛ ПРИКЛЮЧЕНИЯ':scene==='G13'?'НЕФРИТОВАЯ КНИГА · МАСТЕРСКАЯ':scene==='G07'?'НЕФРИТОВАЯ КНИГА · ОЗЕРО':'СПАСТИ ИГРА-ЦЫПУ · '+scene;
 $('objective').textContent=review?'Ты уже помог этому месту':t.type==='story'||t.type==='travel'||scene==='G02'||scene==='G04'||scene==='G05'||scene==='G07'||scene==='G13'||scene==='G24'||t.type==='rescue'||t.type==='complete'||t.type==='deliver'?'':t.title;
 updateCast(scene);$('objects').innerHTML=objects(scene);$('context').innerHTML='';$('language').innerHTML='';$('action').innerHTML='';
 renderLinks(scene);renderCurrent(scene);markActionable();renderModal();
}
const handHint=`<span class="tap-hand" aria-hidden="true"><svg viewBox="0 0 64 76" fill="none"><path d="M24 38V12c0-9 13-9 13 0v23c2-7 11-6 12 1 5-4 12 0 11 6 4 1 5 5 3 12l-5 13c-2 5-7 7-14 7H32c-8 0-12-4-17-11L5 47c-5-8 4-14 10-8l9 10V38Z" fill="#fffbea" stroke="#a96135" stroke-width="3" stroke-linejoin="round"/><path d="M38 37v12m11-10v11m9-7v9" stroke="#e5b375" stroke-width="2.5" stroke-linecap="round"/><path d="M28 19v-8" stroke="white" stroke-width="3" stroke-linecap="round"/></svg></span>`;
function markActionable(){
 document.querySelectorAll('.action-cue').forEach(el=>el.classList.remove('action-cue'));document.querySelectorAll('.tap-hand').forEach(el=>el.remove());
 if(review)return;
 const t=game.task;
 const mark=selector=>{let handPlaced=false;document.querySelectorAll(selector).forEach(el=>{if(!el.disabled){el.classList.add('action-cue');if(!(stage.classList.contains('studio')||stage.classList.contains('learning-world'))||!handPlaced){el.insertAdjacentHTML('beforeend',handHint);handPlaced=true;}}});};
 if(game.state.orderedCourseSession||game.state.practice?.active||[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)){courseUI.cues(mark);return;}if(game.state.activeLesson===5){lessonFive.cues(mark);return;}if(game.state.activeLesson===4){lessonFour.cues(mark);return;}if(game.state.activeLesson===3){lessonThree.cues(mark);return;}if(game.state.activeLesson===2){lessonTwo.cues(mark);return;}
 if(t.event==='G07'){lake.cues(mark);return;}if(t.event==='G13'){workshop.cues(mark);return;}if(t.event==='G24'){finale.cues(mark);return;}
 if(game.state.lastFeedback){mark('[data-do="ack"]');return;}
 if(study){mark('#action .primary, #language .primary');return;}
 if(t.type==='story')mark(`[data-do="${t.object}"]`);
 else if(t.type==='travel')mark('[data-do="travel"]');
 else if(t.type==='discover')mark(`.blossom[data-id="${t.term}"]`);
 else if(t.type==='recognise')for(const id of t.choices)mark(`.blossom[data-id="${id}"]`);
 else if(t.type==='greeting-model')mark(`.npc[data-id="${t.recipient}"]`);
 else if(t.type==='deliver')mark(carried?'.npc':'[data-do="take"]');
 else if(t.event==='G04')bridge.cues(mark);
 else if(t.event==='G05')tower.cues(mark);
 else if(t.type==='rescue')mark('[data-do="tower-rescue"]');
 else if(t.type==='complete')mark('[data-do="result"]');
}
function updateCast(scene){const host=$('cast');if(host.dataset.scene!==scene){host.innerHTML=cast(scene);host.dataset.scene=scene;}else if(scene==='G03')for(const npc of host.querySelectorAll('.npc')){const id=npc.dataset.id,was=npc.classList.contains('awake'),awake=game.state.links.includes(id);npc.classList.toggle('awake',awake);npc.classList.toggle('ready',!review&&(game.task.type==='deliver'&&carried||game.task.type==='greeting-model'&&game.task.recipient===id));if(awake&&!was){npc.classList.add('respond');setTimeout(()=>npc.classList.remove('respond'),850);}}if(scene==='G07')lake.updateCast(host);if(scene==='G04')bridge.updateCast(host);if(scene==='G05')tower.updateCast(host);if(scene==='G01'){const c=host.querySelector('.chick-world');c?.classList.toggle('free',!!game.state.rescued);if(c&&game.state.rescued)c.querySelector('img').alt='Игра-цыпа спасён';if(game.state.rescued&&!host.querySelector('.rescue-team'))host.insertAdjacentHTML('beforeend',rescueTeam());}const lucy=host.querySelector('.lucy-world'),f=scene==='G07'?game.state.lake?.feedback:scene==='G13'?game.state.workshop?.feedback:scene==='G24'?game.state.finale?.feedback:game.state.lastFeedback;if(lucy){lucy.classList.toggle('reacting',!!f&&!review);if(f)lucy.querySelector('.reaction').src=`/IGRA-SCHOOL-WEB/hero/motion-cat-${f.correct?'4':'5'}.webp`;}}
function renderCurrent(scene){const t=game.task,s=game.state,f=s.lastFeedback;
 if(review){$('action').innerHTML=`<div class="object-action" style="left:50%">${primary('return-current','Вернуться к приключению')}${scene==='G04'&&s.bridgeCrossed&&!s.lake?.active&&!s.workshop?.active&&!s.finale?.active?secondary('bridge-replay','Повторить мост'):''}</div>`;if(study){if(study.kind==='word')showPlantStudy();else showGreetingStudy();}return;}
 if(scene==='G07'){$('context').innerHTML=lake.context();return;}if(scene==='G13'){$('context').innerHTML=workshop.context();return;}if(scene==='G24'){$('context').innerHTML=finale.context();return;}
 if(scene==='G05'){$('context').innerHTML=tower.context();return;}
 if(t.type==='rescue'){$('context').innerHTML=conversation('cat',t.text,'task-dialogue rescue-story');return;}
 if(t.type==='complete'&&s.rescued){$('context').innerHTML=conversation('chick','Ты спас меня! Наши приветствия вернули магию. Все друзья снова вместе!','task-dialogue rescue-story');$('action').innerHTML=`<div class="rescue-medal" aria-label="Награда за спасение">✦</div><div class="rescue-actions">${primary('result','Игра-цыпа спасён!')}</div>`;return;}
 if(scene==='G04'){
  if(f){$('context').innerHTML=`<section class="conversation bridge-feedback ${f.correct?'':'error'}"><div class="bridge-fb-speaker">${portrait('cat')}<strong>${f.correct?'Ещё часть моста!':'Запомни правильный ответ'}</strong><p>${f.correct?'Твои слова соединили берега.':'Не спеши. Сравни части и попробуй ещё раз.'}</p></div><div class="bridge-fb-answer">${term(f.term,true,false)}</div><div class="bridge-fb-actions">${speechButton(f.term)}${primary('ack',f.correct?'Дальше':'Попробовать снова')}</div></section>`;}
  else $('context').innerHTML=bridge.renderContext();return;
 }
 if(f){const isWord=f.term.startsWith('LEX');$('context').innerHTML=`<section class="conversation feedback-talk ${f.correct?'':'error'} ${isWord?'word-feedback':''} ${isWord&&['LEX-01','LEX-02'].includes(f.term)?'feedback-right':''}"><div class="speaker">${portrait('cat')}<strong>${f.correct?'Люси радуется':'Люси рядом'}</strong></div><h2>${f.correct?(scene==='G02'?'Цветок стал цветным!':'Герой узнал приветствие'):'Запомни правильный ответ'}</h2>${term(f.term)}<p>${f.correct?(scene==='G02'?'Верно! Ты вернул цветку краски.':'Приветствие вернуло герою голос!'):'Посмотри на слово, пиньинь и перевод. Затем попробуй ещё раз.'}</p>${primary('ack',f.correct?'Дальше':'Попробовать снова')}</section>`;return;}
 if(t.type==='story'){$('context').innerHTML=conversation(t.speaker||'cat',t.text,'gate-talk',t.object==='promise'?primary('promise','Помочь Игра-цыпе'):'');return;}
 if(t.type==='travel'){$('context').innerHTML=conversation('cat',t.text,scene==='G01'?'gate-talk':'task-dialogue');return;}
 if(scene==='G02'){
  if(study){showPlantStudy();return;}
  $('context').innerHTML=conversation('cat',t.text,'task-dialogue');return;
 }
 if(t.type==='greeting-model'){
  $('context').innerHTML=conversation(t.speaker||'cat',t.text,'voice-talk');
  if(study?.kind==='greeting')showGreetingStudy();return;
 }
 if(t.type==='deliver'){
  $('language').innerHTML=`<div class="speech-orb ${carried?'carried':''}"><button data-do="take" aria-label="Взять светящуюся реплику"><span class="small-caption">${carried?'ВЫБЕРИ АДРЕСАТА':'ПРИВЕТСТВИЕ ИЩЕТ ГОЛОС'}</span>${term(t.term,false,false)}<span class="take">${carried?'Выбери героя':'Взять приветствие'}</span></button></div>`;
  $('context').innerHTML=conversation('cat',carried?'Теперь нажми на героя, которому подходит приветствие.':t.text,'task-dialogue');return;
 }
 if(t.type==='complete'){$('context').innerHTML=conversation('cat','Три приветствия нашли своих героев. Дорога к мосту появилась!','voice-talk',primary('result','Увидеть результат'));}
}
function showPlantStudy(){const id=study.id,n=plants.find(x=>x.id===id),right=n.x<40,known=game.state.learned.includes(id);$('context').innerHTML=`<section class="conversation plant-talk ${right?'right':''}"><div class="speaker">${portrait('cat')}<strong>Секрет говорящего цветка</strong></div>${img(`/IGRA-SCHOOL-WEB/hero/meaning-${Number(id.slice(-2))-1}.webp`,'Иллюстрация значения слова','meaning-art')}<p>${esc(explanations[id])}</p><p class="note">${esc(game.terms[id].ru)}</p>${speechButton(id)}</section>`;$('action').innerHTML=`<div class="object-action" style="left:${n.x}%">${primary(known||review?'close-study':'learn-word',known||review?'Снова в сад':'Запомнить слово')}</div>`;}
function showGreetingStudy(){if(study?.review)$('action').innerHTML='';const t=study?.review?{term:study.id,recipient:study.recipient}:game.task;stage.dataset.term=t.term;const speaker=t.recipient==='teacher'?'turtle':t.recipient==='friend'?'rabbit':'turtle';$('language').innerHTML=`<section class="speech-orb"><span class="small-caption">${esc(t.recipient==='class'?'УЧИТЕЛЬ — КЛАССУ':t.recipient==='teacher'?'УЧЕНИК — УЧИТЕЛЮ':'ДРУГ — ДРУГУ')}</span>${term(t.term,false)}<span class="ru">${esc(game.terms[t.term].ru.split(' / ')[0])}</span><div style="margin-top:13px">${primary(study?.review?'close-study':'learn-greeting',study?.review?'Снова на площадь':'Запомнить')}</div></section>`;$('context').innerHTML=conversation(speaker,t.recipient==='friend'?'Вот как можно поздороваться с одним другом.':t.recipient==='teacher'?'Так ученик приветствует учителя.':'Так учитель обращается сразу ко всему классу.','model-explainer');}
function renderLinks(scene){const s=game.state;let svg='';if(scene==='G02'){for(const id of s.repairedWords){const p=plants.find(x=>x.id===id);svg+=`<ellipse class="light-ring" cx="${p.x*12.8}" cy="${p.y*7.2+20}" rx="78" ry="15"/>`;}if(s.repairedWords.length===5)svg+='<path class="magic-link" d="M210 600 Q700 650 1160 385"/>';}
 if(scene==='G03')for(const id of s.links){const [x,y]={friend:[398,510],class:[730,515],teacher:[1075,510]}[id];svg+=`<path class="magic-link" d="M${x} ${y} Q760 420 760 275"/>`;}
 $('links').innerHTML=svg;}
function modalBox(title,body,buttons=''){return `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><h2 id="modal-title">${title}</h2>${body}<div class="buttons">${buttons||secondary('close-modal','Вернуться в мир')}</div></section>`;}
function renderModal(){let html='';const s=game.state;
 if(modal==='settings')html=modalBox('Настройки приключения',`<div class="setting"><span>Мягкие звуки предметов</span>${secondary('effects',prefs.effects?'Включены':'Выключены')}</div><div class="setting"><span>Движение мира</span>${secondary('motion',prefs.quiet?'Уменьшено':'Плавное')}</div><p>Музыка выключена.</p><div class="setting"><span>Озвучка слов</span>${secondary('speech',prefs.speech?'Включена':'Выключена')}</div><p>В озере звучат записи диктора Chen Wang; во втором уроке — Yue Tan и Chen Wang из <a href="https://github.com/hugolpz/audio-cmn" target="_blank" rel="noreferrer">audio-cmn</a> (CC-by-sa, версия в источнике не указана; файлы без изменений). В уроках 4–5 фонетика звучит в записях Chinese Language Institute, громкость выровнена. В уроках 4–5 слова и фразы озвучены нейронным голосом Xiaoxiao; Пик — голосом Yunxi. В более ранних сценах сохранена прежняя озвучка. Отдельная проверка преподавателем ещё не проведена.</p><p class="muted">Векторные иероглифы: <a href="https://github.com/chanind/hanzi-writer-data" target="_blank" rel="noreferrer">Hanzi Writer Data / Make Me a Hanzi</a>, Arphic Technology, Arphic Public License. Контуры сгруппированы в игровые части.</p><p class="muted">Озвучка пока не является проверенным образцом произношения. Эта версия имеет отдельное сохранение.</p>`);
 if(modal==='practice'&&s.practice?.required&&s.practice.active){html=modalBox('Печать урока',`<p>Письмо и игровые дорожки входят в основной маршрут. Закончи этот этап, чтобы продолжить приключение. Карта позволяет сделать перерыв — твоё место сохранится.</p>`);}
 if(modal==='practice'&&!(s.practice?.required&&s.practice.active)){html=modalBox('Игры и письмо · урок '+(s.activeLesson||1),`<p>Выбери тренировку. Твоё место в приключении сохранено.</p>${s.activeLesson===2?'':'<div class="practice-modes"><button class="primary" data-do="practice-open" data-mode="race">🏁 Гонка слов</button><button class="primary" data-do="practice-open" data-mode="maze">✦ Лабиринт слов</button></div>'}<h3>Пишем основные слова урока</h3><div class="practice-words">${game.practiceCatalog.map(w=>`<button data-do="practice-open" data-mode="writing" data-word="${esc(w.id)}"><b lang="zh">${esc(w.hanzi)}</b><span>${esc(w.pinyin)}</span><small>${esc(w.ru)}</small>${w.written?'<em>✓ '+(w.assisted?'С опорой':'Написано')+'</em>':''}</button>`).join('')}</div>`);}
 if(modal==='book'&&!s.practice?.active&&s.activeLesson===2){html=modalBox('Книга открытий · урок 2',lessonTwo.notebook());}
 if(modal==='book'&&!s.practice?.active&&![2,3,4,5,6,7,8,9,10,11,12,13,14,15].includes(s.activeLesson)){const ids=[...new Set([...s.learned,...s.greetings,...s.journal])];html=modalBox('Книга открытий',`${ids.length?`<div class="word-list">${ids.map(id=>`<div class="notebook-entry">${term(id)}</div>`).join('')}</div>`:'<p>Первые слова ждут тебя в оранжерее.</p>'}${s.artifacts?.includes('bridge-jade-seal')?'<h3>Коллекция приключения</h3><div class="collected-seal"><span class="jade-seal">✦</span><b>Кубок дружбы</b></div>':''}${s.artifacts?.includes('chick-rescue')?`<div class="collected-seal collected-rescue">${hero('chick','4','Игра-цыпа спасён')}<b>Спасение Игра-цыпы</b></div>`:''}${s.lake?.known.length?`<h3>Знаки озера</h3><p class="muted">Практика на слух. Диктор Chen Wang · audio-cmn · CC-by-sa.</p><div class="phonetic-notebook">${[...s.lake.known,...s.lake.tones.map(n=>'FIN-01-T'+n)].map(id=>`<span><b>${esc(game.phonetics[id].pinyin)}</b><small>${esc(game.phonetics[id].label)}</small></span>`).join('')}</div>`:''}${s.artifacts?.includes('lake-seal')?'<div class="collected-seal"><span class="jade-seal">✦</span><b>Кубок озера</b></div>':''}${s.artifacts?.includes('workshop-seal')?'<div class="collected-seal"><span class="jade-seal">✦</span><b>Кубок мастерской</b></div>':''}${s.artifacts?.includes('jade-book-awakened')?'<div class="collected-seal"><span class="storybook-reward"><img src="/IGRA-SCHOOL-WEB/lesson01/reward-page.png.webp" alt="Ожившая страница Нефритовой книги"></span><b>Ожившая страница Нефритовой книги</b></div>':''}<h3>Приветствия: трудные места (${s.mistakes.length})</h3><div class="word-list">${s.mistakes.map(m=>`<div class="notebook-entry"><small>${m.resolved?'Исправлено':'Попробуем ещё'}</small>${term(m.expectedContent)}</div>`).join('')}</div>${s.lake?.mistakes.length?`<h3>Озеро: трудные знаки</h3><div class="phonetic-notebook">${[...new Set(s.lake.mistakes.map(m=>m.expected))].map(id=>`<span><b>${esc(game.phonetics[id].pinyin)}</b><small>${s.lake.mistakes.filter(m=>m.expected===id).every(m=>s.lake.reviewDone.includes(m.round))?'Повторено':'Повторим в финале'}</small></span>`).join('')}</div>`:''}<p class="muted">Сизова, 5 класс, 2019. PDF 13–18 / печатные 2–7. Первая попытка сохраняется отдельно от исправления.</p>`);}
 if(modal==='book'&&(s.orderedCourseSession||s.practice?.active||[6,7,8,9,10,11,12,13,14,15].includes(s.activeLesson))){html=modalBox('Книга открытий · урок '+s.activeLesson,courseUI.notebook());}
 if(modal==='book'&&!s.practice?.active&&s.activeLesson===5){html=modalBox('Книга открытий · урок 5',lessonFive.notebook());}
 if(modal==='book'&&!s.practice?.active&&s.activeLesson===4){html=modalBox('Книга открытий · урок 4',lessonFour.notebook());}
 if(modal==='book'&&!s.practice?.active&&s.activeLesson===3){html=modalBox('Книга открытий · урок 3',lessonThree.notebook());}
 if(modal==='map')html=routeMap(game,esc);
 if(modal==='result')html=modalBox('Игра-цыпа спасён!',`<img class="result-cup" src="/IGRA-SCHOOL-WEB/lesson01/friendship-cup.webp" alt="Золотой кубок дружбы с нефритовым кристаллом"><p>Поздравляем! Ты помог друзьям и спас Игра-цыпу!</p><p class="rescue-errors">Ошибок: ${s.mistakes.length}</p>`,secondary('restart','Пройти миссию снова')+primary('lake-start','Дальше к приключениям'));

 if(modal==='save')html=modalBox('Сохранение приключения',`<p>${pending||game.save?.status==='unsaved'?'Прогресс пока не сохранён. Не закрывай эту вкладку. Нажми «Повторить сохранение»: результат не будет начислен дважды.':'Твоё место в уроке и выполненные задания сохранены на этом устройстве.'}</p>`,(pending||game.save?.status==='unsaved'?primary('retry','Повторить сохранение'):'')+secondary('close-modal','Вернуться в мир'));
 if(modal==='result')html=html.replace('class="modal"','class="modal completion"');
 $('islands-home').hidden=modal==='map';
 const overlay=$('overlay');if(overlay.dataset.html!==html){overlay.innerHTML=html;overlay.dataset.html=html;if(html)requestAnimationFrame(()=>overlay.querySelector('button:not(:disabled)')?.focus({preventScroll:true}));}
}
function focusWorld(){if(!keyboardMode)return;const target=game.task.event==='G04'?'.action-cue':game.task.type==='travel'?'.path-exit':game.task.type==='story'&&game.task.object==='gate'?'.gate-object':game.task.type==='story'&&game.task.object==='chick'?'.chick-call':game.task.type==='discover'?`.blossom[data-id="${game.task.term}"]`:'#action button, #language button';document.querySelector(target)?.focus({preventScroll:true});}
async function openIslands(){
 if(pending){notice('Дождись сохранения. Если связь потеряна, нажми на индикатор в углу.');return;}
 // Leave the isolated developer preview before reading real lesson progress.
 if(game.devReview?.active){await reviewNavigate(null);if(game.devReview?.active)return;}
 stopSpeech();clearTimeout(travelTimer);stage.classList.remove('traveling','busy-world','jump-flight','launch-flight');$('transition').replaceChildren();
 modal='map';renderModal();
}
const childMenu=createChildMenu({game:()=>game,overlay:$('overlay'),esc,play:playRecording,send,close:()=>{modal=null;renderModal();}});
stage.addEventListener('click',async e=>{const b=e.target.closest('[data-do]');if(!b||b.disabled||busy||!game)return;const a=b.dataset.do,id=b.dataset.id,t=game.task;
 if(await childMenu.click(a,b)){return;}
 if(a==='mission-continue'){await missionConclusion.proceed();return;}
 if(a==='map'){await openIslands();return;}
 if(stage.classList.contains('traveling')||stage.classList.contains('jump-flight')||stage.classList.contains('launch-flight'))return;
 if(a==='listen'){e.stopPropagation();await speak(id,b);return;}
 if(a==='retry'){if(pending)await transmit();else await retrySave();return;}
 if(a==='save-info'){modal='save';renderModal();return;}
 if(pending){notice('Сначала повтори сохранение — нажми на индикатор в углу.');return;}
 if(a==='full'){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{notice('Можно развернуть окно браузера вручную.');}return;}
 if(['book','settings'].includes(a)){modal=a;sound();renderModal();return;}
 if(a==='close-modal'){stopSpeech();modal=null;renderModal();return;}
 if(a==='effects'||a==='motion'||a==='speech'){if(a==='speech'){prefs.speech=!prefs.speech;if(!prefs.speech)stopSpeech();}else if(a==='effects')prefs.effects=!prefs.effects;else prefs.quiet=!prefs.quiet;localStorage.setItem('igra-journey-v2-prefs',JSON.stringify(prefs));if([6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)&&game.task.type==='c-write'){stage.classList.toggle('quiet',prefs.quiet);renderModal();}else render();return;}
 if(a==='resume-route'){stopSpeech();modal=null;review=null;study=null;help=false;carried=false;beginTravel(t.event);render();return;}
 if(a==='practice-menu'){modal='practice';renderModal();return;}
 if(a==='practice-open'){await send({type:a,mode:b.dataset.mode,word:b.dataset.word});return;}
 if(a==='practice-close'){await send({type:a});return;}
 if(a==='course-open'){if(game.devReview?.available){await reviewNavigate(0,Number(b.dataset.lesson));return;}await send({type:'course-lesson',lesson:Number(b.dataset.lesson)});return;}
 if(a==='visit'){if(!game.state.visits.includes(id))return;review=id;modal=null;study=null;help=false;carried=false;beginTravel(id);render();return;}
 if(a==='return-current'){review=null;study=null;beginTravel(t.event);render();return;}
 if(a==='restart'){await send({type:'restart'});return;}
 if(a==='result'){modal='result';renderModal();return;}
 if(a==='close-study'){stopSpeech();study=null;render();return;}
 if(a==='help'){help=!help;sound();render();return;}
 if(a==='ack'){await send({type:'ack-feedback'});if(game.task.type==='complete'&&!game.state.lastFeedback){modal='result';renderModal();}return;}
 if(game.state.orderedCourseSession||game.state.practice?.active||[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)){await courseUI.click(a,b);return;}
 if(await lessonFive.click(a,b))return;
 if(game.state.activeLesson===5)return;
 if(await lessonFour.click(a,b))return;
 if(game.state.activeLesson===4)return;
 if(await lessonThree.click(a,b))return;
 if(game.state.activeLesson===3)return;
 if(await lessonTwo.click(a,b))return;
 if(game.state.activeLesson===2)return;
 if(await bridge.click(a,b))return;
 if(await tower.click(a,b))return;
 if(await finale.click(a,b))return;
 if(await workshop.click(a,b))return;
 if(await lake.click(a,b))return;
 if(game.state.lastFeedback&&!review)return;
 if(a==='gate'){if(review){notice(game.state.rescued?'Игра-цыпа уже с друзьями!':'Цыпа пока ждёт помощи за воротами.');return;}if(t.type==='story'&&t.object==='gate')await send({type:'interact',object:'gate'});return;}
 if(a==='chick'&&t.type==='story'&&t.object==='chick'){await send({type:'interact',object:'chick'});return;}
 if(a==='promise'){await send({type:'interact',object:'promise'});return;}
 if(a==='travel'){await send({type:'travel',to:b.dataset.to});return;}
 if(a==='plant'){
  if(!review&&t.type==='recognise'&&t.choices.includes(id)){await send({type:'choose-word',term:id});return;}
  study={id,kind:'word'};sound();render();return;
 }
 if(a==='learn-word'){await send({type:'discover',term:study.id});return;}
 if(a==='npc'){
  if(review){const known={friend:'PHR-01',teacher:'PHR-03',class:'PHR-04'}[id];if(!game.state.greetings.includes(known)){notice('Сначала познакомься с приветствием по ходу приключения.');return;}study={kind:'greeting',id:known,recipient:id,review:true};sound();render();return;}
  if(t.type==='greeting-model'){if(t.recipient!==id){notice('Сначала подойди к герою со светящимся кругом.');return;}study={id:t.term,kind:'greeting'};sound();render();return;}
  if(t.type==='deliver'){if(!carried){notice('Сначала нажми на свиток с приветствием слева.');return;}await send({type:'deliver',recipient:id});return;}
 }
 if(a==='learn-greeting'){await send({type:'learn-greeting',term:t.term});return;}
 if(a==='take'){carried=true;sound();render();return;}
});
addEventListener('pagehide',stopSpeech);
addEventListener('keydown',e=>{if(childMenu.keydown(e))return;const panel=$('overlay').firstElementChild;if(e.key==='Escape'){if(childMenu.close())return;if(modal){modal=null;renderModal();}else if(study){study=null;render();}return;}if(e.key==='Tab'&&panel){const all=[...(!$('islands-home').hidden?[$('islands-home')]:[]),...panel.querySelectorAll('button:not(:disabled),a[href],select:not(:disabled),input:not(:disabled)')];if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===all.at(-1)){e.preventDefault();all[0].focus();}}});
async function boot(){try{const response=await fetch('/api/journey');if(!response.ok)throw Error('Нет соединения');game=await response.json();await prepareVisuals(game);$('pollen').innerHTML=Array.from({length:13},(_,i)=>`<i class="mote" style="left:${8+i*29%86}%;top:${21+i*19%63}%;animation-delay:-${i*.8}s"></i>`).join('')+'<i class="petal" style="left:20%;top:4%"></i><i class="petal" style="left:77%;top:9%;animation-delay:-8s"></i>';if(!game.devReview?.active&&!game.state.orderedCourseSession&&game.state.lesson01AdventureCompleted&&![2,3,4,5,6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson))modal='map';if(globalThis.igraStartOnMap)modal='map';render();$('boot').hidden=true;showSaveStatus();if(globalThis.igraStartOnMap)globalThis.IgraDevice?.speakWelcome?.(document.querySelector('.map-welcome p')?.innerText||'Добро пожаловать!');try{const saved=JSON.parse(sessionStorage.getItem('igra-journey-v2-pending'));if(saved){pending=saved;await transmit();}}catch{}focusWorld();}catch(e){console.error('IGRA boot',e);$('boot').innerHTML=`<div>Не удалось открыть мир.<br><button class="primary" id="retry-boot">Попробовать ещё раз</button></div>`;$('retry-boot').onclick=boot;}}
async function reviewNavigate(index,lesson=game.devReview.lesson){
 if(busy||pending||!game.devReview?.available)return;
 if(index===null&&game.devReview.practice){await send({type:'practice-close'});return;}
 busy=true;stopSpeech();clearTimeout(travelTimer);stage.classList.remove('traveling','busy-world','jump-flight','launch-flight');$('transition').replaceChildren();
 try{
  const response=await fetch('/api/journey/review',{signal:AbortSignal.timeout(12000),method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({requestId:crypto.randomUUID().replaceAll('-','_'),revision:game.state.revision,action:index===null?{type:'exit'}:{type:'seek',index,lesson,context:lesson===game.devReview.lesson?game.devReview.context:undefined}})}),p=await response.json();
  if(!response.ok){if(response.status===409&&p.state){game=p;notice(p.error);}else throw Error(p.error);}
  else{await prepareVisuals(p);game=p;}
  modal=null;review=null;study=null;render();showSaveStatus();
 }catch(e){notice(e.message||'Не удалось открыть сцену. Попробуй ещё раз.');}
 finally{busy=false;}
}
const reviewNavigation=createReviewNavigation({stage,esc,navigate:reviewNavigate});
const bridge=createBridgeUI({game:()=>game,review:()=>review,render,esc,hero,term,primary,secondary,conversation,catWorld,send,sound,notice});
const tower=createTowerUI({game:()=>game,review:()=>review,render,esc,hero,term,primary,secondary,conversation,catWorld,speechButton,portrait,send,sound,notice});
const finale=createFinaleUI({game:()=>game,review:()=>review,hero,catWorld,conversation,portrait,primary,secondary,esc,term,speechButton,send,playRecording});
const workshop=createWorkshopUI({game:()=>game,review:()=>review,hero,catWorld,conversation,portrait,primary,secondary,esc,term,speechButton,send});
const missionConclusion=createMissionConclusion({stage,game:()=>game,send,esc});
const lessonTwo=createLessonTwoUI({game:()=>game,canSend:()=>!busy&&!pending,esc,send,playRecording,primary,secondary,stage,background:$('background'),title:$('location-name'),chapter:$('chapter'),objective:$('objective'),cast:$('cast'),objects:$('objects'),context:$('context'),language:$('language'),action:$('action'),links:$('links')});
const lessonThree=createLessonThreeUI({game:()=>game,canSend:()=>!busy&&!pending,esc,send,playRecording,primary,secondary,stage,background:$('background'),title:$('location-name'),chapter:$('chapter'),objective:$('objective'),cast:$('cast'),objects:$('objects'),context:$('context'),language:$('language'),action:$('action'),links:$('links')});
const lessonFour=createLessonFourUI({game:()=>game,canSend:()=>!busy&&!pending,esc,send,playRecording,primary,secondary,stage,background:$('background'),title:$('location-name'),chapter:$('chapter'),objective:$('objective'),cast:$('cast'),objects:$('objects'),context:$('context'),language:$('language'),action:$('action'),links:$('links')});
const lessonFive=createLessonFiveUI({game:()=>game,canSend:()=>!busy&&!pending,esc,send,playRecording,primary,secondary,stage,background:$('background'),title:$('location-name'),chapter:$('chapter'),objective:$('objective'),cast:$('cast'),objects:$('objects'),context:$('context'),language:$('language'),action:$('action'),links:$('links')});
const lake=createLakeUI({game:()=>game,review:()=>review,render,esc,hero,catWorld,conversation,portrait,primary,secondary,send,sound,playRecording});
const courseUI=createCourseUI({render,effectsEnabled:()=>prefs.effects,game:()=>game,canSend:()=>!busy&&!pending,esc,send,playRecording,primary,secondary,stage,background:$('background'),title:$('location-name'),chapter:$('chapter'),objective:$('objective'),cast:$('cast'),objects:$('objects'),context:$('context'),language:$('language'),action:$('action'),links:$('links')});
boot();
