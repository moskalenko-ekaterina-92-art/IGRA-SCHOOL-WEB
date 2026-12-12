export function createLakeUI(d){
 const {hero,catWorld,conversation,portrait,primary,secondary,esc,send,playRecording}=d;
 const signs=['¯','´','ˇ','`'],forms={a:['ā','á','ǎ','à'],o:['ō','ó','ǒ','ò'],e:['ē','é','ě','è'],wu:['wū','wú','wǔ','wù'],yu:['yū','yú','yǔ','yù']};
 let last='',base=null,tone=null,jumpTimer,animating=false;
 const landing=[[95,555],[270,438],[418,438],[566,438],[714,438],[862,438],[1010,438],[1095,495],[1100,555]];
 const g=()=>d.game(),s=()=>g().state.lake,t=()=>g().task,p=id=>g().phonetics[id];
 const listen=(action='lake-listen',label='▶ Слушать')=>`<button class="listen-word ear-listen" data-do="${action}" aria-pressed="false">${label}</button>`;
 function cast(){return `<div class="lake-jumper">${hero('cat','0','Люси прыгает через озеро')}</div><div class="lake-splash" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>`+`<div class="lake-chick">${hero('chick','4','Игра-цыпа слушает озеро')}</div>`;}
 function updateCast(host){
  const cat=host.querySelector('.lake-jumper'),splash=host.querySelector('.lake-splash');if(!cat)return;
  const f=s().feedback,j=f?.jump,n=s().jumpStreak??s().progress.mainDone,key=j?f.step+':'+j.run+':'+f.correct:'rest:'+n;
  if(cat.dataset.jump===key)return;cat.dataset.jump=key;clearTimeout(jumpTimer);animating=false;
  cat.getAnimations().forEach(a=>a.cancel());splash.classList.remove('splashing');
  const point=landing[n]||landing[0];cat.style.left=point[0]-65+'px';cat.style.top=point[1]-175+'px';
  if(!j)return;
  const from=landing[j.from]||landing[0],to=j.fall?[from[0]+78,from[1]+115]:landing[j.to];
  cat.style.left=from[0]-65+'px';cat.style.top=from[1]-175+'px';
  const dx=to[0]-from[0],dy=to[1]-from[1],duration=j.fall?1350:950;animating=true;
  cat.animate([{transform:'translate(0,0) rotate(0deg)',clipPath:'inset(0)'},{transform:`translate(${dx*.45}px,${Math.min(-95,dy-90)}px) rotate(${j.fall?12:-5}deg)`,clipPath:'inset(0)',offset:.4},{transform:`translate(${dx*.9}px,${dy*.65}px) rotate(${j.fall?22:0}deg)`,clipPath:'inset(0)',offset:.78},{transform:`translate(${dx}px,${dy}px) rotate(${j.fall?30:0}deg)`,clipPath:j.fall?'inset(0 0 100% 0)':'inset(0)',offset:1}],{duration,easing:'cubic-bezier(.4,0,.65,1)',fill:'forwards'});
  if(j.fall){splash.style.left=to[0]-75+'px';splash.style.top=from[1]+35+'px';splash.classList.add('splashing');}
  jumpTimer=setTimeout(()=>{animating=false;const b=document.querySelector('[data-do="lake-ack"]');if(b)b.disabled=false;},duration);
 }
 function objects(review){const task=t(),state=s();if(task.id!==last){last=task.id;base=task.base;tone=null;}const f=state.feedback,total=state.roundTotal,progress=state.progress;
 let html=`<div class="lake-mode"><b>СЛУШАЕМ И ВЫБИРАЕМ</b><span>${progress.phase==='review'?'Повтор ошибок: '+progress.reviewDone+' / '+progress.reviewTotal:'Основные: '+progress.mainDone+' / '+progress.mainTotal}</span><small>${progress.phase==='review'?'Основные задания: 8 / 8':'Попытка '+((state.falls||0)+1)+' · прыжки до друга'}</small></div><svg class="lake-thread" viewBox="0 0 1280 720" aria-label="Свет озера: ${state.lights} из ${total}">${Array.from({length:total},(_,i)=>`<circle class="${i<state.lights?'lit':''}" cx="${230+i*816/(total-1)}" cy="466" r="10"/>`).join('')}</svg>`;
 if(review)return html;
 if(task.type==='lake-complete')return html+`<div class="lake-seal"><span class="jade-seal">✦</span><b>Кубок озера</b></div><div class="lake-finish">${primary('workshop-start','В мастерскую')}${secondary('lake-return','К друзьям')}${secondary('lake-restart','Повторить озеро')}</div>`;
 html+=`<div class="lake-return-shortcut">${secondary('lake-return','К друзьям')}</div>`;
 if(f)return html;
 if(task.type==='lake-intro')return html+`<div class="ear-intro"><h2>Послушай четыре тона</h2><div class="ear-examples">${['L-ear-3','L-ear-1','L-ear-4','L-ear-2'].map((id,i)=>`<button data-do="lake-example" data-id="${id}" aria-label="Послушать образец: ${i+1} тон"><b>${forms.a[i]}</b><span>${i+1} тон</span><small>▶ Слушать</small></button>`).join('')}</div><p>8 прыжков до друга. Ошибка — плюх! — и снова со старта.</p></div><div class="lake-start">${primary('lake-enter','Начать испытания')}</div>`;
 const heard=state.heard.includes(task.id),single=task.type==='lake-listen-tone';
 html+=`<div class="ear-playfield"><div class="ear-tone-options" aria-label="Выбери знак тона">${signs.map((sign,i)=>`<button data-do="lake-ear-tone" data-tone="${i+1}" ${!heard||(!single&&!base)?'disabled':''} class="${tone===i+1?'selected':''}" aria-label="${i+1} тон"><b>${sign}</b><span>${i+1} тон</span></button>`).join('')}</div><div class="ear-letter" aria-label="Твой выбор">${esc(base?(tone?forms[base][tone-1]:base):'?')}</div>${!single?`<div class="ear-syllables" aria-label="Выбери слог">${task.choices.map(b=>`<button data-do="lake-ear-base" data-base="${b}" ${!heard?'disabled':''} aria-pressed="${base===b}">${esc(b)}</button>`).join('')}</div>`:'<p class="ear-hint">Выбери один знак над a</p>'}</div><div class="ear-controls">${listen('lake-listen',heard?'▶ Послушать ещё раз':'▶ Слушать')}${!single?primary('lake-ear-submit','Проверить',!heard||!base||!tone?'disabled':''):''}<small>${heard?'Можно отвечать. Запись можно включить снова.':'Прослушай запись до конца — затем откроется выбор.'}</small></div>`;
 return html;
 }
 function context(){const task=t(),f=s().feedback;if(!f)return conversation('cat',task.text,'task-dialogue lake-dialogue');const v=p(f.expected);return `<section class="conversation bridge-feedback lake-feedback ${f.correct?'':'error'}"><div class="bridge-fb-speaker">${portrait('cat')}<strong>${f.correct?'Верно — прыжок вперёд!':'Плюх! Вернёмся на старт'}</strong><p>${f.correct?'Люси ближе к другу.':'Послушай образец. Снова пройдём дорожку от начала.'}</p></div><div class="lake-answer"><b>${esc(v.pinyin)}</b><span>${esc(v.label)}</span></div><div class="bridge-fb-actions">${listen('lake-replay-audio','▶ Послушать ответ')}${primary('lake-ack',f.correct?'Следующий прыжок':'Прыгать сначала',animating?'disabled':'')}</div></section>`;}
 function cues(mark){if(s().feedback)mark('[data-do="lake-ack"]');else if(t().type==='lake-intro')mark('[data-do="lake-enter"]');else if(t().type==='lake-complete')mark('[data-do="workshop-start"]');else if(!s().heard.includes(t().id))mark('[data-do="lake-listen"]');else if(t().type==='lake-listen-tone'||base&&!tone)mark('[data-do="lake-ear-tone"]:not(:disabled)');else if(!base)mark('[data-do="lake-ear-base"]');else mark('[data-do="lake-ear-submit"]');}
 async function click(a,b){if(!a.startsWith('lake-'))return false;if(['lake-start','lake-return','lake-restart','lake-enter','lake-ack'].includes(a)){if(a==='lake-ack'){if(animating)return true;base=t().base;tone=null;}await send({type:a});return true;}if(d.review())return true;const task=t();
 if(a==='lake-listen'){const step=task.id;await playRecording(task.audio,b,async()=>{if(t().id===step&&!s().feedback)await send({type:'lake-listened',step});});}
 else if(a==='lake-example')await playRecording('/IGRA-SCHOOL-WEB/phonetic/'+b.dataset.id,b);
 else if(a==='lake-replay-audio')await playRecording(s().feedback.audio,b);
 else if(a==='lake-ear-base'){base=b.dataset.base;tone=null;d.render();}
 else if(a==='lake-ear-tone'){tone=Number(b.dataset.tone);if(task.type==='lake-listen-tone')await send({type:'lake-listen-answer',base:'a',tone});else d.render();}
 else if(a==='lake-ear-submit')await send({type:'lake-listen-answer',base,tone});return true;
 }
 return {cast,updateCast,objects,context,cues,click};
}
