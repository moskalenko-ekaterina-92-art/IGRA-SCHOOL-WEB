export function createTowerUI(d){
 const {hero,term,primary,secondary,conversation,catWorld,speechButton,portrait,send,notice,esc,sound}=d;
 let studyLamp=null,selected=null,lastTask='';
 const lamps=[{id:'morning',label:'Солнечный фонарь',term:'PHR-05',x:147},{id:'evening',label:'Лунный фонарь',term:'PHR-06',x:910}];
 const game=()=>d.game(),state=()=>game().state,task=()=>game().task;
 function cast(){return catWorld()+`<div class="tower-friends ${state().towerSeals.length?'happy':''}">${['panda','dragon'].map(id=>`<span class="tower-friend">${hero(id,'0',id==='panda'?'Игра-панда':'Искорка')}${hero(id,'4','')}</span>`).join('')}</div>`;}
 function updateCast(host){host.querySelector('.tower-friends')?.classList.toggle('happy',state().towerSeals.length>0);}
 function objects(review){const t=task(),s=state();if(t.id!==lastTask){studyLamp=null;selected=null;lastTask=t.id;}
  const busy=!!s.lastFeedback;
  let html=`<div class="tower-gear sun-gear" aria-hidden="true"></div><div class="tower-gear moon-gear" aria-hidden="true"></div><div class="tower-seals" aria-label="Свет башни: ${s.towerSeals.length} из 5"><small>СВЕТ БАШНИ</small><span>${[0,1,2,3,4].map(i=>`<i class="${i<s.towerSeals.length?'lit':''}">✦</i>`).join('')}</span><b>${s.towerSeals.length} / 5</b></div>`;
  html+=lamps.map(l=>{const learned=s.greetings.includes(l.term),open=(t.type==='lantern-model'&&(learned||studyLamp===l.id))||(review&&learned);return `<button class="time-dial ${l.id} ${s.lamps.includes(l.id)?'lit':''} ${open?'has-word':''}" style="left:${l.x}px" data-do="tower-dial" data-id="${l.id}" aria-label="${l.label}" ${review||busy?'disabled':''}>${open?term(l.term,true,false):'<span class="time-symbol">'+(l.id==='morning'?'☀':'☾')+'</span>'}<span class="dial-label">${l.label}</span></button>${t.type==='lantern-model'&&studyLamp===l.id&&!busy?`<div class="dial-learning" style="left:${l.x-10}px">${speechButton(l.term)}${primary('tower-learn','Запомнить')}</div>`:''}`;}).join('');
  html+=`<svg class="tower-beams" viewBox="0 0 1280 720" aria-hidden="true">${s.lamps.includes('morning')?'<path d="M265 285 Q430 120 640 350"/>':''}${s.lamps.includes('evening')?'<path d="M1028 285 Q850 120 640 350"/>':''}</svg>`;
  if(review)return html;
  if(t.type==='tower-intro')html+=`<button class="tower-door" data-do="tower-inspect" aria-label="Разбудить башню"><span>✦</span><b>Разбудить башню</b></button>`;
  if(!busy&&(t.type==='lantern'||t.type==='review-memory'))html+=`<div class="spell-ring">${t.choices.map((id,i)=>`<div class="spell-scroll ${game().terms[id].hanzi.length>=4?'long':''} ${selected===id?'selected':''}" style="--lean:${(i-1)*3}deg"><button class="spell-word" data-do="${t.type==='review-memory'?'tower-memory':'tower-spell'}" data-id="${id}" aria-label="Выбрать: ${esc(game().terms[id].hanzi)}">${term(id,false,false)}</button>${speechButton(id)}</div>`).join('')}</div>`;
  if(!busy&&t.type==='review-ready')html+=`<div class="tower-next">${primary('tower-review-ready','К Игра-цыпе!')}</div>`;
  if(t.type==='travel')html+=`<div class="tower-next">${primary('travel','Вернуться к воротам','data-to="G01"')}</div>`;
  return html;
 }
 function context(){const t=task(),f=state().lastFeedback;
  if(f){const memory=f.step.startsWith('G05-review'),mistake=state().mistakes.at(-1),wrongLamp=!memory&&!f.correct&&mistake?.step===f.step&&mistake.answer?.term===f.term&&mistake.answer?.lamp!==t.lamp;return `<section class="conversation bridge-feedback tower-feedback ${f.correct?'':'error'}"><div class="bridge-fb-speaker">${portrait('cat')}<strong>${f.correct?(memory?'Ты вспомнил!':'Свет вернулся!'):'Запомни правильный ответ'}</strong><p>${f.correct?(memory?'Трудное место пройдено.':'Ещё один лепесток наполнился магией.'):(wrongLamp?'Приветствие выбрано верно. Передай его '+(t.lamp==='morning'?'солнечному':'лунному')+' фонарю.':memory?'Сравни варианты. Мы обязательно справимся.':f.term==='PHR-01'?'Обычное «Привет» подходит и утром, и вечером.':f.term==='PHR-05'?'«Привет» тоже подходит, но задание просит «Доброе утро».':'«Привет» тоже подходит, но задание просит «Добрый вечер».')}</p></div><div class="bridge-fb-answer">${term(f.term,true,false)}</div><div class="bridge-fb-actions">${speechButton(f.term)}${primary('ack',f.correct?'Дальше':'Попробовать снова')}</div></section>`;}
  let text=t.text;
  if(t.type==='lantern-model'&&studyLamp)text=studyLamp==='morning'?'Это специальное утреннее приветствие. Прочитай его или нажми «Слушать».':'Это специальное вечернее приветствие. Прочитай его или нажми «Слушать».';
  if(t.type==='lantern'&&selected)text='Свиток выбран. Теперь нажми на '+(t.lamp==='morning'?'солнечный':'лунный')+' фонарь.';
  return conversation('cat',text,'task-dialogue tower-dialogue');
 }
 function cues(mark){const t=task();if(t.type==='tower-intro')mark('[data-do="tower-inspect"]');else if(t.type==='lantern-model')mark(studyLamp?'[data-do="tower-learn"]':`[data-do="tower-dial"][data-id="${t.lamp}"]`);else if(t.type==='lantern')mark(selected?`[data-do="tower-dial"][data-id="${t.lamp}"]`:'[data-do="tower-spell"]');else if(t.type==='review-memory')mark('[data-do="tower-memory"]');else if(t.type==='review-ready')mark('[data-do="tower-review-ready"]');}
 async function click(a,b){if(!a.startsWith('tower-'))return false;const t=task();
  if(a==='tower-rescue'){await send({type:'rescue'});return true;}
  if(d.review()||state().lastFeedback)return true;
  if(a==='tower-inspect')await send({type:'inspect-tower'});
  else if(a==='tower-dial'){
   if(t.type==='lantern-model'){if(t.lamp!==b.dataset.id){notice('Сначала открой подсвеченный фонарь.');return true;}studyLamp=b.dataset.id;sound();d.render();}
   else if(t.type==='lantern'){if(!selected){notice('Сначала выбери свиток с приветствием.');return true;}await send({type:'light-lantern',term:selected,lamp:b.dataset.id});}
  }else if(a==='tower-learn')await send({type:'learn-lantern',lamp:studyLamp});
  else if(a==='tower-spell'){selected=b.dataset.id;sound();d.render();}
  else if(a==='tower-memory')await send({type:'review-answer',term:b.dataset.id});
  else if(a==='tower-review-ready')await send({type:'finish-review'});
  return true;
 }
 return {cast,updateCast,objects,context,cues,click};
}
