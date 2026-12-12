import {vocabularyCutout} from './vocabulary-cutouts.js';
import {schoolMeaning,schoolStory} from './school-fox-ui.js';
import {lateMeaning,lateStory} from './late-dec6-ui.js';
import {shopStory} from './shop-story-ui.js';
import {birthdayWordArt,birthdayStory} from './birthday-ui.js';
import {shopArt} from './shop-art.js';
import {shopWordMeaning} from './shop-word-meaning.js';
import {shopTeaching} from './shop-teaching.js';
import {clubStory} from './club-story-ui.js';
import {sceneArt} from './scene-quest-art.js';
import {heroArt,missionObject} from './mission-scenes.js';
import {semanticScene} from './semantic-scenes.js';
import {strokeSchool} from './stroke-school-ui.js';
import {systemObject} from './system-visuals.js';
import {magicThemes} from './magic-themes.js';
import {activityCover} from './activity-covers.js';
import {renderSceneLesson} from './scene-quest-ui.js';
import {sportsNumbers} from './sports-numbers.js';
const img=(src,alt='')=>`<img src="${src}" alt="${alt}">`;
export function meaningArt(n,terms,id,esc){
 const cutout=vocabularyCutout(n,id,terms,esc);if(cutout)return cutout;
 if(n===5){const school=schoolMeaning(id,terms,esc);if(school)return school;}
 const late=lateMeaning(n,id,terms,esc);if(late)return late;
 if(n===9&&birthdayWordArt(id,esc))return birthdayWordArt(id,esc);
 if(n===8&&shopWordMeaning(id,esc))return shopWordMeaning(id,esc);
 if(n===8&&shopArt(id,esc))return `<figure class="meaning-scene"><div class="meaning-art">${shopArt(id,esc)}</div><figcaption>${esc(terms[id]?.ru||'')}</figcaption></figure>`;
 if(n===7&&['dad','goodfriend'].includes(id))return `<figure class="meaning-scene"><div class="meaning-art">${sceneArt(id==='dad'?'clubDad':'rabbit',esc)}</div><figcaption>${esc(terms[id].ru)}</figcaption></figure>`;
 const th=magicThemes[n],t=terms[id]||{},h=t.hanzi;const semantic=semanticScene(n,t,esc);if(semantic)return semantic;
 const figure=(body,caption=t.ru)=>`<figure class="meaning-scene"><div class="meaning-art">${body}</div><figcaption>${esc(caption||'')}</figcaption></figure>`;
 const hero=img(th.hero,'Герой'),friend=img('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Друг');
 if(['早上好','晚上好'].includes(h))return figure(img('/IGRA-SCHOOL-WEB/scene-art/greeting-'+(h==='早上好'?'morning':'evening')+'-v1.png.webp',h==='早上好'?'Друзья здороваются утром: восходит солнце':'Друзья здороваются вечером: луна и фонарики'),t.ru);
 if(n===1){
  if(h==='你')return figure(`<div class="meaning-speaker">${hero}<b>Я говорю тебе</b></div><span class="meaning-arrow">➜</span>${friend}`,'ты — обращаюсь к другу');
  if(h==='们')return figure(`<div class="meaning-one">${friend}<b>ты</b></div><span class="meaning-arrow">➜</span><div class="meaning-many">${friend}${hero}${img('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp')}<b>вы — несколько друзей</b></div>`,'Обращаемся сразу к нескольким друзьям');
  if(h==='好')return figure(img('/IGRA-SCHOOL-WEB/scene-art/friends-thumbs-up-v1.png.webp','Цыпа и кролик показывают большие пальцы вверх'),'Хорошо!');
  if(['你好','你们好','老师好','同学们好'].includes(h)){const teacher=img('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp','Учитель Тими'),group=`<div class="meaning-greeting-group">${friend}${hero}${teacher}</div>`;return figure(`<div class="meaning-greeting-speaker">${h==='同学们好'?teacher:hero}</div><span class="meaning-arrow">➜</span>${h==='老师好'?teacher:h==='你好'?friend:group}`,t.ru);}
  if(h==='老师')return figure(img('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp','Учитель Тими'),'Учитель Тими');
  if(h==='同学')return figure(`${hero}${friend}<div class="meaning-school-desk">${img('/IGRA-SCHOOL-WEB/scene-art/school-desk-v1.png.webp','Парта с двумя раскрытыми тетрадями')}</div>`,'одноклассники — учатся вместе');
 }
 if(n===10){
  if(['cake','rice','pizza','chocolate'].includes(id))return figure(img('/IGRA-SCHOOL-WEB/lesson10/'+id+'.webp',t.ru));
  if(['glad','eat','hot','listen'].includes(id))return figure(img('/IGRA-SCHOOL-WEB/lesson10/'+({glad:'lumi-happy',eat:'lumi-eating',hot:'lumi-hot',listen:'mika-listening'}[id])+'.webp',t.ru));
  if(id==='today')return figure('<div class="meaning-calendar"><small>Наш праздник</small><strong>Сегодня</strong><b>●</b></div>');
  if(id==='very')return figure(`<div>${img('/IGRA-SCHOOL-WEB/lesson10/lumi-happy.webp')}<b>рад</b></div><span class="meaning-arrow">➜</span><div class="meaning-very">${img('/IGRA-SCHOOL-WEB/lesson10/lumi-happy.webp')}<b>очень рад! ✦ ✦ ✦</b></div>`);
  if(['with','together','everyone'].includes(id))return figure(`${img('/IGRA-SCHOOL-WEB/lesson10/lumi.webp')}${hero}${id==='everyone'?friend:''}<b class="meaning-group-caption">${id==='with'?'Луми с Микой':id==='together'?'делаем вместе':'все друзья'}</b>`);
  if(id==='music')return figure('<div class="meaning-music">♫<i>♪</i><b>♬</b></div>');
  if(id==='love')return figure(`${hero}<span class="meaning-heart">♥</span>${img('/IGRA-SCHOOL-WEB/lesson10/lumi.webp')}`);
  if(id==='new')return figure(img('/IGRA-SCHOOL-WEB/lesson10/new-ball-dec10.webp','Новый мяч только что достали из подарочной упаковки'),'Новый — им ещё не играли');
 }
 if(['我','你'].includes(h))return figure(`<div class="meaning-speaker">${hero}<b>${h==='我'?'говорю о себе':'говорю тебе'}</b></div><span class="meaning-arrow">${h==='我'?'↶':'➜'}</span>${h==='我'?'':friend}`,t.ru);
 if(['他','她'].includes(h))return figure(`<div class="meaning-conversation"><div>${img('/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp','Я рассказываю')}${img('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp','Собеседник слушает')}</div><b>Я рассказываю другу ${h==='她'?'о ней':'о нём'}</b></div><span class="meaning-arrow">➜</span>${img(h==='她'?'/IGRA-SCHOOL-WEB/lesson02/mary-0.webp':'/IGRA-SCHOOL-WEB/lesson02/zhenya-0.webp',h==='她'?'Она':'Он')}`,t.ru);
 if(h==='吗')return figure(`${hero}<span class="meaning-question">?</span>${friend}`,'Превращаем сообщение в вопрос');
 if(['多大','岁'].includes(h))return figure(`${hero}<div class="meaning-calendar"><small>Возраст</small><strong>${h==='岁'?'8':'?'}</strong><b>лет</b></div>`);
 if(n===14&&['familyCount','human','animalCount'].includes(id))return figure((id==='animalCount'?img('/IGRA-SCHOOL-WEB/lesson14/pets.png.webp'):hero+friend)+`<span class="meaning-counter">${id==='animalCount'?'считаем животных':id==='familyCount'?'считаем родных в семье':'считаем людей'}</span>`);
 if(n===14&&['haveDog','haveCat','still'].includes(id))return figure(`<div class="meaning-photo focus-${id==='haveDog'?'dog':'cat'}">${img('/IGRA-SCHOOL-WEB/lesson14/pets.png.webp')}<i class="meaning-focus"></i>${id==='still'?'<b>＋</b>':''}</div>`,id==='still'?'Есть собака, а ещё — кошка':t.ru);
 if(n===14&&['mom','brother','dog','catPet','big','small','it','beautiful','still'].includes(id)){
  const family=['mom','brother'].includes(id),focus=id==='mom'?'mother':id==='brother'?'brother':['catPet','small','still'].includes(id)?'cat':'dog';
  return figure(`<div class="meaning-photo focus-${focus}">${img(family?'/IGRA-SCHOOL-WEB/lesson14/family-koala-dec10.webp':'/IGRA-SCHOOL-WEB/lesson14/pets.png.webp',t.ru)}<i class="meaning-focus"></i>${id==='beautiful'?'<b>♥ ✦</b>':''}</div>`);
 }
 if(n===15&&['like','but','theyPets'].includes(id))return figure(`${hero}<span class="meaning-heart">${id==='but'?'↔':'♥'}</span>${img('/IGRA-SCHOOL-WEB/lesson14/pets.png.webp')}`,id==='but'?'Мне нравятся собаки, а брату — кошки':id==='theyPets'?'Они — рассказываем о питомцах':'Мне нравятся питомцы');
 if(n===4&&['school','head'].includes(id))return figure(id==='school'?img('/IGRA-SCHOOL-WEB/lesson04/story-school-restored.webp','Школа'):img('/IGRA-SCHOOL-WEB/lesson04/fox.webp','Руководитель школы'),id==='head'?'глава — руководит школой':'школа');
 return systemObject({lesson:{number:n,theme:{...th,friend:'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp'}},terms},id,esc);
}
import {ownershipTeaching,illustratedNumbers} from './property-dec8.js';
export function renderAdventure(t,n,terms,esc,label,listen,state={}){
 const school=schoolStory(t,terms,esc,label,listen);if(school)return school;
 const owned=ownershipTeaching(t,terms,esc,label,listen);if(owned)return owned;
 const numbers=illustratedNumbers(t,n,terms,esc,listen);if(numbers)return numbers;
 const late=lateStory(t,n,terms,esc,listen);if(late)return late;
 const birthday=birthdayStory(t,terms,esc,listen);if(birthday)return birthday;
 const shopModel=shopTeaching(t,terms,esc,listen);if(shopModel)return shopModel;
 const club=clubStory(t,terms,esc,listen,()=>meaningArt(n,terms,t.term,esc));if(club)return club;
 const shop=shopStory(t,esc,state);if(shop)return shop;
 const a=t.adventureScene;
 if(t.celebrationArt)return `<section class="adv-story adv-win sports-celebration"><div class="adv-story-copy"><h2>${esc(a.title)}</h2><p>${esc(t.text)}</p><div class="adv-goal">${esc(a.goal)}</div></div><img class="sports-celebration-team" src="${t.celebrationArt}" alt="Счастливые спортсмены с тренером вместе поднимают кубок"></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next)}</button></div>`;
 if(t.sceneLesson)return renderSceneLesson(t,terms,esc,listen);
 if(t.sportsNumberIntro)return sportsNumbers(t,terms,esc,listen);
 if(t.numberIntro)return `<section class="adv-number-school basic-numbers"><h2>${esc(t.title||'Числа помогают друзьям')}</h2><p>${esc(t.text)}</p><div>${t.model.map(id=>`<article><strong class="number-digit">${esc(terms[id].ru)}</strong><span lang="zh">${esc(terms[id].hanzi)}</span><span class="number-pinyin">${esc(terms[id].pinyin)}</span><div class="adv-number-blocks">${Array.from({length:Number(id.slice(1))},()=>'<i></i>').join('')}</div>${listen(id)}</article>`).join('')}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Попробуем посчитать')}</button></div>`;
 if(t.numberPanel)return `<section class="adv-number-school"><h2>Мастерская десятков и единиц</h2><p>${esc(t.text)}</p><div>${t.model.map(id=>`<article><strong>${esc(terms[id].ru)}</strong><span lang="zh">${esc(terms[id].hanzi)}</span><small class="number-pinyin">${esc(terms[id].pinyin)}</small><div class="adv-number-blocks">${Array.from({length:Math.floor(+terms[id].ru/10)},()=>'<b>10</b>').join('')}${Array.from({length:+terms[id].ru%10},()=>'<i>1</i>').join('')}</div>${listen(id)}</article>`).join('')}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next)}</button></div>`;
 if(a?.phase==='strokes')return strokeSchool(n,t,esc,listen);
 if(t.meaning){return `<section class="adv-word"><div class="adv-word-stage">${meaningArt(n,terms,t.term,esc)}</div><div class="adv-word-label"><small>ПОСМОТРИ · ПОСЛУШАЙ · ЗАПОМНИ</small>${label(t.term,true)}${listen(t.term)}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Теперь узнаем написание →')}</button></div>`;}
 if(t.soundPanel){
  const families=t.soundFamilies||[{base:'Слог',terms:t.model}],curves=['M12 26H128','M12 46L128 10','M12 37Q40 51 66 51L128 51','M12 10L128 48'],names=['Ровно','Голос вверх','Низко','Голос вниз'];
  return `<section class="adv-tone-school"><div class="adv-tone-host">${img(a.hero,a.speaker)}<p>Слушай и повторяй со мной!</p></div><div class="adv-tone-book"><div class="adv-sound-tabs" role="tablist" aria-label="Выбери слог">${families.map((family,i)=>`<button role="tab" aria-selected="${i===0}" data-do="c-sound-family" data-family="${i}" aria-controls="sound-family-${i}">${esc(family.base)}</button>`).join('')}</div>${families.map((family,j)=>`<section id="sound-family-${j}" class="adv-tone-family" role="tabpanel" ${j?'hidden':''}><div class="adv-tone-cards">${family.terms.map((id,i)=>`<article><small>${i+1}-й тон</small><strong lang="zh">${esc(terms[id].hanzi)}</strong><svg viewBox="0 0 140 60" aria-label="${names[i]}"><defs><marker id="tone-arrow-${j}-${i}" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="currentColor" stroke-width="1.5"/></marker></defs><path d="${curves[i]}" marker-end="url(#tone-arrow-${j}-${i})"/></svg><span>${names[i]}</span>${listen(id)}</article>`).join('')}</div>${family.example?`<div class="adv-word-example"><b>В слове:</b> ${label(family.example,true)}${listen(family.example)}</div>`:''}</section>`).join('')}<p class="adv-tone-note">В этой записи третий тон низкий. В конце отдельного слога возможен подъём.</p></div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Теперь узнаем на слух')}</button></div>`;
 }
 if(!a)return '';
 if(a.coverKind)return activityCover(t,terms,esc,label);
 if(a.waitingForFriends)return `<section class="adv-story adv-waiting"><div class="adv-story-copy"><h2>${esc(a.title)}</h2><p>${esc(t.text)}</p><div class="adv-goal">${esc(a.goal)}</div></div><img class="waiting-chick" src="${a.hero}" alt="Цыпа ждёт гостей"><div class="waiting-thought" role="img" aria-label="Цыпа думает о друзьях, которые скоро придут"><b>Жду друзей!</b><div>${img('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Друг-кролик')}${img('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp','Учитель Тими')}</div><i></i></div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Я помогу!')}</button></div>`;
 const win=a.phase==='outcome';
 return `<section class="adv-story ${win?'adv-win':''}"><div class="adv-story-copy"><small>${esc(a.speaker||'Твой друг')}${win?' · СПАСИБО!':''}</small><h2>${esc(a.title)}</h2>${a.previous?`<p class="adv-previous">✓ ${esc(a.previous)}</p>`:''}<p>${esc(t.text)}</p><div class="adv-goal">${esc(a.goal||'')}</div></div><div class="adv-story-cast"><div class="adv-ground"></div>${heroArt(a.hero,win?'success':'problem','adv-main-hero')}${a.missionKind?missionObject(a,win,esc):a.integratedScene?'':`<div class="adv-story-object">${img(a.prop,'Предмет нашей истории')}<span>${win?'✓':'?'}</span></div>`}<img class="adv-friend" src="${a.friend}" alt="Друг ждёт помощи">${win?'':''}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Поможем друзьям')}</button></div>`;
}
export function bindBrush(stage){
 for(const svg of stage.querySelectorAll('[data-brush]')){
  let active=false,points=[];const ink=svg.querySelector('.adv-brush-ink'),guide=svg.querySelector('.adv-brush-guide'),length=guide.getTotalLength(),first=guide.getPointAtLength(0),last=guide.getPointAtLength(length);for(const [cls,p] of [['brush-start',first],['brush-end',last]]){const c=svg.querySelector('.'+cls);if(c){c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);}}
  const point=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [p.x,p.y];};
  svg.addEventListener('pointerdown',e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);points=[point(e)];active=true;ink.setAttribute('d',`M${points[0].join(' ')}`);});
  svg.addEventListener('pointermove',e=>{if(!active)return;points.push(point(e));ink.setAttribute('d','M'+points.map(p=>p.join(' ')).join(' L'));});
  svg.addEventListener('pointerup',()=>{if(!active)return;active=false;const start=[first.x,first.y],end=[last.x,last.y],near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<22,samples=Array.from({length:41},(_,i)=>guide.getPointAtLength(length*i/40)),covered=samples.filter(p=>points.some(q=>near(q,[p.x,p.y]))).length,ok=points.length>2&&near(points[0],start)&&near(points.at(-1),end)&&covered>34&&points.every(q=>samples.some(p=>near(q,[p.x,p.y])));svg.classList.toggle('brush-done',ok);stage.querySelector('.adv-brush-status').textContent=ok?'Верное направление! Попробуй следующую черту.':'Начни у зелёной точки и доведи кисть до золотой.';});
 }
}
export function adventureOutcome(a,esc){return `<section class="adv-story adv-win ${a.resultMotion?'adv-resolved-'+esc(a.resultMotion):''}"><div class="adv-story-copy"><small>${esc(a.speaker||'Твой друг')} · СПАСИБО!</small><h2>${esc(a.title)}</h2><p>${esc(a.outcome)}</p></div><div class="adv-story-cast"><div class="adv-ground"></div>${heroArt(a.hero,'success','adv-main-hero')}${a.missionKind?missionObject(a,true,esc):a.integratedScene?`<div class="adv-completed-sign"><small>Готово!</small><strong lang="zh">${esc(a.completedText||'')}</strong><span>✓</span></div>`:`<div class="adv-story-object">${img(a.resultMotion==='door'?'/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door-open.png.webp':a.prop,'Возвращённая находка')}<span>✓</span></div>`}<img class="adv-friend" src="${a.friend}" alt="Друг получил находку"></div></section><div class="adv-controls"><button class="primary" data-do="c-ack">Посмотрим, что дальше →</button></div>`;}
export function newGameMarkup(g,v,r,d){
 const {button,bare,object,esc}=d;let content='',controls='';
 if(g.kind==='triple'){
  const caption=id=>bare(id)+`<span class="cr-pin">${esc(d.terms[id]?.pinyin||'')}</span>`;
  const source=(id,channel,label,disabled=false)=>button('triple-card',label,`data-triple-source data-channel="${channel}" data-id="${id}" class="adv-drag-card ${v.selection?.[channel]===id?'selected':''}" aria-pressed="false" ${disabled?'disabled':''} aria-label="${channel==='hanzi'?'Перенести подпись '+esc(d.terms[id].hanzi):'Перенести запись '+(r.audioChoices.indexOf(id)+1)}"`);
  const slot=channel=>`<button class="adv-triple-slot ${v.selection?.[channel]?'filled':''}" data-triple-slot="${channel}" aria-label="Место для ${channel==='hanzi'?'подписи':'записи'}">${v.selection?.[channel]?(channel==='hanzi'?caption(v.selection.hanzi):'♪ Голос '+(r.audioChoices.indexOf(v.selection.audio)+1)):'<span>＋</span><small>'+ (channel==='hanzi'?'Подпись':'Запись')+'</small>'}</button>`;
  content=`<div class="adv-key-column"><h3>ПЕРЕТАЩИ ПОДПИСЬ</h3>${r.choices.map(id=>source(id,'hanzi',caption(id))).join('')}</div><div class="adv-triple-center"><div class="adv-triple-picture">${object(r.term)}</div><div class="adv-triple-slots">${slot('hanzi')}${slot('audio')}</div></div><div class="adv-key-column adv-audio-keys"><h3>ПЕРЕТАЩИ ЗАПИСЬ · ▶ СЛУШАТЬ</h3>${r.audioChoices.map((id,i)=>`<div class="adv-audio-pair">${button('triple-audio','▶',`data-id="${id}" aria-label="Прослушать запись ${i+1}" class="adv-voice-play"`)}${source(id,'audio','♪ Голос '+(i+1))}</div>`).join('')}</div>`;
  controls='<span class="adv-triple-status" role="status">Перенеси две карточки к картинке — я проверю их вместе.</span>';
 }else if(g.kind==='parcel'){
  content=`<div class="adv-parcel-shelf">${r.choices.map(id=>button('pack-item',object(id),`data-id="${id}" class="${v.packedItem===id?'selected':''}" ${v.heard.includes(v.round)?'':'disabled'} aria-label="Упаковать ${esc(d.terms[id].ru)}"`)).join('')}</div><div class="adv-parcel-box">${v.packedItem?object(v.packedItem):'<b>Выбери находку ↑</b>'}<span>ПОСЫЛКА</span></div><div class="adv-recipients">${['/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp',g.hero].map((src,i)=>button('deliver',`${img(src,'Получатель '+(i+1))}<b>${i===r.recipient?'★ Жду посылку':'Друг '+(i+1)}</b>`,`data-recipient="${i}" ${v.packedItem?'':'disabled'}`)).join('')}</div>`;
 }else if(g.kind==='missing'){
  content=`<div class="adv-display-case ${v.covered?'covered':''}">${r.display.map(id=>`<div class="adv-display-item">${v.covered&&id===r.missing?'<span class="adv-missing">?</span>':object(id)}</div>`).join('')}</div>${v.covered?`<div class="adv-restore-tiles">${r.choices.map(id=>button('answer',bare(id),`data-answer="${id}"`)).join('')}</div>`:'<p class="adv-memory-instruction">Назови находки вслух. Запомни, что где лежит.</p>'}`;
  if(!v.covered)controls=button('cover','Запомнили — закрой витрину!','class="primary"');
 }
 return {content:`<div class="adv-new-game ${g.kind==='triple'?'adv-triple-drag':''}">${content}</div>`,controls};
}
