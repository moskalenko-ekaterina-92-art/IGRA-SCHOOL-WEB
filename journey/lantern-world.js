import {pykhtikiStory} from './pykhtiki.js';
// Express scenes reuse the shared answer/audio/save engines.
export function createLanternWorld({esc,label,listen,primary,secondary}){
 const img=(id,alt,cls='')=>`<img class="${cls}" src="/IGRA-SCHOOL-WEB/lesson07/${id}.png.webp" alt="${alt}" draggable="false">`;
 const paths={pencil:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',book:'/IGRA-SCHOOL-WEB/lesson07/book.webp',schoolbag:'/IGRA-SCHOOL-WEB/lesson07/express-green-bag.png.webp',wallet:'/IGRA-SCHOOL-WEB/lesson05/wallet.webp',phone:'/IGRA-SCHOOL-WEB/lesson07/phone.webp',glasses:'/IGRA-SCHOOL-WEB/lesson07/glasses.webp',ticket:'/IGRA-SCHOOL-WEB/lesson07/express-ticket.png.webp'};
 const object=id=>`<img src="${paths[id]||paths.book}" alt="${esc({pencil:'Карандаш',book:'Книга',schoolbag:'Рюкзак',wallet:'Кошелёк',phone:'Телефон',glasses:'Очки',ticket:'Билет'}[id]||'Книга')}" draggable="false">`;
 const languages=new Set(['chinese','french','english','japanese','spanish','russian']);
 const book=id=>`<div class="lw-book">${object('book')}<span>${label(id)}</span></div>`;
 // Keep each inscription in the artwork's own coordinates, including when a
 // two-reader evidence scene scales down beside the answer tickets.
 const reader=(who,id)=>{const mouse=who==='mouse',w=mouse?1073:1100,h=mouse?1466:1430;return `<div class="lw-reader lw-reader-${who}"><svg viewBox="0 0 ${w} ${h}" class="lw-reader-art"><image href="/IGRA-SCHOOL-WEB/lesson07/${mouse?'express-lena-reading':'express-oli-reading'}.png.webp" width="${w}" height="${h}"><title>${mouse?'Лена':'Оли'} читает книгу</title></image><foreignObject x="${mouse?245:225}" y="${mouse?875:800}" width="${mouse?250:270}" height="${mouse?190:205}"><div xmlns="http://www.w3.org/1999/xhtml" class="lw-page-inscription">${label(id)}</div></foreignObject></svg></div>`;};
 let trainId=0;
 const train=(ready=false,moving=false)=>{const clip='ex-carriage-front-'+(++trainId);return `<div class="ex-train ${moving?'travelling':''}"><svg class="ex-train-art" viewBox="0 0 2172 724" aria-label="Книжный экспресс${ready?' с Оли и Леной в вагончиках':''}"><defs><clipPath id="${clip}"><path d="M0 350 L70 354 Q170 360 220 427 Q280 425 330 460 Q380 425 440 427 Q490 365 600 353 L650 350 V724 H0 Z M650 350 L720 354 Q820 360 870 427 Q930 425 980 460 Q1030 425 1090 427 Q1140 365 1250 353 L1300 350 V724 H650 Z"/></clipPath></defs><image href="/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp" width="2172" height="724"/>${ready?`<image class="ex-seated-oli" href="/IGRA-SCHOOL-WEB/lesson07/express-oli-reading.png.webp" x="150" y="48" width="350" height="455"><title>Оли сидит внутри первого вагончика</title></image><image class="ex-seated-lena" href="/IGRA-SCHOOL-WEB/lesson07/express-lena-reading.png.webp" x="800" y="48" width="333" height="455"><title>Лена сидит внутри второго вагончика</title></image><image href="/IGRA-SCHOOL-WEB/lesson07/express-train.png.webp" width="2172" height="724" clip-path="url(#${clip})" aria-hidden="true"/>`:''}</svg></div>`;};
 function visual(id){
  if(id?.startsWith('pykhtiki-'))return pykhtikiStory(id);
  if(id==='express-moles')return `<div class="ex-intro-art">${img('express-mole','Крот-проводник нашёл бирку')}${object('schoolbag')}</div>`;
  if(id==='express-catapult')return `<div class="ex-intro-art"><img src="/IGRA-SCHOOL-WEB/lesson03/launcher.webp" alt="Книжная катапульта"><img src="/IGRA-SCHOOL-WEB/lesson03/gift-0.webp" alt="Посылка с книгами"></div>`;
  if(languages.has(id))return book(id);
  if(paths[id])return `<div class="lw-object">${object(id)}</div>`;
  if(id==='express-problem')return `<div class="ex-station-scene">${train()}${img('express-oli','Оли просит помочь','ex-station-oli')}<div class="ex-lost-tickets">${[0,1,2].map(i=>img('express-ticket','Билет уносит ветер','ticket-'+i)).join('')}</div></div>`;
  if(['express-boarded','express-route','express-arrived'].includes(id))return train(true,id==='express-arrived');
  if(['dad','dad-child','dad-friend','quiet','listenMe'].includes(id))return `<div class="lw-cast">${img('express-dad','Папа читает в очках')}${id==='dad-child'?img('express-oli','Оли слушает папу'):''}</div>`;
  if(id==='mouse-arrival')return `<div class="lw-cast">${img('express-lena','Лена ждёт поезд с книгами')}</div>`;
  if(id==='study-pair'||id==='all-chinese')return `<div class="lw-readers">${reader('otter','chinese')}${reader('mouse','chinese')}</div>`;
  if(id==='different-books')return `<div class="lw-readers">${reader('otter','chinese')}${reader('mouse','french')}</div>`;
  if(id==='mouse-french')return `<div class="lw-readers">${reader('mouse','french')}</div>`;
  if(id==='otter-book')return `<div class="lw-readers">${reader('otter','chinese')}</div>`;
  if(id==='inventory')return `<div class="lw-inventory">${img('express-oli','Оли со своим рюкзаком')}<div class="lw-inventory-items">${['pencil','schoolbag','phone','glasses'].map((id,i)=>`<figure class="${i>1?'missing':''}">${i>1?'<span class="lw-absent">—</span>':object(id)}<figcaption>${i>1?{phone:'Нет телефона',glasses:'Нет очков'}[id]:'Есть'}</figcaption></figure>`).join('')}</div></div>`;
  if(id==='baggage')return `<div class="ex-baggage">${img('express-oli','Оли забирает рюкзак')}${img('express-dad','Папа нашёл свои очки')}<div class="ex-baggage-things">${object('schoolbag')}${object('phone')}</div></div>`;
  if(id==='otter-pencil'||id==='dad-pencil')return `<div class="ex-offer">${img('express-oli','Оли предлагает свою вещь')}${object('pencil')}</div>`;
  if(id==='otter-pack')return `<div class="ex-offer">${img('express-oli','Оли с рюкзаком')}${object('schoolbag')}</div>`;
  if(id==='language-books'||id==='wind-books')return `<div class="lw-book-cloud">${['chinese','french','russian'].map(book).join('')}</div>`;
  if(id==='celebrate'||id==='new-friends')return `<div class="lw-cast">${img('express-oli','Оли с билетом')}${img('express-lena','Лена с книгами')}</div>`;
  return `<div class="lw-cast">${img('express-oli','Оли готов помочь')}</div>`;
 }
 function render(t,s,world,hidden){
  const f=s.feedback;
  if(f&&!f.express)return null;
  if(!f&&!['c-story','c-learn','c-speak','c-build','c-dialogue','c-choice','c-search','c-lantern'].includes(t.type))return null;
  const phase=(f?.express||t.express)?.phase||'station',chapter=['station','baggage','clouds','reading','route','festival'].indexOf(phase);
  const action=body=>`<div class="lw-controls">${body}</div>`,scene=(id,cls='')=>`<div class="lw-scene ${cls}" data-phase="${phase}">${visual(id)}</div>`;
  let html=`<aside class="lw-quest"><b>КНИЖНЫЙ ЭКСПРЕСС</b>${['Билеты и друзья','Вернуть багаж','Спасти книгу','Читать в пути','Найти дорогу','Привезти праздник'].map((name,i)=>`<div class="${i===chapter?'current':i<chapter?'done':''}"><span>${i<chapter?'✓':i+1}</span>${name}</div>`).join('')}</aside>`;
  if(f){
   html+=scene(f.correct&&f.express.prop==='schoolbag'?'otter-pack':f.visual||'new-friends','model-scene')+`<section class="lw-models ex-feedback ${f.correct?'success':'retry'}"><h2>${f.correct?'Получилось!':'Попробуем ещё раз'}</h2><p>${esc(f.correct?(f.express.result||'Пассажир понял твою реплику. Продолжим поездку!'):'Послушай правильную реплику, затем ответь ещё раз.')}</p><div>${label(f.term,true)}${listen(f.term)}</div></section>`+action(primary('c-ack',f.correct?'Дальше по маршруту':'Попробовать ещё раз'));
   return html;
  }
  if(t.type==='c-learn')html+=scene(t.visual,'word-scene')+`<section class="lw-word"><small>СЛОВО ДЛЯ НАШЕЙ ПОЕЗДКИ</small>${label(t.term,true)}${listen(t.term)}</section>`+action(primary('c-next','Помочь с новым словом'));
  else if(['c-story','c-speak'].includes(t.type)){
   html+=scene(t.visual,t.model?'model-scene':'story-scene');
   if(t.model)html+=`<section class="lw-models ${t.model.length>2?'three':''}">${hidden?'<p>Теперь твоя реплика.<br>Друг слушает и отвечает.</p>':t.model.map(id=>`<div>${label(id,true)}${listen(id)}</div>`).join('')}</section>`;
   html+=action((t.type==='c-speak'?secondary('c-hide-model',hidden?'Показать образец':'Скрыть готовые фразы'):'')+primary('c-next',t.next||'Попробовать вместе'));
  }else if(['c-build','c-dialogue'].includes(t.type)){
   html+=scene(t.visual,'helper-scene')+`<div class="lw-phrase"><div class="lw-phrase-line">${Array.from({length:t.slots},(_,i)=>`<div>${s.draft[i]?label(s.draft[i]):'<span class="lw-empty">'+(i+1)+'</span>'}</div>`).join('')}</div><div class="lw-tiles">${t.choices.map(id=>`<button data-do="c-tile" data-id="${id}" ${s.draft.includes(id)||s.draft.length>=t.slots||t.audio&&!s.heard.includes(t.id)?'disabled':''}>${label(id)}</button>`).join('')}</div></div>`+action(secondary('c-clear','Собрать заново')+primary('c-answer','Сказать пассажиру',s.draft.length===t.slots?'':'disabled'));
  }else{
   const heard=!t.audio||s.heard.includes(t.id),picture=t.type==='c-search';
   // Keep the actual reading/ownership evidence large enough to answer truthfully.
   const evidence=['all-chinese','different-books','inventory'].includes(t.visual);
   html+=scene(t.visual,evidence?'evidence-scene':'helper-scene')+`<div class="lw-choices ${picture?'pictures':'tickets'} ${evidence?'with-evidence':''}">${t.choices.map(id=>`<button data-do="c-answer" data-answer="${id}" ${heard?'':'disabled'}>${picture?visual(id):`<img class="lw-answer-lantern" src="/IGRA-SCHOOL-WEB/lesson07/express-ticket.png.webp" alt="Билет с репликой"><span class="lw-answer-label">${label(id)}</span>`}</button>`).join('')}</div>`;
  }
  if(t.audio)html+=`<div class="lw-audio">${primary('c-play',s.heard.includes(t.id)?'▶ Ещё раз':'▶ Слушать')}${secondary('c-play-slow','▶ Медленно')}${secondary('c-text-mode','Показать текст')}</div>${s.textMode.includes(t.id)?`<div class="lw-clue">${label(t.audio,true)}</div>`:''}`;
  return html;
 }
 return {visual,render};
}

