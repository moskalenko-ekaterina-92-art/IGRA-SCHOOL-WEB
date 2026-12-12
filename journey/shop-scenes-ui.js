import {sceneArt} from './scene-quest-art.js';
import {shopDistance} from './shop-teaching.js';
const variants=new Set(['shopList','shopPrice','shopHave','shopPhone','shopPhrase','shopNear']);
export function renderShopScene(r,{b,esc,audio,w,terms},v){
 if(!variants.has(r.variant)&&!r.shopCounter)return null;
 const word=(id,ru=false)=>`<strong lang="zh">${esc(terms[id]?.hanzi||'')}</strong><span class="sq-pinyin">${esc(terms[id]?.pinyin||'')}</span>${ru?`<span class="sq-translation">${esc(terms[id]?.ru||'')}</span>`:''}`;
 const art=id=>sceneArt(id,esc),disabled=v.feedback?'disabled':'',done=!!v.feedback?.correct;
 const key=(d)=>b('scene-digit',d,`data-value="${d}" aria-label="Цифра ${d}" ${disabled}`);
 const keypad=`<div class="shop-keypad">${[1,2,3,4,5,6,7,8,9].map(key).join('')}${b('scene-clear','C',`aria-label="Очистить" ${disabled}`)}${key(0)}${b('scene-erase','⌫',`aria-label="Стереть последнюю цифру" ${disabled}`)}</div>`;
 const options=(ids,images=false)=>`<div class="shop-options">${ids.map(id=>b('scene-pick',(images?`<span class="shop-choice-art">${art(id)}</span>`:'')+`<span class="shop-choice-word">${word(id)}</span>`,`data-id="${id}" class="${w.selected===id?'selected':''}" ${disabled}`)).join('')}</div>`;
 let content='',controls='';
 const counter=`<img class="shop-counter-furniture" src="/IGRA-SCHOOL-WEB/lesson08/shop-counter-v3.png.webp" alt="Прилавок магазина">`,basket=`<img class="shop-basket-art" src="/IGRA-SCHOOL-WEB/lesson08/shop-basket-v3.png.webp" alt="Корзина для покупок">`;
 if(r.shopCounter){
  content=`<div class="shop-order-customer">${art(r.person||'rabbit')}<div><small>ПОКУПАТЕЛЬ ПРОСИТ</small>${word(r.request)}${audio(r.request,0,'Послушать просьбу')}</div></div><div class="shop-counter-display">${counter}<div class="shop-counter-products">${r.choices.map(id=>b('scene-add',art(id),`data-id="${id}" aria-label="Добавить: ${esc(terms[id].ru)}" ${disabled}`)).join('')}</div></div><div class="shop-large-cart"><img src="/IGRA-SCHOOL-WEB/lesson08/shop-cart-v3.png.webp" alt="Тележка покупателя"><div class="shop-cart-load">${w.draft.map(art).join('')}</div><span>${w.draft.length?'В тележке: '+w.draft.length:'Выбери вещи на прилавке'}</span></div>`;
  controls=b('scene-undo','Убрать последний',!w.draft.length||v.feedback?'disabled':'')+b('scene-submit','Проверить покупку','class="primary" '+(!w.draft.length||v.feedback?'disabled':''));
 }
 if(r.variant==='shopList'){
  const pending=r.orders.findIndex((o,i)=>(w.placed[i]?.length||0)<o.quantity),index=pending<0?r.orders.length-1:pending,o=r.orders[index];
  content=`<div class="shop-order-customer"><div class="shop-arriving-customer">${art(o.person)}</div><div><small>${esc(o.name)} · ПОКУПАТЕЛЬ ${index+1} ИЗ ${r.orders.length}</small>${word(o.request)}${audio(o.request,index,'Послушать просьбу')}</div></div><div class="shop-counter-display shop-stock">${counter}<div class="shop-counter-products">${r.choices.map(id=>b('scene-pick',art(id),`data-id="${id}" class="${w.selected===id?'selected':''}" aria-label="Выбрать: ${esc(terms[id].ru)}" ${disabled}`)).join('')}</div></div>${b('scene-give',`${basket}<span class="shop-list-basket" data-basket="${index}">${(w.placed[index]||[]).map(art).join('')}</span><b>${r.directBasket?'Нажимай на товары на прилавке':w.selected?'Положить в корзину':'Сначала выбери товар'}</b>`,`data-index="${index}" class="shop-give shop-one-basket" ${!w.selected||v.feedback?'disabled':''}`)}`;
 }
 if(r.variant==='shopPrice'){
  content=`<div class="shop-pay-layout"><div class="shop-tagged-product"><div class="shop-flight-source">${art(r.item)}</div><div class="shop-price-tag"><small>ЦЕНА</small>${word(r.price)}${audio(r.price,0,'Послушать цену')}</div></div><div class="shop-calculator"><small>КАССА · ВВЕДИ ЦЕНУ</small><output aria-live="polite">${esc(w.config.input||'0')}</output>${keypad}${b('scene-submit','Купить','class="primary shop-buy-button" '+(!w.config.input||v.feedback?'disabled':''))}</div><div class="shop-purchase-basket">${basket}<div class="shop-basket-content">${done?art(r.item):''}</div><strong>${done?'Покупка оплачена':'Твоя корзина'}</strong></div></div>`;
 }
 if(r.variant==='shopPhone'){
  content=`<div class="shop-call-layout"><div class="shop-caller">${art(r.person)}<strong>Покупатель оставляет номер</strong><p>Послушай запись над заданием. Набирай по одной цифре.</p><small>Учебный номер · 6 цифр</small></div><div class="shop-handset"><small>ЗВОНОК ПОКУПАТЕЛЮ</small><output aria-live="polite">${esc((w.config.input||'').padEnd(6,'·').split('').join(' '))}</output>${keypad}</div><div class="shop-call-help"><h3>${done?'Покупатель на связи!':'Как набирать'}</h3><p>Не пропускай нули. Повторяющиеся цифры вводи каждый раз.</p>${r.guided||w.config.help?`<div class="shop-digit-guide">${[0,1,2].map(i=>`<span><b>${i}</b>${word('phone-digit-'+i)}</span>`).join('')}</div>`:''}${b('scene-help',w.config.help?'Спрятать памятку':'Памятка о цифрах',disabled)}</div></div>`;
  controls=b('scene-submit','Позвонить герою','class="primary" '+((w.config.input||'').length!==6||v.feedback?'disabled':''));
 }
 if(r.variant==='shopHave'){
  content=`<div class="shop-have-layout"><div class="shop-inventory-owner">${art(r.person)}</div><div class="shop-inventory"><small>ВСЕ ВЕЩИ ГЕРОЯ</small><div>${r.inventory.map(art).join('')}</div></div><div class="shop-have-question">${r.request?word(r.request)+(r.guided||w.config.help?`<p>${esc(terms[r.request].ru)}</p>`:'')+audio(r.request,0,'Послушать вопрос'):'<h3>Чего у меня нет?</h3>'}</div></div>${options(r.choices,!!r.findMissing)}`;
 }
 if(r.variant==='shopPhrase'){
  content=`<div class="shop-speak-cue"><div>${Array.from({length:r.quantity},()=>art(r.item)).join('')}</div><p>Попроси у продавца эти вещи.<br>Собери фразу и скажи её вслух.</p></div>${r.guided||w.config.help?'<p class="shop-pattern">Кто → хочет → сколько и счётное слово → какая вещь</p>':''}<div class="shop-phrase-slots">${r.target.map((_,i)=>`<span>${w.draft[i]?word(w.draft[i]):'<i>…</i>'}</span>`).join('')}</div>${options(r.choices)}`;
  controls=b('scene-undo','Убрать последний',!w.draft.length||v.feedback?'disabled':'')+b('scene-help','Порядок слов',disabled)+b('scene-submit','Проверить просьбу','class="primary" '+(w.draft.length!==r.target.length||v.feedback?'disabled':''));
 }
 if(r.variant==='shopNear'){
  content=`<div class="shop-distance-cue">${word(r.request)}${audio(r.request,0,'Послушать')}</div>`+shopDistance(art,b('scene-pick','Выбрать предмет',`data-id="this" class="shop-cabinet-select" ${disabled}`),b('scene-pick','Выбрать предмет',`data-id="that" class="shop-cabinet-select" ${disabled}`),r.item);
 }
 return {content:`<div class="scene-quest shop-scene shop-${r.variant} ${done?'shop-success':''}">${r.mission?`<span class="shop-mission-badge">Покупатель ${r.mission} из 3</span>`:''}${content}</div>`,controls};
}
export async function animateShopAction(stage,r,w,b,kind,alive){
 let source,target;
 if(r.variant==='shopList'&&r.directBasket&&kind==='scene-pick'){source=b.querySelector('.sq-object');target=stage.querySelector('.shop-list-basket');}
 if(r.shopCounter&&kind==='scene-add'){source=b.querySelector('.sq-object');target=stage.querySelector('.shop-cart-load');}
 if(r.variant==='shopPrice'&&kind==='scene-submit'&&w.config?.input===r.amount){source=stage.querySelector('.shop-flight-source');target=stage.querySelector('.shop-basket-content');}
 if(r.variant==='shopList'&&kind==='scene-give'&&r.orders[Number(b.dataset.index)]?.item===w.selected){source=stage.querySelector('.shop-stock [data-id="'+w.selected+'"] .sq-object');target=b.querySelector('.shop-list-basket');}
 if(!source||!target)return;
 const from=source.getBoundingClientRect(),to=target.getBoundingClientRect(),clone=source.cloneNode(true);
 clone.classList.add('shop-flying-item');Object.assign(clone.style,{position:'fixed',left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px',zIndex:10000,pointerEvents:'none'});document.body.appendChild(clone);
 const dx=to.left+to.width/2-from.left-from.width/2,dy=to.top+to.height/2-from.top-from.height/2;
 const animation=clone.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.5}px,${dy*.5-70}px) scale(.8)`},{transform:`translate(${dx}px,${dy}px) scale(.55)`}],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:800,easing:'ease-in-out',fill:'forwards'});
 try{await animation.finished;}catch{}finally{clone.remove();}return alive();
}
