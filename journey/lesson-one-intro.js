export function renderLessonOneIntro(d,{esc,primary,secondary,label,listen,state,task:t}){
 const f=state.feedback,visual=f?'success':t.visual;
 d.stage.classList.add('intro-lesson');d.stage.classList.remove('studio','learning-world','cr-cinematic','cr-feedback');
 d.stage.dataset.scene='I01';d.stage.dataset.kind=t.type;d.stage.dataset.step=t.id;d.stage.dataset.intro=visual;
 d.title.textContent=f?'Ещё один знак для Цыпы':visual==='waiting'?'Цыпа ждёт друзей':visual==='gate'?'Ворота закрылись!':'Учимся понимать друзей';
 d.chapter.textContent='УРОК 1 · ПРИВЕТ!';
 d.background.src=visual==='waiting'?'/IGRA-SCHOOL-WEB/lesson01/chick-waiting.webp':['greeting','reply'].includes(visual)?'/IGRA-SCHOOL-WEB/lesson01/friends-greeting.webp':'/IGRA-SCHOOL-WEB/art/G01.png.webp';
 d.background.alt=visual==='waiting'?'Игра-цыпа крупным планом ждёт друзей в саду':['greeting','reply'].includes(visual)?'Игра-кошка и Игра-панда машут Цыпе у садовой тропы':'Друзья перед Нефритовыми воротами';
 d.cast.innerHTML='';d.context.innerHTML='';d.language.innerHTML='';d.action.innerHTML='';d.links.innerHTML='';d.objective.textContent='';
 const actor=(id,pose=0,cls='')=>`<img class="intro-actor ${cls}" src="/IGRA-SCHOOL-WEB/hero/motion-${id}-${pose}.webp" alt="${{cat:'Игра-кошка',panda:'Игра-панда',chick:'Игра-цыпа',turtle:'Учитель Тими',rabbit:'Игра-кролик'}[id]}">`;
 const word=id=>`<div class="intro-word">${label(id,true)}${listen(id)}</div>`;
 const next=text=>`<div class="intro-next">${primary('c-next',text)}</div>`;
 const speech=(name,body,cls='')=>`<section class="intro-bubble ${cls}"><b class="intro-speaker">${name}</b>${body}</section>`;
 let html='';
 if(f){
  const correct=f.correct;
  html=`<div class="intro-result-actor">${actor('chick',correct?4:0)}</div>${speech('Игра-цыпа',`<h2>${correct?'Знак получился!':'Попробуем ещё раз'}</h2><p>${esc(f.writing?.message||'Посмотри на образец и попробуй ещё раз.')}</p>${word(f.term)}`,'intro-right')}<div class="intro-next">${primary('c-ack',correct?'К следующему открытию':'Попробовать ещё раз')}</div>`;
 }else if(visual==='waiting'){
  html=speech('Игра-цыпа',`<h2>Привет! Я жду своих друзей</h2><p>Но они говорят на китайском, а я совсем его не знаю.</p><p>Помоги мне, пожалуйста, понять моих друзей.</p>`,'intro-right')+`<div class="intro-friends" aria-label="Друзья, которых ждёт Цыпа">${[['cat','Люси'],['panda','Панда'],['rabbit','Кролик']].map(([id,name])=>`<figure><span class="intro-face">${actor(id)}</span><figcaption>${name}</figcaption></figure>`).join('')}</div>`+next(t.next);
 }else if(['greeting','reply'].includes(visual)){
  html=speech(visual==='reply'?'Цыпа отвечает друзьям':'Игра-кошка и Игра-панда',word('PHR-01')+`<p>${visual==='reply'?'Теперь я понимаю! Ответь друзьям вместе со мной.':'Так друзья говорят Цыпе «Привет!». Послушай ещё раз и повтори.'}</p>`,'intro-left')+next(t.next);
 }else if(visual==='gate'){
  html=`<div class="intro-gate-chick">${actor('chick')}</div><img class="intro-gate-bars" src="/IGRA-SCHOOL-WEB/art/grille.png.webp" alt="Закрытые ворота перед Цыпой"><div class="intro-gate-friends">${actor('cat')}${actor('panda')}</div>${speech('Игра-цыпа',`<p>Ой! Ворота закрылись, а друзья остались снаружи.</p><p>Мы уже знаем первые слова. Помоги воротам вспомнить приветствия!</p>`,'intro-left intro-gate-talk')}`+next(t.next);
 }else{
  const scenes={
   you:`${actor('cat',0,'intro-person-one')}<span class="intro-connection" aria-hidden="true">➜</span>${actor('chick',0,'intro-person-two')}<div class="intro-scene-caption">Люси обращается к Цыпе</div>`,
   good:`${actor('panda',4,'intro-person-one')}${actor('chick',4,'intro-person-two')}<div class="intro-scene-caption">Друг помог — Цыпа одобряет!</div>`,
   teacher:`${actor('turtle',0,'intro-teacher-actor')}<div class="intro-pupils">${actor('panda')}${actor('rabbit')}</div><div class="intro-scene-caption">Учитель Тими и его ученики</div>`,
   classmate:`<div class="intro-classmates">${actor('panda')}${actor('rabbit')}</div><img class="intro-shared-book" src="/IGRA-SCHOOL-WEB/lesson05/book.webp" alt="Общая учебная книга Кролика и Панды"><div class="intro-scene-caption">Кролик и Панда учатся вместе</div>`,
   group:`<div class="intro-one">${actor('chick')}<span lang="zh">你</span><small>nǐ · ты</small></div><span class="intro-connection" aria-hidden="true">➜</span><div class="intro-many">${actor('panda')}${actor('rabbit')}<span lang="zh">你们</span><small>nǐmen · вы</small></div>`
  };
  html=`<div class="intro-meaning intro-${visual}">${scenes[visual]||''}</div>${speech('Новое слово',word(t.term)+`<p>${esc(t.text)}</p>`,'intro-right intro-vocab')}`+next(t.next);
 }
 html+=`<aside class="intro-counter">Выполненные задания <strong>${state.progress.mainDone} / ${state.progress.mainTotal}</strong></aside>`;
 d.objects.innerHTML=html;
}
