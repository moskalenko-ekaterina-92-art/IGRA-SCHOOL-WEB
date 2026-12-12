import {strokeShape} from './stroke-curriculum.js';

export const bridgeReady=(g,v)=>!!g.bridgeBuild&&!!v.feedback?.correct&&v.round===g.rounds.length-1;

// Physical boards fill the opening in the original illustrated bridge.
function deck(count,total,fresh){
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],a=[594,353],b=[798,290],c=[950,343],e=[720,424];
 const pieces=Array.from({length:total},(_,i)=>{
  const u=i/total+.003,v=(i+1)/total-.003,p=[mix(a,b,u),mix(a,b,v),mix(e,c,v),mix(e,c,u)];
  if(i>=count)return '';
  return `<g class="stroke-deck-piece ${fresh&&i===count-1?'just-built':''}"><polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="url(#stroke-bridge-wood)" stroke="#fff08b" stroke-width="2"/><path d="M${p[3]} L${p[2]}" stroke="#d57d16" stroke-width="5"/></g>`;
 }).join('');
 return `<svg class="stroke-bridge-deck" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="stroke-bridge-wood" x2=".2" y2="1"><stop stop-color="#fff19a"/><stop offset=".5" stop-color="#ffce38"/><stop offset="1" stop-color="#f7a51c"/></linearGradient></defs>${pieces}</svg>`;
}

export function renderStrokeBridge(g,v,r,{b,esc,terms,w}){
 const built=Math.min(g.rounds.length,v.round+(v.feedback?.correct?1:0)),ready=bridgeReady(g,v);
 const selected=w.selected&&terms[w.selected],fresh=!!v.feedback?.correct;
 const hero=g.hero||'/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp';
 return {content:`<div class="stroke-bridge-builder ${ready?'bridge-ready':''} ${fresh?'board-added':''}">
  <section class="stroke-bridge-landscape ${g.lessonId!==1?'bridge-themed':''}" aria-label="Мост: ${built} из ${g.rounds.length} дощечек">
   ${g.sceneBackground?`<img class="crossing-scene-background" src="${esc(g.sceneBackground)}" alt="${esc(g.setting)}">`:''}
   <img class="stroke-bridge-setting" src="/IGRA-SCHOOL-WEB/art/G04.png.webp" alt="Красочный мост друзей из первого урока с недостающими дощечками">
   ${deck(built,g.rounds.length,fresh)}
   <div class="stroke-bridge-meter"><span>ДОЩЕЧКИ МОСТА</span><strong>${built} / ${g.rounds.length}</strong></div>
   <div class="stroke-bridge-friends"><img src="${esc(hero)}" alt="Строитель моста"><img src="${esc(g.helper||'/IGRA-SCHOOL-WEB/hero/motion-panda-0.webp')}" alt="Друг помогает собрать мост"></div>
   <img class="stroke-bridge-waiting" src="${esc(g.friend||'/IGRA-SCHOOL-WEB/hero/motion-rabbit-4.webp')}" alt="Друг ждёт на другом берегу">
   ${fresh?`<div class="stroke-board-flight" aria-hidden="true">${strokeShape(terms[r.expected])}</div>`:''}
   <p class="stroke-bridge-caption">${ready?'Мост собран. Пойдём к другу!':fresh?'Друзья установили новую дощечку!':esc(g.setting||'Сад дружбы')+' · Соберём мост для друзей'}</p>
  </section>
  <section class="stroke-bridge-workbench" aria-label="Выбор дощечки">
   <small>${ready?'МОСТ ГОТОВ':'НАЙДИ ЧЕРТУ'}</small>
   <h3>${ready?'Поможем друзьям перейти ручей':esc(terms[r.expected].ru)}</h3>
   ${ready?'<div class="stroke-bridge-finished-mark" aria-hidden="true">✓</div><p>Все дощечки на месте!</p>':`<div class="stroke-bridge-boards">${r.choices.map((id,i)=>b('select',strokeShape(terms[id],'aria-hidden="true"'),`data-id="${id}" class="stroke-wood-board ${w.selected===id?'selected':''}" aria-label="Дощечка ${i+1}" aria-pressed="${w.selected===id}" ${v.feedback?'disabled':''}`)).join('')}</div><p class="stroke-bridge-action-hint" role="status">${selected?'Дощечка выбрана. Положи её на мост.':'Выбери дощечку с нужной чертой.'}</p>${b('install','Положить на мост','class="primary stroke-bridge-install" '+(!selected||v.feedback?'disabled':''))}`}
  </section>
 </div>`,controls:''};
}

export async function crossStrokeBridge(stage,button,alive){
 const scene=stage.querySelector('.stroke-bridge-builder');
 if(!scene||button.disabled)return;
 button.disabled=true;button.textContent='Друзья переходят…';
 scene.classList.add('friends-crossing');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 await new Promise(resolve=>setTimeout(resolve,reduced?100:3400));
 if(!alive()||!button.isConnected)return;
 scene.classList.add('friends-arrived');
 scene.querySelector('.stroke-bridge-caption').textContent='Все на другом берегу. Спасибо за мост!';
 button.textContent='Мост пройден! Дальше →';button.dataset.do='lg-ack';button.disabled=false;
}
