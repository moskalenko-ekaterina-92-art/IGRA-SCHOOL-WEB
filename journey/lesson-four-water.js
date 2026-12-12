// Timed pop-up game. Missed appearances never count as language errors.
export function waterSlots(choices,turn){const slots=Array(6).fill(null);choices.forEach((id,i)=>{slots[(i*2+turn)%6]=id;});return slots;}
export function createWaterGame(d,{label}){
 let timer=null,turn=0,paused=false,started=false,audioStep=null;
 const stop=()=>{if(timer!==null)clearTimeout(timer);timer=null;};
 function draw(){const g=d.game(),s=g.state.lessonFour,t=g.task,board=d.stage.querySelector('.l4-water-board');if(!board||t.type!=='l4-whack'||s.feedback)return;if(s.heard.includes(t.id))started=true;
 if(started&&!s.heard.includes(t.id)&&!paused&&audioStep!==t.id){audioStep=t.id;const id=t.id;void d.playRecording('/IGRA-SCHOOL-WEB/lesson04/'+t.audio+'.mp3',null,async()=>{if(d.game().task.id===id)await d.send({type:'l4-listened',step:id});});}
 board.classList.remove('sinking');const heard=s.heard.includes(t.id),slots=waterSlots(t.choices,turn);board.innerHTML=slots.map((id,i)=>`<div class="l4-water-hole"><img class="l4-basin" src="/IGRA-SCHOOL-WEB/lesson04/lotus-basin.webp" alt="Фонтанчик ${i+1}">${id&&(heard||started)?`<button class="l4-pop-drop" data-do="l4-answer" data-answer="${id}" ${heard&&!paused?'':'disabled'} aria-label="Поймать каплю"><img src="/IGRA-SCHOOL-WEB/lesson04/water-drop.webp" alt=""><span>${label(id).replace(/<span class="(?:l4-pin|cr-pin)"[^>]*>.*?<\/span>/g,'')}<small class="water-meaning">${d.esc(g.lessonFourTerms[id].ru)}</small></span></button>`:''}</div>`).join('');
 if((heard||started)&&!paused&&!d.stage.classList.contains('quiet'))timer=setTimeout(()=>{turn=(turn+1)%6;draw();},2400);
 }
 function mount(){stop();if(d.game().task.type==='l4-whack'&&!d.game().state.lessonFour.feedback)draw();}
 function markup(state){return `<div class="l4-water-board" role="group" aria-label="Шесть волшебных фонтанчиков"></div><aside class="l4-water-meter"><b>ОЧИЩАЕМ ВОДУ</b><strong>${(state.waterDrops||[]).length} / 6</strong><div><i style="width:${(state.waterDrops||[]).length/6*100}%"></i></div><small>Не успел? Капля вернётся.</small><button class="secondary" data-do="l4-water-pause">${paused?'Продолжить движение':'Остановить капли'}</button></aside>`;}
 function click(a,b){if(a!=='l4-water-pause')return false;paused=!paused;b.textContent=paused?'Продолжить движение':'Остановить капли';mount();return true;}
 return {mount,stop,markup,click};
}
