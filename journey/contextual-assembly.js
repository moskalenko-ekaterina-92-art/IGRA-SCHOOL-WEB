// One word-order engine; the visible scene follows the lesson's conversation.
function schoolAssembly(g,v,r,d){
 const {esc,button,label}=d,f=v.feedback,draft=v.draft;
 if(f)return {content:`<div class="school-assembly school-assembly-result"><div class="school-label-owner"><img src="${esc(r.guestImage)}" alt="Владелец вещи"><img src="/IGRA-SCHOOL-WEB/lesson05/${r.item}.webp" alt="Вещь гномика"></div><div class="school-label-board"><h2>${f.correct?'Подпись прикреплена!':'Попробуй ещё раз'}</h2>${f.correct?'':label(f.expected,true)}<p>${f.correct?'Гномик благодарит тебя.':'Сначала назови владельца, затем добавь 的 и название вещи.'}</p></div></div>`,controls:f.correct?'':button('ack','Попробовать ещё раз','class="primary"')};
 return {content:`<div class="school-assembly"><div class="school-label-owner"><img src="${esc(r.guestImage)}" alt="Владелец вещи"><img src="/IGRA-SCHOOL-WEB/lesson05/${r.item}.webp" alt="Вещь гномика"></div><div class="school-label-board"><small>ПОДПИСЬ К ВЕЩИ</small><div class="school-label-slots">${r.target.map((_,i)=>`<div>${draft[i]?label(draft[i],true):'<span>'+(['Кто?','Связка','Что?'][i]||'…')+'</span>'}</div>`).join('')}</div><div class="school-label-choices">${r.choices.map(id=>button('tile',label(id,true),`data-id="${id}" ${f||draft.includes(id)||draft.length===r.target.length?'disabled':''}`)).join('')}</div></div></div>`,controls:button('clear','Убрать слова','class="secondary"')+button('check','Прикрепить подпись','class="primary" '+(draft.length===r.target.length?'':'disabled'))};
}
export function contextualAssembly(g,v,r,d){
 if(g.assemblyScene==='school')return schoolAssembly(g,v,r,d);
 const {esc,button,bare}=d,picnic=g.assemblyScene==='picnic',f=v.feedback;
 const guest=r.guestImage||g.hero,group=r.guestKind==='group';
 const cast=`<div class="assembly-guest ${group?'group':''} ${f?.correct?'greeted':''}"><img src="${esc(guest)}" alt="${r.guestKind==='teacher'?'Учитель Тими':'Собеседник'}">${group?'<img src="/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp" alt="Ещё один гость">':''}<span>${esc(f?.correct?(r.guestReply||'Спасибо! Я тебя понимаю.'):'Я слушаю тебя!')}</span></div>`;
 const draft=f?r.target:v.draft;
 const time=['morning','evening'].includes(r.guestKind)?`<div class="assembly-time ${r.guestKind}"><b>${r.guestKind==='morning'?'☀':'☾'}</b>${r.guestKind==='morning'?'Утренняя встреча':'Вечерняя встреча'}</div>`:'';
 let content=`<div class="contextual-assembly ${picnic?'picnic-assembly':'speech-assembly'} ${g.largeWordCards?'large-word-cards':''} ${f?'assembly-feedback':''}" style="--word-count:${r.target.length}">${cast}${time}<div class="assembly-place-settings">${r.target.map((_,i)=>`<div class="assembly-word-place ${draft[i]?'filled':''}">${picnic?'<img src="/IGRA-SCHOOL-WEB/lesson01/picnic-plate-v1.png.webp" alt="Тарелка для слова">':''}<span>${draft[i]?bare(draft[i]):'<small>'+ (i+1) +'</small>'}</span></div>`).join('')}</div></div>`;
 if(f?.correct&&g.answerOnlyOnError)content+='<div class="assembly-response win"><b>Верно! Следующее сообщение.</b></div>';
 else if(f)content+=`<div class="assembly-response ${f.correct?'win':'retry'}"><b>${f.correct?'Получилось!':'Посмотри, как сказать правильно'}</b>${d.label(f.expected,true)}${d.listen(f.expected)}<p>${esc(f.explanation)}</p></div>`;
 else content+=`<div class="lg-word-pool situated-word-pool">${r.choices.map(id=>button('tile',bare(id),`data-id="${id}" ${v.draft.includes(id)||v.draft.length===r.target.length?'disabled':''}`)).join('')}</div>`;
 return {content,controls:f?(f.correct?'':button('ack','Попробовать ещё раз','class="primary"')):button('clear','Собрать заново','class="secondary"')+button('check',g.submitLabel,'class="primary" '+(v.draft.length===r.target.length?'':'disabled'))};
}
