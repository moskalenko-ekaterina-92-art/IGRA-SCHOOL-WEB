import {storyArcadeTheme} from './story-arcade-themes.js';
const image=(src,alt,cls='')=>`<img src="${src}" alt="${alt}" class="${cls}" draggable="false">`;
export function arcadeObject(th,cls=''){
 if(th.object==='disc')return `<span class="sa-object sa-disc ${cls}" role="img" aria-label="Диск с историей"><i></i></span>`;
 if(th.object==='note')return `<span class="sa-object sa-note ${cls}" role="img" aria-label="Нотный огонёк">♫</span>`;
 return image(th.object,th.objectName,'sa-object '+cls);
}
export function arcadeCreature(th,cls=''){return image(th.opponent,th.creature,cls);}
export function arcadeProgress(th,t,done){return `<b>${th[t.expressGame.kind][4].toUpperCase()}</b><strong>${done} / ${t.expressGame.total}</strong><small>${done===t.expressGame.total?'Миссия выполнена!':'Находки возвращаются друзьям'}</small>`;}
export function arcadeOwners(th,t,done){return `${image(th.hero,th.name)}<span>${th[t.expressGame.kind][4]}: ${done}</span><div class="sa-kept">${Array.from({length:Math.min(done,8)},()=>arcadeObject(th)).join('')}</div>`;}
function destination(th){
 const prop=arcadeObject(th),friend=image(th.friend,'Друг радуется выполненной миссии');
 const scenes={
 meeting:`<div class="sa-meeting-place">${friend}<div>${prop.repeat(3)}</div></div>`,
 cinema:`<div class="sa-screen"><span>Истории ожили!</span>${friend}</div><div class="sa-film-row">${prop.repeat(3)}</div>`,
 birthday:`<div class="sa-party-arch"><span>Сюрприз!</span>${friend}<div class="sa-gift-row">${prop.repeat(3)}</div></div>`,
 music:`<div class="sa-music-stage">${friend}<i>♪</i><i>♫</i><i>♪</i></div>`,
 lantern:`<div class="sa-lantern-row">${prop.repeat(4)}</div><div class="sa-lit-path"></div>${friend}`,
 harbor:`<div class="sa-cloud-pier">${friend}<div class="sa-plane-row">${prop.repeat(3)}</div></div>`,
 canal:`<div class="sa-canal"><div class="sa-boat">${prop.repeat(3)}</div>${friend}</div>`,
 album:`<div class="sa-album"><div>${friend}</div><div><span class="sa-photo">${image(th.hero,'Фотография Кики в альбоме')}</span><span class="sa-photo">${image(th.friend,'Семейная фотография в альбоме')}</span></div></div>`,
 town:`<div class="sa-town-gate"><span>Добро пожаловать!</span>${friend}${prop.repeat(2)}</div>`
 };
 return scenes[th.world];
}
export function arcadeFinale(th,t){const words=th[t.expressGame.kind];return `<section class="sa-finale sa-world-${th.world}" role="group" aria-label="Результат выполненной миссии"><h2>${words[2]}</h2><p>${words[3]}</p><div class="sa-result-action">${image(th.hero,th.name+' завершает миссию','sa-rescuer')}${arcadeObject(th,'sa-returned')}<div class="sa-destination">${destination(th)}</div></div><strong>${t.expressGame.total} / ${t.expressGame.total} — ${words[4].toLowerCase()}</strong></section>`;}
export function prepareStoryArcade(d,t,number){
 const th=storyArcadeTheme(t);if(!th)return;
 d.stage.classList.add('course-screen','story-arcade');d.stage.classList.remove('studio','st-table','late-island','lantern-lesson','learning-world','cr-cinematic','cr-feedback','cr-has-visual','adventure-screen');
 d.stage.dataset.arcadeWorld=th.world;d.stage.dataset.scene=t.event;d.stage.dataset.kind=t.type;d.stage.dataset.step=t.id;
 const n=String(number).padStart(2,'0');
 d.background.src=t.background||(number===10?'/IGRA-SCHOOL-WEB/lesson10/studio-'+({L10A:'backstage',L10B:'table',L10C:'theatre'}[t.event]||'theatre')+'.webp':`/lesson${n}/${t.event}.${number>=11?'png':'webp'}`);
 d.background.alt=th.destination;d.chapter.textContent=`УРОК ${number} · ${th.destination.toUpperCase()}`;d.title.textContent=th[t.expressGame.kind][0];d.objective.textContent='';d.cast.innerHTML='';
 d.context.innerHTML=`<section class="cr-dialogue"><span class="cr-portrait">${image(th.hero,th.name)}</span><div><b>${th.name}</b><p>${d.esc(t.text)}</p></div></section>`;
 d.language.innerHTML='';d.action.innerHTML='';d.links.innerHTML='';
}
export function renderStoryArcadeIntro(d,t,label){
 const th=storyArcadeTheme(t),kind=t.expressGame.kind;
 const instruction=kind==='moles'?'Слушай → найди табличку → поймай помощника':kind==='pykhtiki'?'Читай бирку → выбери перевод → верни находку':'Слушай → натяни катапульту → отправь находку';
 d.objects.innerHTML=`<section class="sa-intro"><div class="sa-intro-cast">${image(th.hero,th.name)}${arcadeCreature(th)}${arcadeObject(th)}</div><div class="sa-intro-model"><b>Вспомним слово</b>${label(t.example,true)}</div><p>${instruction}</p></section><div class="ex-game-controls"><button class="primary" data-do="c-next">Начать игру</button></div>`;
}
export function renderStoryArcadeRound(d,t,s,{label,control,feedbackControls,targets,contact,assist}){
 const th=storyArcadeTheme(t),k=t.expressGame.kind,f=s.feedback,done=(s.expressCollections?.[t.expressGame.mission]||[]).length,last=f?.correct&&t.expressGame.round+1===t.expressGame.total;
 if(last)d.context.querySelector('p').textContent=th[k][3];
 let html=`<aside class="cr-progress">${arcadeProgress(th,t,done)}</aside>`;
 if(last)return html+arcadeFinale(th,t)+feedbackControls(f);
 if(k==='moles'){
  html+=`<div class="sa-pop-guide">${image(th.hero,th.name)}<div class="sa-kept">${Array.from({length:Math.min(done,6)},()=>arcadeObject(th)).join('')}</div></div><div class="ex-mole-board" role="group" aria-label="Шесть окошек помощников"></div><div class="ex-game-status" role="status">${f?f.correct?'Находка возвращена! '+th.name+' забирает её.':'Другая табличка. Послушай слово ещё раз.':!s.heard.includes(t.id)?'Сначала послушай слово.':'Найди нужную табличку. Помощники появляются снова!'}</div>`;
 }else{
  const heard=s.heard.includes(t.id)&&!f;
  html+=`<div class="sa-launch-guide">${image(th.hero,th.name)}</div><div class="launch-arena"><svg class="launch-trajectory" viewBox="0 0 1280 720" aria-hidden="true"><g class="launch-dots"></g><path class="launch-band" d="M317 464 L345 478 L373 464"/></svg>${targets.map((q,i)=>`<div class="launch-target ${f?.correct&&f.expressShot?.hit===i?'received':''}" data-target="${i}" style="left:${q.x}px;top:${q.base}px"><img class="launch-island-art" src="/IGRA-SCHOOL-WEB/lesson02/jump-island-${i%3}.webp" alt="Островок доставки"><div class="launch-mailbox sa-receiver">${arcadeObject(th)}</div><button class="launch-seal ${assist&&heard?'aim-enabled':''}" data-do="ex-launch-aim" data-index="${i}" ${assist&&heard?'':'disabled'}>${label(q.term)}</button><span class="launch-arrived">${image(i%2?th.friend:th.hero,'Друг получил находку')}</span></div>`).join('')}${image('/IGRA-SCHOOL-WEB/lesson03/launcher.webp','Катапульта','launch-machine')}<button class="launch-projectile" data-do="ex-launch-projectile" aria-label="Потяни находку назад и вниз, затем отпусти. Стрелки и Enter — управление с клавиатуры." style="left:${contact.x}px;top:${contact.y}px" ${heard?'':'disabled'}>${arcadeObject(th)}</button></div><div class="ex-game-status" role="status">${f?f.miss?'Не долетело. Попробуй другое натяжение или помощь.':f.correct?'Доставлено! Друг получил находку.':'Это другая табличка. Послушай и попробуй снова.':!heard?'Сначала дослушай слово.':assist?'Выбери табличку и нажми «Запустить».':'Потяни находку назад и вниз — отпусти. Точки показывают полёт.'}</div>`;
 }
 return html+(f?feedbackControls(f):control(t,s));
}
