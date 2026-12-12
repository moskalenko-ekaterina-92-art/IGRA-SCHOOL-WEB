import {ownershipPicture} from './property-dec8.js';
export const propertyItems={book:'/IGRA-SCHOOL-WEB/lesson05/book.webp',case:'/IGRA-SCHOOL-WEB/lesson05/case.webp',bag:'/IGRA-SCHOOL-WEB/lesson05/bag.webp',wallet:'/IGRA-SCHOOL-WEB/lesson05/wallet.webp',pencil:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',pen:'/IGRA-SCHOOL-WEB/lesson05/pen.webp',money:'/IGRA-SCHOOL-WEB/lesson05/money.webp'};
propertyItems.phone='/IGRA-SCHOOL-WEB/lesson07/phone.webp';
const people={fox:'/IGRA-SCHOOL-WEB/lesson05/fox.webp',rabbit:'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp',pik:'/IGRA-SCHOOL-WEB/lesson05/pik.webp',rozi:'/IGRA-SCHOOL-WEB/lesson05/rozi.webp',top:'/IGRA-SCHOOL-WEB/lesson05/top.webp'};
const personNames={fox:'Лисёнок',rabbit:'Кролик',pik:'Пик',rozi:'Рози',top:'Топ'};
const img=(src,alt='')=>`<img src="${src}" alt="${alt}" draggable="false">`;
export function propertyOwner(r,id){
 const speaker=r.speaker||'fox',listener=r.listener||'rabbit',third=r.third||'pik';
 return id==='my'?{images:[speaker],name:personNames[speaker]}:id==='your'?{images:[listener],name:personNames[listener]}:id==='our'?{images:[speaker,listener],name:'Общая вещь друзей'}:{images:[third],name:personNames[third]};
}
export function renderLostProperty(g,v,r,{b,esc,audio,w,terms}){
 const word=id=>`<span class="cr-han" lang="zh">${esc(terms[id].hanzi)}</span><span class="cr-pin">${esc(terms[id].pinyin)}</span>`;
 const done=!!v.feedback?.correct,item=img(propertyItems[r.item],''),progress=`<div class="property-progress"><span>${g.schoolStory?'ШКОЛА ГНОМИКОВ':'БЮРО НАХОДОК'}</span><b>${v.round+(done?1:0)} / ${g.rounds.length}</b></div>`;
 const owners=(ids,action)=>`<div class="property-owners">${ids.map(id=>{const p=propertyOwner(r,id);return b(action,`<div class="property-person">${p.images.map(k=>img(people[k],personNames[k])).join('')}${done&&id===r.expected?`<div class="returned-item">${item}</div>`:''}</div><strong>${esc(p.name)}</strong>${done&&id===r.expected?'<small>✓ Вещь вернулась!</small>':''}`,`data-id="${id}" class="property-owner ${done&&id===r.expected?'received':''}" ${v.feedback?'disabled':''}`);}).join('')}</div>`;
 let content='',controls='';
 if(r.variant==='search'&&g.schoolDesk){
  content=`<div class="school-desk-question"><b lang="zh">${esc(terms[r.audio].hanzi)}</b><span>${esc(terms[r.audio].pinyin)}</span></div><div class="school-search-desk"><img class="school-desk-base" src="/IGRA-SCHOOL-WEB/lesson05/school-desk-v2.webp" alt="Большая школьная парта"><div class="school-desk-items">${r.choices.map((id,i)=>b('property-pick',img(propertyItems[id],''),`data-id="${id}" aria-label="Предмет ${i+1} на парте" ${v.feedback?'disabled':''}`)).join('')}</div></div>`;
 }else if(r.variant==='search'){
  content=`<div class="property-cabinet"><img class="property-cabinet-art" src="/IGRA-SCHOOL-WEB/mechanics-art/lost-found-counter-v1.png.webp" alt="Полки бюро находок"><div class="property-shelves">${r.choices.map((id,i)=>b('property-pick',img(propertyItems[id],''),`data-id="${id}" aria-label="Вещь на полке ${i+1}" class="property-object ${done&&id===r.expected?'collected':''}" ${v.feedback?'disabled':''}`)).join('')}</div></div><div class="property-claim"><small>НАЙДЕНО ДЛЯ ДРУГА</small>${done?img(propertyItems[r.expected],'Найденная вещь'):'<div class="property-empty">?</div>'}<p>${done?'Назови находку вслух.':'Послушай, какую вещь ищет друг.'}</p></div>`;
 }else if(r.variant==='owners'){
  content=`<div class="property-witness">${item}<div><small>${esc(personNames[r.speaker||'fox'])} говорит ${esc(({fox:'Лисёнку',rabbit:'Кролику',pik:'Пику',rozi:'Рози',top:'Топу'})[r.listener]||'другу')}:</small><b>Чья это вещь?</b><span>Слушай от имени говорящего.</span></div></div>${owners(r.choices,'property-pick')}`;
 }else if(r.variant==='label'){
  content=`<div class="property-tag-scene"><div class="property-tag-object">${ownershipPicture(terms[r.expected]?.hanzi||'',esc,g.schoolStory)||item}<b>${esc(terms[r.expected]?.ru||r.ownerCue)}</b></div><div class="property-label-work"><div class="property-tag ${done?'sealed':''}"><small>${done?'ПОДПИСЬ ГОТОВА':'НАЖМИ ТРИ СЛОВА ПО ПОРЯДКУ'}</small><div class="property-slots">${r.targetTokens.map((_,i)=>`<span>${w.draft[i]?word(w.draft[i]):'<i>'+(['Чья?','的 · de','Что?'][i]||'…')+'</i>'}</span>`).join('')}</div>${done?'<strong class="property-stamp">✓</strong>':''}</div><div class="property-tokens">${r.tokens.map(id=>b('property-token',word(id),`data-id="${id}" ${w.draft.includes(id)||v.feedback?'disabled':''}`)).join('')}</div></div></div>`;
  controls=b('property-undo','← Убрать слово',w.draft.length?'':'disabled')+b('property-seal','Прикрепить бирку','class="primary" '+(w.draft.length===r.targetTokens.length?'':'disabled'));
 }else{
  const phase=w.phase||0;
  content=`<div class="property-case-steps"><b class="${phase===0?'active':''}">1. Спроси о находке</b><b class="${phase===1?'active':''}">2. Послушай владельца</b><b class="${done?'active':''}">3. Верни вещь</b></div><div class="property-interview"><div class="property-interview-item">${done?'':item}<small>${done?'Дело закрыто!':'Вещь ждёт владельца'}</small></div><div class="property-interview-action">${phase===0?`<p>Как спросить именно об этой вещи?</p><div class="property-questions">${r.questions.map(id=>b('property-question',word(id),`data-id="${id}"`)).join('')}</div>`:`<div class="property-reply">${img(people[r.speaker||'fox'],'Говорит '+personNames[r.speaker||'fox'])}${audio(r.reply,0,'Послушать ответ')}<small>${esc(personNames[r.speaker||'fox'])} отвечает ${esc(({fox:'Лисёнку',rabbit:'Кролику',pik:'Пику',rozi:'Рози',top:'Топу'})[r.listener]||'другу')}</small></div>${w.heard.includes(r.reply)?owners(r.owners,'property-return'):'<p class="property-wait">Сначала узнай, что ответил друг.</p>'}`}</div></div>`;
 }
 return {content:`<div class="lost-property ${g.schoolDesk?'school-desk-game':''} variant-${r.variant} ${done?'property-success':''}">${progress}${content}</div>`,controls};
}
