import {ownershipPicture} from './property-dec8.js';
const names={pik:'Пик',rozi:'Рози',top:'Топ',fox:'Лисёнок'};
function schoolItemArt(id,alt=''){return `<img src="${id==='phone'?'/IGRA-SCHOOL-WEB/lesson07/phone.webp':'/IGRA-SCHOOL-WEB/lesson05/'+id+'.webp'}" alt="${alt}" draggable="false">`;}
function schoolConversation(t,terms,esc,label,listen){
 const rows=t.examples||[];
 return `<div class="school-demo-tabs" role="tablist" aria-label="Разговоры о вещах">${rows.map((r,i)=>`<button data-do="c-school-example" data-index="${i}" role="tab" aria-selected="${i===0}">${esc(terms[r.item].ru)}</button>`).join('')}</div><div class="school-conversations">${rows.map((r,i)=>`<section data-demo-row="${i}" ${i?'hidden':''}><article><img src="/IGRA-SCHOOL-WEB/lesson05/fox.webp" alt="Лисёнок спрашивает"><div><small>1. Вопрос Лисёнка</small>${label(r.question,true)}${listen(r.question).replace('c-speak','c-school-line')}</div></article><article><div class="school-demo-owner"><img src="/IGRA-SCHOOL-WEB/lesson05/${r.person}.webp" alt="${names[r.person]} отвечает">${schoolItemArt(r.item,'Вещь этого гномика')}</div><div><small>2. ${names[r.person]} — владелец</small>${label(r.answer,true)}${listen(r.answer).replace('c-speak','c-school-line')}</div></article></section>`).join('')}</div><p class="school-demo-tip">Послушай обе реплики, затем выбери другую вещь сверху.</p>`;
}
const art=(id,cls='',alt=names[id]||id)=>`<img class="${cls}" src="/IGRA-SCHOOL-WEB/lesson05/${id}.webp" alt="${alt}" draggable="false">`;
export const schoolHeld=(person,item)=>`<div class="school-holder">${art(person,'school-person')}<div class="school-held-item">${art(item,'','Вещь в руках '+names[person])}</div></div>`;
const team=(items=false,fox=false)=>`<div class="school-team">${['pik','rozi','top',...(fox?['fox']:[])].map((id,i)=>`<figure>${items&&i<3?schoolHeld(id,['book','case','bag'][i]):art(id)}<figcaption>${names[id]}</figcaption></figure>`).join('')}</div>`;
export function schoolMeaning(id,terms,esc){
 const objects=['book','case','bag','wallet','pencil','pen','money'],t=terms[id];if(!t)return null;
 const wrap=body=>`<figure class="meaning-scene school-meaning"><div class="meaning-art">${body}</div><figcaption>${esc(t.ru)}</figcaption></figure>`;
 if(objects.includes(id))return wrap(schoolHeld(['pik','rozi','top'][objects.indexOf(id)%3],id));
 if(['friend','they','pupil'].includes(id))return wrap(`<img class="school-word-scene" src="/IGRA-SCHOOL-WEB/lesson05/${id==='pupil'?'school-pupils-cutout-dec9':'school-friends-cutout-dec9'}.webp" alt="${id==='pupil'?'Гномики учатся за партами':'Лисёнок вместе с друзьями'}">`);
 if(['we','middle'].includes(id))return wrap(id==='middle'?`<div class="school-middle">${team()}<b>В середине</b><span>↓</span></div>`:team());
 if(id==='this')return wrap(`${schoolHeld('pik','book')}<b class="school-near-label">Эта книга — рядом</b>`);
 if(id==='who')return wrap(`<div class="school-mystery-person">${art('top')}<b>Кто?</b><span>?</span></div>`);
 if(id==='whose')return wrap(`<div class="school-whose">${team()}<div>${art('book')}<strong>Чья книга?</strong><b>?</b></div></div>`);
 if(id==='de')return wrap(`<div class="school-de"><div>${art('pik')}<b>我 · wǒ · я</b></div><strong>的<small>de</small></strong><div>${art('book')}<b>书 · shū · книга</b></div></div>`);
 const owned=ownershipPicture(/^(我|你|他|我们)的$/.test(t.hanzi)?t.hanzi+'书':t.hanzi,esc,true);if(owned)return wrap(owned);
 return null;
}
export function schoolStory(t,terms,esc,label,listen){
 if(!t.schoolScene)return null;
 const kind=t.schoolScene,title=t.adventureScene?.title||t.sceneTitle||'Школа гномиков';let body='',gated=false;
 if(kind==='opening')body=`<div class="school-welcome"><div><h2>Лисёнок в школе гномиков</h2><p>Пик, Рози и Топ ждут нового друга. Поможем Лисёнку познакомиться с классом!</p><small>Сначала — звуки и черты</small></div>${team(false,true)}</div>`;
 else if(['friends','classroom'].includes(kind))body=`<div class="school-illustrated-words"><img src="/IGRA-SCHOOL-WEB/lesson05/${kind==='friends'?'school-friends-cutout-dec9':'school-pupils-cutout-dec9'}.webp" alt="${kind==='friends'?'Пик, Рози, Топ и Лисёнок — друзья':'Гномики учатся за партами'}"><div>${(kind==='friends'?['they','friend']:['pupil']).map(id=>`<article>${label(id,true)}${listen(id)}</article>`).join('')}</div></div>`;
 else if(kind==='item-phrase')body=`<div class="school-pointing-model"><img class="school-pointing-person" src="/IGRA-SCHOOL-WEB/lesson05/school-${t.schoolWord||'pik'}-v2.webp" alt="${names[t.schoolWord]||'Гномик'} указывает на предмет"><div class="school-pointed-object">${schoolItemArt(t.schoolItem,esc(terms[t.schoolItem].ru))}</div><div class="school-full-phrase">${label(t.model[0],true)}${listen(t.model[0])}</div></div>`;
 else if(kind==='conversation-demo'){gated=true;body=schoolConversation(t,terms,esc,label,listen);}
 else if(kind==='classroom-question')body=`<div class="school-illustrated-words"><img src="/IGRA-SCHOOL-WEB/lesson05/school-pupils-cutout-dec9.webp" alt="Лисёнок рассматривает книгу, пенал, карандаш и ручку на парте"><div class="school-curious-question"><b>Лисёнок спрашивает:</b>${label('schoolWhat',true)}${listen('schoolWhat')}<p>На партах много незнакомых вещей. Узнаем их названия!</p></div></div>`;
 else if(kind==='all-supplies')body=`<div class="school-all-supplies">${t.model.map(id=>`<article>${schoolItemArt(id,esc(terms[id].ru))}<div>${label(id,true)}</div>${listen(id)}</article>`).join('')}</div>`;
 else if(kind==='owners')body=`<div class="school-owner-models">${['pik','rozi','top'].map((person,i)=>`<article><b>${names[person]} показывает свою вещь</b>${schoolHeld(person,['book','case','bag'][i])}<div>${label(['myBook','myCase','myBag'][i],true)}${listen(['myBook','myCase','myBag'][i])}</div></article>`).join('')}</div>`;
 else if(kind==='greet'){gated=true;body=`<div class="school-greetings">${['pik','rozi','top'].map(id=>`<button data-do="c-school-greet" data-person="${id}" data-id="schoolHello" aria-label="Поздороваться с ${names[id]}">${art(id)}<b>${names[id]}</b><span>你好 · nǐ hǎo</span><small>Нажми и послушай</small></button>`).join('')}</div>`;}
 else if(kind==='prank'){gated=true;body=`<div class="school-prank-fox">${art('fox')}<b>Куда спрятаны вещи?</b></div><div class="school-desks">${[['pik','case','Рози'],['rozi','bag','Топа'],['top','book','Пика']].map(([person,item,owner])=>`<button data-do="c-school-desk" aria-label="Открыть парту ${names[person]}"><div class="school-desk-owner">${art(person)}<b>Парта ${names[person]}</b></div><div class="school-desk-lid"><span>Открыть парту</span></div><div class="school-desk-inside">${art(item)}<b>Вещь ${owner}</b></div></button>`).join('')}</div>`;}
 else if(kind==='groups')body=`<div class="school-group-models"><article><small>Пик показывает на друзей</small><div>${art('pik','school-speaker')}<b>➜</b>${art('rozi')}${art('top')}</div>${label('they',true)}${listen('they')}</article><article><small>Пик встал рядом с друзьями</small><div>${art('pik')}${art('rozi')}${art('top')}</div>${label('we',true)}${listen('we')}</article></div>`;
 else if(kind==='returned')body=`${team(true)}<div class="school-note">Книга Пика · пенал Рози · сумка Топа — возвращены!</div>`;
 else if(kind==='photo'){gated=true;body=`<div class="school-photo"><img class="school-reconciliation" src="/IGRA-SCHOOL-WEB/lesson05/school-friends-cutout-dec9.webp" alt="Гномики обнимают Лисёнка: друзья помирились"><div class="school-photo-caption"><b>Мы снова друзья!</b><span>Лисёнок: «Простите меня».<br>Пик, Рози и Топ: «Мы тебя прощаем!»</span><strong class="school-photo-saved" hidden>Общее фото сохранено!</strong></div><div class="school-photo-flash"></div></div><button class="primary school-camera" data-do="c-school-photo">📷 Сделать общее фото</button>`;}
 else if(kind==='models'||kind==='rehearse')body=`<div class="school-models">${(t.model||[]).map((id,i)=>`<article>${/^我们的老师/.test(terms[id].hanzi)?'<img class="school-model-hero" src="/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp" alt="Учитель Тими">':/Friends|Pupils|Classmates/.test(id)?team():schoolHeld(['pik','rozi','top'][i%3],id.toLowerCase().includes('pencil')?'pencil':id.toLowerCase().includes('wallet')?'wallet':'book')}<div class="school-model-phrase">${label(id,true)}${listen(id)}</div></article>`).join('')}</div>${kind==='rehearse'?'<button class="secondary school-hide-model" data-do="c-school-hide">Спрятать фразы</button>':''}`;
 else if(kind==='board')body=`<div class="school-board"><span>的</span><span>中</span><span class="school-board-gap">?</span><b>Помоги восстановить надписи</b></div>${art('fox','school-board-fox')}`;
 else if(kind==='supplies')body=`<div class="school-stock">${['book','pencil','case'].map(id=>`<div>${art(id)}${art(id)}${art(id)}<b>Запас для всего класса</b></div>`).join('')}</div>`;
 else if(kind==='last-prank')body=`<div class="school-last-prank">${art('fox')}<div>${['book','case','bag','pencil'].map((id,i)=>art(id,'school-scattered scatter-'+i)).join('')}<p>«Я думал, будет смешно… Давайте я помогу!»</p></div></div>`;
 else if(kind==='mission')body=`<div class="school-mission-portrait">${t.id.includes('frog')?'<img src="/IGRA-SCHOOL-WEB/mechanics-art/frog-v1.png.webp" alt="Лягушка">':art('fox')}<div><h2>${esc(title)}</h2><p>${esc(t.text)}</p><b>25 прыжков · новые и знакомые слова</b></div></div>`;
 else body=team(false,true);
 const instruction=!['opening','mission'].includes(kind)?`<aside class="school-instruction"><span>${art('fox')}</span><p>${esc(t.text)}</p></aside>`:'';
 return `${instruction}<section class="school-stage school-scene-${kind}" data-school-scene="${kind}">${body}</section><div class="adv-controls school-controls"><button class="primary" data-do="c-next" ${gated?'disabled':''}>${esc(t.next||'Далее')}</button></div>`;
}
export async function schoolClick(action,button,{stage,play}){
 if(!action.startsWith('c-school-'))return false;
 const scope=stage.querySelector('[data-school-scene]'),next=stage.querySelector('.school-controls [data-do="c-next"]');if(!scope)return true;
 if(action==='c-school-example'){scope.querySelectorAll('[data-demo-row]').forEach(row=>row.hidden=row.dataset.demoRow!==button.dataset.index);scope.querySelectorAll('[data-do="c-school-example"]').forEach(tab=>tab.setAttribute('aria-selected',String(tab===button)));return true;}
 if(action==='c-school-line'){await play(button.dataset.id,button);if(!scope.isConnected)return true;button.dataset.visited='true';button.classList.add('listened');if([...scope.querySelectorAll('[data-do="c-school-line"]')].every(b=>b.dataset.visited==='true'))next.disabled=false;return true;}
 if(action==='c-school-greet'){
  await play('schoolHello',button);if(!scope.isConnected)return true;
  button.dataset.visited='true';button.querySelector('small').textContent='✓ Поздоровались';
  if(scope.querySelectorAll('[data-visited]').length===3)next.disabled=false;
 }
 if(action==='c-school-desk'){button.classList.add('opened');button.dataset.visited='true';if(scope.querySelectorAll('[data-visited]').length===3)next.disabled=false;}
 if(action==='c-school-photo'){scope.classList.add('photo-taken');scope.querySelector('.school-photo-saved').hidden=false;button.textContent='✓ Фото готово';button.hidden=true;next.disabled=false;}
 if(action==='c-school-hide'){scope.classList.toggle('phrases-hidden');button.textContent=scope.classList.contains('phrases-hidden')?'Показать фразы':'Спрятать фразы';}
 return true;
}
