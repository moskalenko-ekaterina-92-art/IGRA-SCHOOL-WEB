import {strokeShape} from './stroke-curriculum.js';
import {fullCrossingState} from './crossing-path.js';

export function pandaStones(g,v,r,{esc,terms,button}){
 const p=fullCrossingState(g,v),name=g.actorName||'Панда';
 const path=[p.start,...p.stones,p.finish].map(s=>`${s.x*10},${s.y*3}`).join(' ');
 const passed=[p.start,...p.stones.slice(0,p.done),...(p.finished?[p.finish]:[])].map(s=>`${s.x*10},${s.y*3}`).join(' ');
 const position=s=>`left:${s.x}%;top:${s.y}%`;
 return `<div class="panda-stones full-crossing ${p.correct?'panda-landed':''} ${p.finished?'panda-finished':''} ${p.wrong?'panda-fell':''}" style="--route-stone-width:${p.stoneWidth}px" data-jump-x="${p.next.x}" data-jump-y="${p.next.y}" data-miss-x="${p.miss.x}" data-miss-y="${p.miss.y}" data-finish-x="${p.arrival.x}" data-finish-y="${p.arrival.y}">
  <div class="crossing-toolbar">
   <div class="crossing-question"><small>${g.stoneWords?'НАЙДИ СЛОВО':'НАЙДИ ЧЕРТУ'}</small><strong>${esc(terms[r.expected].ru)}</strong>${r.audio?button('listen','▶ Слушать','class="panda-word-audio"'):''}</div>
   <div class="crossing-answers" role="group" aria-label="Выбери ответ для следующего прыжка">${r.graph.slice(1).map((node,i)=>`<button class="crossing-answer" data-do="lg-work-node" data-index="${i+1}" aria-label="Вариант ${i+1}" ${v.feedback||r.audio&&!v.heard.includes(v.round)?'disabled':''}>${g.stoneWords?`<b lang="zh">${esc(terms[node.term].hanzi)}</b><small>${esc(terms[node.term].pinyin||'')}</small>`:strokeShape(terms[node.term],'aria-hidden="true"')}</button>`).join('')}</div>
   <div class="panda-jump-progress"><strong>${p.done} / ${g.rounds.length}</strong><span>прыжков</span><small>${p.finished?'Берег достигнут!':p.wrong?'Начнём сначала':`Дальше: камень ${v.round+1}`}</small></div>
  </div>
  <div class="crossing-waterfield" role="group" aria-label="Весь путь: ${g.rounds.length} камней от старта до финиша">
   <svg class="crossing-route-line" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><polyline points="${path}"/><polyline class="crossing-route-done" points="${passed}"/></svg>
   <div class="crossing-pier crossing-start" style="${position(p.start)}"><b>Старт</b></div><div class="crossing-pier crossing-finish" style="${position(p.finish)}"><b>Финиш</b></div>
   ${p.stones.map((s,i)=>`<div class="panda-stepping-stone ${i<p.done?'passed ':''}crossing-route-stone ${i===p.done-1?'current':''} ${!v.feedback&&i===v.round?'next':''}" data-route-step="${i+1}" style="${position(s)}" aria-label="Камень ${i+1}${i<p.done?' — пройден':''}"><span>${i+1}</span></div>`).join('')}
   <img class="panda-river-actor" src="${g.actorName?(p.finished&&g.successHero?g.successHero:g.hero):`/IGRA-SCHOOL-WEB/hero/motion-panda-${p.finished?4:0}.webp`}" alt="${esc(name)} ${p.finished?'добрался до друга':p.wrong?'попадает в воду':p.done?'на камне '+p.done:'на старте'}" style="${position(p.actor)}">
   <img class="panda-river-fox" src="${g.friend||'/IGRA-SCHOOL-WEB/lesson05/fox.webp'}" alt="Друг ждёт на другом берегу" style="${position({...p.finish,x:p.finish.x+1})}">
   ${p.wrong?`<div class="river-splash" style="${position(p.miss)}" aria-label="${esc(name)} попадает в воду">💦</div>`:''}
  </div>
 </div>`;
}

export async function hopPanda(stage,button,alive,finish=false,correct=true){
 const root=stage.querySelector('.panda-stones'),water=root?.querySelector('.crossing-waterfield'),panda=root?.querySelector('.panda-river-actor');
 if(!panda||!water||!alive())return false;
 const target={x:Number(root.dataset[correct?'jumpX':'missX']),y:Number(root.dataset[correct?'jumpY':'missY'])};
 const origin={x:parseFloat(panda.style.left),y:parseFloat(panda.style.top)};
 const dx=(target.x-origin.x)*water.clientWidth/100,dy=(target.y-origin.y)*water.clientHeight/100;
 const quiet=stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const move=(x,y,r=0)=>`translate(calc(-50% + ${x}px),calc(-100% + ${y}px)) rotate(${r}deg)`;
 const jump=panda.animate([{transform:move(0,0)},{transform:move(dx*.45,dy*.45-46,-6),offset:.45},{transform:move(dx,dy)}],{duration:quiet?1:700,easing:'ease-in-out',fill:'forwards'});
 try{await jump.finished;}catch{return false;}
 if(!alive()||!panda.isConnected){jump.cancel();return false;}
 if(finish){
  const bankX=(Number(root.dataset.finishX)-origin.x)*water.clientWidth/100,bankY=(Number(root.dataset.finishY)-origin.y)*water.clientHeight/100;
  const landing=panda.animate([{transform:move(dx,dy)},{transform:move((dx+bankX)/2,(dy+bankY)/2-40),offset:.5},{transform:move(bankX,bankY)}],{duration:quiet?1:600,easing:'ease-in-out',fill:'forwards'});
  try{await landing.finished;}catch{return false;}
  if(!alive()||!panda.isConnected){landing.cancel();return false;}
 }
 return true;
}