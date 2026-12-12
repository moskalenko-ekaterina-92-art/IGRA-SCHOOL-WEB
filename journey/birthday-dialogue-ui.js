import {animalArt} from './animal-gallery.js';

const image=(src,alt)=>`<img src="${src}" alt="${alt}" draggable="false">`;
const cast=id=>id==='teacher'?image('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp','Учитель Тими'):animalArt(id);
const object=id=>id==='friends'?`<div class="bd-friends-pair">${animalArt('zod-rabbit')}${animalArt('zod-dog')}</div>`:id.startsWith('zod-')?animalArt(id):image(({pencil:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',wallet:'/IGRA-SCHOOL-WEB/lesson05/wallet.webp',book:'/IGRA-SCHOOL-WEB/lesson05/book.webp',phone:'/IGRA-SCHOOL-WEB/lesson07/phone.webp'})[id],'Потерянная вещь');
export function birthdayDialogue(g,v,r,{b,esc,terms}){
 const w=v.work||{phase:0,draft:[],heard:[]},done=v.feedback?.correct,phase=Math.min(w.phase||0,r.turns.length-1),turn=r.turns[phase];
 const line=id=>`<strong lang="zh">${esc(terms[id].hanzi)}</strong><span>${esc(terms[id].pinyin)}</span><small>${esc(terms[id].ru)}</small>`;
 const previous=w.draft.at(-1);
 return `<div class="bd-game-cue"><small>ПОМОГИ ДРУЗЬЯМ ПОГОВОРИТЬ</small><b>Разговор ${v.round+1} / ${g.rounds.length} · ${Math.min((w.phase||0)+1,r.turns.length)} / ${r.turns.length}</b></div>
 <section class="bd-dialogue-conversation ${done?'finished':''}"><h3>${esc(r.title)}</h3>
 <div class="bd-dialogue-person bd-dialogue-left">${cast(r.friend)}<span>Друг спрашивает</span></div>
 <div class="bd-dialogue-person bd-dialogue-right">${image('/IGRA-SCHOOL-WEB/lesson09/birthday-bunny.webp','Пуфик отвечает')}<span>Помоги Пуфику ответить</span></div>
 <div class="bd-dialogue-question">${line(done?previous:turn.prompt)}${done?'':b('audio','▶ Послушать вопрос',`data-id="${turn.prompt}" data-index="0" class="bd-dialogue-listen"`)}</div>
 <div class="bd-dialogue-prop ${r.near?'near':'far'}">${object(r.contextArt)}<span>${r.contextArt.startsWith('zod-')||r.contextArt==='friends'?(r.near?'Рядом с Пуфиком':'На другом берегу'):'Вещь нашлась у друга'}</span></div>
 </section>
 <div class="bd-dialogue-replies">${done?'<p>Друзья поняли друг друга!</p>':turn.choices.map(id=>`<article>${b('reply',line(id),`data-id="${id}" ${!w.heard.includes(turn.prompt)||v.feedback?'disabled':''}`)}<button data-do="lg-dialogue-line" data-id="${id}" class="bd-reply-audio" aria-label="Послушать вариант ответа">▶ Слушать</button></article>`).join('')}</div>`;
}
