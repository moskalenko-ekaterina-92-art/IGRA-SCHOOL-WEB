// Small story games share lesson validation, audio gates and saved progress.
export function createForestGames(d,api){
 const {number:n,state,task,label,listen}=api,key=({3:'lessonThree',4:'lessonFour',5:'lessonFive'})[n],prefix=`l${n}-`;
 const titles={worm:'Звуковые червячки для птенца',branch:'Веточки для почтового мостика',nuts:'Запасы для белочек',fish:'Рыбки школьного пруда',fox:'Таблички для праздника',panda:'Переправа Игра-панды'};
 const landing=[[-1,95,555],[0,418,395],[1,566,395],[2,714,395],[3,862,395]];
 const point=i=>landing.find(p=>p[0]===i)?.slice(1)||[95,555];
 let timer=0,generation=0,animations=[],animating=false;
 const accepts=t=>t?.type===prefix+'choice'&&Object.hasOwn(titles,t.game);
 const art=(src,alt)=>`<img src="${src}" alt="${alt}" draggable="false">`;
 const basket=count=>`<div class="forest-basket" aria-label="Корзинка белочек"><i></i><div>Орешки: ${count} / 6</div></div>`;
 function markup(t,s){
  const f=s.feedback,heard=!t.audio||s.heard.includes(t.id),blocked=!!f||!heard;
  const choices=t.choices.map((id,i)=>`<button class="forest-item ${f?.selected===id?'chosen':''} ${f?.selected===id?(f.correct?'correct':'retry'):''}" data-do="${prefix}answer" data-answer="${id}" style="--i:${i}" ${blocked?'disabled':''} aria-label="${d.esc((t.game==='panda'?'Камень: ':t.game==='fish'?'Рыбка: ':t.game==='nuts'?'Орешек: ':t.game==='worm'?'Червячок: ':t.game==='branch'?'Веточка: ':'Табличка: ')+(d.game()[({3:'lessonThreeTerms',4:'lessonFourTerms',5:'lessonFiveTerms'})[n]][id].pinyin))}">${t.game==='panda'?'':art(t.game==='worm'?'/IGRA-SCHOOL-WEB/lesson03/sound-worm.webp':t.game==='branch'?'/IGRA-SCHOOL-WEB/lesson03/stroke-branch.webp':t.game==='fox'?'/IGRA-SCHOOL-WEB/lesson05/fox-sign.webp':`/IGRA-SCHOOL-WEB/lesson04/${t.game==='nuts'?'sound-nut':'stroke-fish'}.webp`,t.game==='fox'?'Лисёнок держит табличку':t.game==='nuts'?'Орешек со слогом':t.game==='worm'?'Червячок со слогом':t.game==='branch'?'Веточка с чертой':'Рыбка с чертой')}<span>${label(id)}</span></button>`).join('');
  let html=`<div class="forest-game forest-${t.game} ${f?'has-feedback':''}" data-forest-step="${d.esc(t.id)}"><div class="forest-options count-${t.choices.length}">${choices}</div>`;
  if(t.game==='nuts')html+=`<div class="forest-squirrel left">${art('/IGRA-SCHOOL-WEB/lesson04/squirrel.webp','Белочка ждёт орешки')}</div><div class="forest-squirrel right">${art('/IGRA-SCHOOL-WEB/lesson08/squirrel.webp','Друг белочки ждёт орешки')}</div>${basket(s.forestCollections?.nuts?.length||0)}`;
  if(t.game==='worm')html+=`<div class="forest-postbird">${art('/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp','Почтовый птенец ждёт червячков')}</div><div class="forest-basket"><i></i><div>Червячки: ${s.forestCollections?.worm?.length||0} / 6</div></div>`;
  if(t.game==='branch')html+=`<div class="forest-bridge" aria-label="Мостик из найденных веточек">${Array.from({length:3},(_,i)=>`<img src="/IGRA-SCHOOL-WEB/lesson03/stroke-branch.webp" alt="${i<(s.forestCollections?.branch?.length||0)?'Уложенная веточка':'Место веточки'}" class="${i<(s.forestCollections?.branch?.length||0)?'built':''}">`).join('')}</div>`;
  if(t.game==='fish')html+=`<p class="forest-catch-count">Рыбки: ${s.forestCollections?.fish?.length||0} / 3</p>`+'<div class="forest-net" role="img" aria-label="Сачок для правильной рыбки"><i></i></div>';
  if(t.game==='panda'){
   const [x,y]=point(f?.jump?.from??s.riverPosition??-1);
   html+=`<div class="forest-panda" style="left:${x-57}px;top:${y-155}px">${art('/IGRA-SCHOOL-WEB/hero/motion-panda-0.webp','Игра-панда перепрыгивает на камень с нужной чертой')}</div><div class="forest-ripples" aria-hidden="true"></div><div class="forest-river-friend">${art('/IGRA-SCHOOL-WEB/lesson05/fox.webp','Лисёнок ждёт Панду на другом берегу')}</div><p class="forest-river-note">Нажми на камень с нужной чертой</p>`;
  }
  html+='</div>';
  if(f)html+=`<div class="forest-feedback ${f.correct?'correct':'retry'}" role="status"><strong>${f.correct?'✓ Правильно!':'Попробуй ещё раз'}</strong><span>${f.correct?({worm:'Червячок вернулся к птенцу!',branch:'Ещё одна веточка в мостике!',fox:'Лисёнок нашёл нужную табличку.',nuts:'Орешек — в корзинке!',fish:'Нужная рыбка поймана!',panda:'Панда перепрыгнул на верный камень.'})[t.game]:'Нужный знак: '+d.esc(d.game()[({3:'lessonThreeTerms',4:'lessonFourTerms',5:'lessonFiveTerms'})[n]][f.term].hanzi)+' · '+d.esc(d.game()[({3:'lessonThreeTerms',4:'lessonFourTerms',5:'lessonFiveTerms'})[n]][f.term].pinyin)}</span></div><div class="forest-controls">${!f.correct?listen(f.term):''}${d.primary(prefix+'ack',f.correct?'Дальше':'Попробовать снова','disabled')}</div>`;
  else if(t.audio)html+=`<div class="forest-controls">${d.primary(prefix+'play',heard?'▶ Послушать ещё раз':'▶ Слушать слог')}${d.secondary(prefix+'play-slow','▶ Медленно')}<small>${heard?t.game==='worm'?'Поймай червячка с услышанным слогом.':t.game==='nuts'?'Выбери орешек с услышанным слогом.':'Выбери табличку с услышанным слогом.':'Сначала прослушай запись до конца.'}</small></div>`;
  return html;
 }
 function dispose(){generation++;clearTimeout(timer);animations.forEach(a=>a.cancel());animations=[];animating=false;}
 function bind(t,s){
  if(!accepts(t)||!s.feedback)return;
  const f=s.feedback,token=generation,root=d.stage.querySelector('.forest-game');if(!root)return;
  const reduced=d.stage.classList.contains('quiet')||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const selected=root.querySelector('.chosen');animating=true;
  if(t.game==='panda'&&f.jump){
   const el=root.querySelector('.forest-panda'),from=point(f.jump.from),to=f.correct?point(f.jump.to):[from[0]+65,from[1]+110],dx=to[0]-from[0],dy=to[1]-from[1];
   animations.push(el.animate(reduced?[{opacity:.4},{opacity:1,transform:`translate(${(f.correct?to:point(-1))[0]-from[0]}px,${(f.correct?to:point(-1))[1]-from[1]}px)`}]:[
    {transform:'translate(0,0)',opacity:1},
    {transform:`translate(${dx*.45}px,${Math.min(-95,dy-75)}px) rotate(-6deg)`,offset:.4,opacity:1},
    {transform:`translate(${dx}px,${dy}px)`,offset:f.correct?1:.73,opacity:f.correct?1:0},
    ...(!f.correct?[{transform:`translate(${95-from[0]}px,${555-from[1]}px)`,opacity:0,offset:.86},{transform:`translate(${95-from[0]}px,${555-from[1]}px)`,opacity:1}]:[])
   ],{duration:reduced?180:f.correct?1000:1450,easing:'ease-in-out',fill:'forwards'}));
   if(!f.correct){const splash=root.querySelector('.forest-ripples');splash.style.left=to[0]-45+'px';splash.style.top=to[1]-30+'px';splash.classList.add('splash');}
  }else if(selected&&f.correct&&['nuts','fish','worm','branch'].includes(t.game)){
   const target=root.querySelector(t.game==='branch'?'.forest-bridge':['nuts','worm'].includes(t.game)?'.forest-basket':'.forest-net'),a=selected.getBoundingClientRect(),b=target.getBoundingClientRect(),scale=d.stage.getBoundingClientRect().width/1280;
   const dx=(b.x+b.width/2-a.x-a.width/2)/scale,dy=(b.y+b.height/2-a.y-a.height/2)/scale;
   selected.style.zIndex=8;
   animations.push(selected.animate(reduced?[{opacity:1},{opacity:0}]:[{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.3}px,${dy*.15-25}px) scale(.85)`,offset:.35,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.25)`,opacity:0}],{duration:reduced?180:1100,easing:'ease-in',fill:'forwards'}));
   target.classList.add('caught');
  }else if(selected)animations.push(selected.animate(f.correct?[{transform:'translateY(0)'},{transform:'translateY(-17px)'},{transform:'translateY(0)'}]:[{transform:'rotate(0)'},{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'rotate(0)'}],{duration:reduced?180:650}));
  // Do not advance a different lesson, a preview page, or a hidden/modal scene.
  const ready=()=>{
   const now=d.game().state;
   if(token!==generation||now.activeLesson!==n||now.practice?.active||now[key]?.feedback?.step!==f.step||!root.isConnected)return;
   animating=false;const button=d.stage.querySelector(`[data-do="${prefix}ack"]`);if(button)button.disabled=false;
   if(document.hidden||document.querySelector('#overlay:not(:empty)')||!d.canSend()||document.getElementById('speech-player')?.paused===false){timer=setTimeout(ready,250);return;}
   d.send({type:prefix+'ack'});
  };
  timer=setTimeout(ready,f.correct?1700:3400);
 }
 function click(action){return action===prefix+'ack'&&animating;}
 return{accepts,title:id=>titles[id],markup,bind,dispose,click};
}
