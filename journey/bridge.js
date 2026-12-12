// G04 renders physical word-planks and a persistent bridge; the original reducer judges answers.
export function createBridgeUI(d){
 const {esc,hero,term,primary,secondary,conversation,catWorld,send,sound,notice}=d;
 let preview=false,previousCount=null,previousTask='';
 const state=()=>d.game().state,task=()=>d.game().task;
 const points={rabbit:[[450,468],[585,418],[585,418],[982,273],[982,273]],party:[[400,505],[400,505],[718,365],[718,365],[1065,263]]};
 function actor(name){const s=state(),n=Math.min(4,s.rings),p=points[name][n],happy=n>0;return `<div class="bridge-runner ${name} ${happy?'happy':''}" data-runner="${name}" style="left:${p[0]}px;top:${p[1]}px;--runner-scale:${n===4||name==='rabbit'&&n>=3?.82:1}"><span class="runner-shadow"></span><span class="runner-body">${(name==='rabbit'?['rabbit']:['panda','dragon']).map(id=>`<span class="runner-hero">${hero(id,'0',id==='rabbit'?'Игра-кролик':id==='panda'?'Игра-панда':'Искорка')}${hero(id,'4','')}</span>`).join('')}</span></div>`;}
 function cast(){return catWorld().replace('lucy-world','lucy-world'+(state().bridgeCrossed?' crossed':''))+actor('rabbit')+actor('party');}
 function updateCast(host){const s=state(),n=Math.min(4,s.rings);for(const el of host.querySelectorAll('[data-runner]')){const p=points[el.dataset.runner][n],moved=el.style.left!==p[0]+'px'||el.style.top!==p[1]+'px';el.style.left=p[0]+'px';el.style.top=p[1]+'px';el.style.setProperty('--runner-scale',n===4||el.dataset.runner==='rabbit'&&n>=3?'.82':'1');el.classList.toggle('happy',n>0);if(moved){el.classList.add('moving');setTimeout(()=>el.classList.remove('moving'),1500);}}
 const lucy=host.querySelector('.lucy-world');if(lucy){const crossed=lucy.classList.contains('crossed');lucy.classList.toggle('crossed',s.bridgeCrossed);if(s.bridgeCrossed&&!crossed){lucy.classList.add('crossing');setTimeout(()=>lucy.classList.remove('crossing'),3250);}}
 }
 function deck(){const n=Math.min(4,state().rings),fresh=previousCount!==null&&n>previousCount;previousCount=n;
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],a=[594,353],b=[798,290],c=[950,343],e=[720,424];
 let pieces='';for(let i=0;i<n;i++){const u=i/4+.012,v=(i+1)/4-.012,p=[mix(a,b,u),mix(a,b,v),mix(e,c,v),mix(e,c,u)];pieces+=`<g class="bridge-segment ${fresh&&i===n-1?'new':''}"><polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="url(#bridge-wood)" stroke="#fff08b" stroke-width="3"/><path d="M${p[3]} L${p[2]}" stroke="#d57d16" stroke-width="8"/><path d="M${mix(p[0],p[3],.35)} L${mix(p[1],p[2],.35)}" stroke="#f2b440" stroke-width="2" opacity=".8"/></g>`;}
 return `<svg class="bridge-deck" viewBox="0 0 1280 720" aria-hidden="true"><defs><linearGradient id="bridge-wood" x2=".2" y2="1"><stop stop-color="#fff19a"/><stop offset=".5" stop-color="#ffce38"/><stop offset="1" stop-color="#f7a51c"/></linearGradient></defs>${pieces}${n===4?'<path class="bridge-glimmer" d="M430 465 Q735 315 1068 250"/>':''}</svg>`;
 }
 function objects(review){const s=state(),t=task();if(previousTask!==t.id){if(t.type==='pattern')preview=false;previousTask=t.id;}
 let html=deck()+`<div class="bridge-progress" aria-label="Восстановлено частей моста: ${s.rings} из 4"><small>ВОЛШЕБНЫЕ СВЯЗИ</small><span>${[0,1,2,3].map(i=>`<i class="${i<s.rings?'lit':''}"></i>`).join('')}</span><b>${s.rings} / 4</b></div>`;
 if(review)return html;
 if(t.type==='bridge-intro')return html+`<button class="bridge-gap" data-do="bridge-inspect" aria-label="Осмотреть разрыв моста"><span>✦</span><b>Что случилось с мостом?</b></button>`;
 if(t.type==='pattern')return html+`<section class="bridge-model one"><small>ОДИН ДРУГ</small><div class="model-heroes">${hero('rabbit','0','Один кролик')}</div>${term('PHR-01')}</section><button class="bridge-suffix" data-do="bridge-preview" aria-label="Добавить часть слова для нескольких людей"><b lang="zh">们</b><em>men</em></button><section class="bridge-model many ${preview?'revealed':''}"><small>НЕСКОЛЬКО ДРУЗЕЙ</small><div class="model-heroes">${hero('panda','0','Панда')}${hero('dragon','0','Искорка')}</div>${preview?term('PHR-02'):'<span class="model-question">?</span><p>Нажми на часть слова в центре</p>'}</section><div class="bridge-pattern-go">${primary('bridge-pattern','Понятно! Чиним мост',preview?'':'disabled')}</div>`;
 if(t.type==='assemble'){
  const count=t.recipient==='friend'?2:3;
  html+=`<div class="bridge-word-bank">${t.tiles.map((id,i)=>{const v=d.game().terms[id],used=s.draft.includes(id);return `<button class="word-plank plank-${i} ${used?'used':''}" data-do="bridge-tile" data-id="${id}" ${used||s.lastFeedback?'disabled':''} aria-label="Дощечка: ${esc(v.ru)}"><b lang="zh">${esc(v.hanzi)}</b><em>${esc(v.pinyin)}</em></button>`;}).join('')}</div>`;
  if(!s.lastFeedback)html+=`<section class="assembly-beam" aria-label="Собранное приветствие"><span class="beam-caption">${t.recipient==='friend'?'ОДНОМУ ДРУГУ':'НЕСКОЛЬКИМ ДРУЗЬЯМ'}</span><div class="beam-slots">${Array.from({length:count},(_,i)=>{const id=s.draft[i],v=d.game().terms[id];return `<button class="beam-slot ${id?'filled':''}" data-do="bridge-remove" data-index="${i}" ${id?'':'disabled'} aria-label="${id?'Убрать часть '+esc(v.ru):'Место '+(i+1)}">${id?`<b lang="zh">${esc(v.hanzi)}</b><em>${esc(v.pinyin)}</em>`:'<span>✦</span>'}</button>`;}).join('')}</div></section><div class="bridge-send">${secondary('bridge-clear','Собрать заново',s.draft.length?'':'disabled')}${primary('bridge-send','Передать приветствие',s.draft.length?'':'disabled')}</div>`;
 }
 if(t.type==='bridge-cross')html+=`<div class="bridge-cross-action">${primary('bridge-cross','Перейти мост')}</div>`;
 if(t.type==='complete'||t.id==='G04-travel')html+=`<div class="bridge-reward" aria-label="Награда: нефритовая печать моста"><span class="jade-seal">✦</span><b>Кубок дружбы</b></div><div class="bridge-finish-actions">${t.id==='G04-travel'?primary('travel','К Башне двух времён','data-to="G05"'):primary('result','Мост пройден!')}${secondary('bridge-replay','Повторить мост')}</div>`;
 return html;
 }
 function renderContext(){const t=task();const text=t.type==='pattern'?(preview?'Часть слова объединяет людей: теперь приветствие обращено к нескольким друзьям.':'Сравним приветствия одному и нескольким. Нажми на часть слова в центре.'):t.type==='complete'?'Мост восстановлен, друзья вместе! Цыпа увидел наш свет. Путь к башне — следующий этап.':t.text;return conversation('cat',text,'task-dialogue bridge-dialogue');}
 function cues(mark){const t=task();if(t.type==='bridge-intro')mark('[data-do="bridge-inspect"]');else if(t.type==='pattern')mark(preview?'[data-do="bridge-pattern"]':'[data-do="bridge-preview"]');else if(t.type==='assemble'){mark('.word-plank:not(:disabled)');if(state().draft.length)mark('[data-do="bridge-send"]');}else if(t.type==='bridge-cross')mark('[data-do="bridge-cross"]');else if(t.type==='complete')mark('[data-do="result"]');}
 async function click(a,b){if(!a.startsWith('bridge-'))return false;const t=task(),s=state();if(a==='bridge-replay'){await send({type:'restart-bridge'});return true;}if(s.lastFeedback||d.review())return true;
 if(a==='bridge-inspect')await send({type:'inspect-bridge'});
 else if(a==='bridge-preview'){preview=true;sound();d.render();}
 else if(a==='bridge-pattern'){if(preview)await send({type:'learn-pattern'});}
 else if(a==='bridge-tile'){const count=t.recipient==='friend'?2:3;if(s.draft.length>=count){notice('Убери лишнюю дощечку с балки или начни заново.');return true;}await send({type:'draft',tiles:[...s.draft,b.dataset.id]});}
 else if(a==='bridge-remove')await send({type:'draft',tiles:s.draft.filter((_,i)=>i!==Number(b.dataset.index))});
 else if(a==='bridge-clear')await send({type:'draft',tiles:[]});
 else if(a==='bridge-send')await send({type:'send-assembly',recipient:t.recipient});
 else if(a==='bridge-cross')await send({type:'cross-bridge'});
 return true;
 }
 return {cast,objects,updateCast,renderContext,cues,click};
}
