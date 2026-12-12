// A word travels with the shuttle. A wrong translation never passes it on.
export function createSportsRally(d,{state,terms,label,listen}){
 let timer=0,generation=0,animation=null;
 const dispose=()=>{generation++;clearTimeout(timer);animation?.cancel();animation=null;};
 function render(t,s){
  const f=s.feedback,side=t.rally.round%2,word=t.rally.word||f?.term;
  return `<section class="sports-rally" data-round="${t.rally.round}" aria-label="Дружеский бадминтон"><div class="rally-score">Передачи: ${t.rally.round+(f?.correct?1:0)} / ${t.rally.total}</div><div class="rally-field"><i class="rally-net"></i><img class="rally-player player-left" src="/IGRA-SCHOOL-WEB/lesson06/bunny-badminton.webp" alt="Зайчонок с ракеткой"><img class="rally-player player-right" src="/IGRA-SCHOOL-WEB/lesson06/snow-badminton.webp" alt="Барсёнок с ракеткой"><div class="rally-shuttle ${side?'from-right':''}" data-side="${side}"><img src="/IGRA-SCHOOL-WEB/lesson06/shuttle-word.png.webp" alt="Воланчик со словом"><span>${label(word)}</span></div></div>${f?`<div class="rally-feedback ${f.correct?'correct':'retry'}" role="status">${f.correct?'Отличная передача!':`Попробуем ещё раз: ${d.esc(terms()[word].ru)}`}</div><div class="rally-controls">${!f.correct?listen(word):''}${d.primary('c-ack',f.correct?'Продолжить розыгрыш':'Попробовать снова')}</div>`:`<p class="rally-instruction">Выбери перевод — передай воланчик другу!</p><div class="rally-answers">${t.choices.map(id=>`<button class="secondary" data-do="c-answer" data-answer="${d.esc(id)}">${d.esc(terms()[id].ru)}</button>`).join('')}</div><div class="rally-listen">${listen(word)}</div>`}</section>`;
 }
 function bind(){
  const f=state().feedback,root=d.stage.querySelector('.sports-rally');if(!root||!f)return;
  const token=generation,shuttle=root.querySelector('.rally-shuttle');
  if(f.correct&&shuttle){const dx=shuttle.dataset.side==='1'?-510:510,reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;animation=shuttle.animate([{transform:'translate(0,0)'},{transform:`translate(${dx/2}px,-120px)`,offset:.5},{transform:`translate(${dx}px,0)`}],{duration:reduced?180:1350,easing:'ease-in-out',fill:'forwards'});}
  const advance=()=>{if(token!==generation||!root.isConnected||state().feedback?.step!==f.step)return;if(d.stage.dataset.answerPaused==='true'||document.hidden||document.querySelector('#overlay:not(:empty)')||!d.canSend()){timer=setTimeout(advance,300);return;}d.send({type:'c-ack'});};
  if(f.correct)timer=setTimeout(advance,2100);
 }
 return {render,bind,dispose};
}
