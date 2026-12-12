import {sceneArt} from './scene-quest-art.js';
export function renderClubScene(r,{b,esc,audio,w,terms},feedback){
 const art=id=>sceneArt(id,esc),word=id=>`<strong lang="zh">${esc(terms[id]?.hanzi||'')}</strong><span class="sq-pinyin">${esc(terms[id]?.pinyin||'')}</span>`,done=feedback?.correct,disabled=feedback?'disabled':'';
 const option=(id,body,attrs='')=>b('scene-pick',body,`data-id="${id}" ${attrs} ${disabled}`);
 let content='',controls='';
 if(r.variant==='clubDiscover'){
  if(r.chineseClue)content=`<div class="club-table-clue"><span>Найди на столе:</span><div>${word(r.expected)}</div>${audio(r.expected,0,'Послушать слово')}</div><div class="club-lost-table club-practice-table">${r.choices.map((id,i)=>option(id,art(id),`aria-label="Предмет на столе ${i+1}"`)).join('')}</div>`;
  else{
   content=w.phase===0?`<div class="club-table-clue">Найди на столе: <b>${esc(terms[r.expected].ru)}</b>${r.russianClue?audio(r.russianClue,1,'Послушать подсказку'):''}</div><div class="club-lost-table">${r.choices.map((id,i)=>option(id,art(id),`aria-label="Предмет на столе ${i+1}"`)).join('')}</div>`:`<div class="club-discovered"><div>${art(r.expected)}</div><article><small>НОВАЯ НАХОДКА</small>${word(r.expected)}<p>${esc(terms[r.expected].ru)}</p>${audio(r.expected,0,'Послушай и повтори')}</article></div>`;
   if(w.phase===1)controls=b('scene-submit','Слово рассмотрено — дальше','class="primary" '+(!w.heard.includes(r.expected)?'disabled':''));
  }
 }
 if(r.variant==='clubVisitor')content=`<div class="club-visitor-layout"><div class="club-visitor-photo">${art(r.portrait)}<strong>${esc(r.visitorName)}</strong></div><article><h3>На каком языке говорит посетитель?</h3><p>Послушай рассказ и найди книгу на этом языке.</p>${audio(r.request,0,'Послушать посетителя')}<div class="club-visitor-books">${r.choices.map(id=>option(id,art(id)+word(id),!w.heard.includes(r.request)?'disabled':'')).join('')}</div></article></div>`;
 if(r.variant==='contact'){
  const opened=r.contactsVisible||w.phase>0;
  content=`<div class="club-photo-layout"><div class="club-phone"><header>Фото Люси</header><div class="club-snapshot ${done?'sent':''}">${art(r.photo||'lucy')}</div><footer>${opened?audio(r.cue,0,'Кому отправить?'):b('scene-open','Открыть контакты','class="primary"')}${done?'<b>✓ Фото отправлено</b>':''}</footer></div><div class="club-contacts ${r.choices.length>2?'club-contacts-grid':''}">${!opened?'<div class="club-invitation"><h3>Поделимся фотографией!</h3><p>Открой контакты, чтобы выбрать получателя.</p></div>':r.choices.map(id=>option(id,art(id==='dad'?'clubDad':id==='goodfriend'?'rabbit':id)+`<div>${word(id)}<span class="club-contact-name">${esc(terms[id].ru)}</span></div>`,`class="club-contact ${done&&id===r.expected?'recipient':''}" ${!w.heard.includes(r.cue)?'disabled':''}`)).join('')}</div></div>`;
 }
 if(r.variant==='clubBag'){
  const opened=w.phase>0;
  content=`<div class="club-bag-layout ${opened?'club-inside-layout':''}">${opened?`<figure class="club-inside-illustration">${art('clubBagInside')}<div class="club-bag-item">${art(r.item||'glasses')}</div><figcaption>Внутри рюкзака Панды</figcaption></figure>`:`<div class="club-panda">${art('panda')}</div><div class="club-backpack">${b('scene-open',art('schoolbag')+'<span>Открыть рюкзак</span>','aria-label="Открыть рюкзак Панды"')}</div>`}<div class="club-question">${!opened?'<h3>Что Панда принесла в клуб?</h3><p>Расстегни рюкзак и загляни внутрь.</p>':w.phase===1?'<h3>Что лежит внутри?</h3>'+r.choices.map(id=>option(id,word(id))).join(''):`<h3>Есть ли в рюкзаке телефон?</h3>${audio('askPhone',0,'Вопрос Люси')}<div>${['have','notHave'].map(id=>option(id,word(id))).join('')}</div>`}</div></div>`;
 }
 if(r.variant==='pocket'){
  const opened=w.phase>0;
  content=`<div class="club-pocket-layout ${opened?'club-inside-layout':''}">${opened?`<figure class="club-inside-illustration">${art('clubPocketInside')}<figcaption>Внутри папиного кармана</figcaption></figure>`:`<div class="club-dad">${art('clubDad')}${b('scene-reveal','Коснись кармана','class="club-pocket-hotspot" aria-label="Проверить карман папы"')}</div>`}<div class="club-question"><h3>${!opened?'Папа ищет телефон':'Что нашлось в кармане?'}</h3>${!opened?'<p>Загляни в его карман.</p>':`<p>Послушай ответы и выбери, что скажет папа.</p><div class="club-replies">${r.choices.map(id=>`<div>${audio(id,0,'Послушать ответ')}${option(id,word(id),r.contentWords.every(x=>w.heard.includes(x))?'':'disabled')}</div>`).join('')}</div>`}</div></div>`;
 }
 if(r.variant==='languages'){
  content=`<div class="club-signup"><aside>${art(r.person||'clubDad')}<b>${esc(r.personName||'Папа Люси')}</b><span>Выбрано ${w.draft.length} из 2</span></aside><div class="club-language-grid">${r.choices.map(id=>b('scene-toggle',art(id)+`<div>${word(id)}</div><i class="club-check">${w.draft.includes(id)?'✓':'○'}</i>`,`data-id="${id}" class="club-language ${w.draft.includes(id)?'selected':''}" aria-pressed="${w.draft.includes(id)}" ${disabled}`)).join('')}</div></div>`;
  controls=b('scene-submit','Записаться на два языка','class="primary" '+(w.draft.length===2?'':'disabled'));
 }
 if(r.variant==='partner'){
  const heard=[r.cue,...r.voices].every(id=>w.heard.includes(id));
  content=`<div class="club-partners"><div class="club-lucy-seat">${art('lucy')}${audio(r.cue,0,'Послушать Люси')}</div><div class="club-friend-seats">${r.choices.map((id,i)=>`<article class="club-seat ${done&&id===r.expected?'joined':''}">${art(id)}${audio(r.voices[i],i,'Послушать друга')}${option(id,'Сесть рядом',`class="primary" ${heard?'':'disabled'}`)}</article>`).join('')}</div></div>${done?`<div class="club-common-caption">${word(r.reply)}<span>${esc(terms[r.reply].ru)}</span></div>`:''}`;
 }
 return {content:`<div class="scene-quest club-scene club-${r.variant} ${done?'club-success':''}">${content}</div>`,controls};
}
