export function marketOrder(items,d){
 return items.map(x=>`<span class="lg-order-line">${[x.number,x.measure,x.id].map(id=>`<span>${d.label(id)}</span>`).join('')}</span>`).join('');
}
export function renderMarket(g,v,d){
 const r=g.rounds[v.round],reply=v.marketPhase==='reply',heard=!r.audio||v.heard.includes(v.round),button=d.button;
 const object=id=>`<span class="lg-shop-object">${d.object(id)}</span>`;
 const list=g.mode==='collect'?marketOrder(r.items,d):r.items.map(x=>`<span class="lg-counter-order"><b>${x.count}</b>${d.label(x.id)}</span>`).join('');
 const shelf=r.choices.map(id=>`<div class="lg-product">${button('basket-add',object(id),`data-id="${id}" aria-label="В корзину: ${d.esc(d.terms()[id].ru)}" ${!heard||reply?'disabled':''}`)}${d.label(id)}<div class="lg-quantity">${button('basket-remove','−',`data-id="${id}" aria-label="Вернуть на полку: ${d.esc(d.terms()[id].ru)}" ${!heard||reply||!v.basket?.[id]?'disabled':''}`)}<output aria-live="polite">${v.basket?.[id]||0}</output>${button('basket-add','+',`data-id="${id}" aria-label="Добавить: ${d.esc(d.terms()[id].ru)}" ${!heard||reply||v.basket?.[id]>=6?'disabled':''}`)}</div></div>`).join('');
 const basket=Object.entries(v.basket||{}).filter(([,n])=>n>0).map(([id,n])=>`<div>${object(id)}<b>× ${n}</b></div>`).join('');
 const measures=g.mode==='counter'&&!reply?`<div class="lg-shop-measures"><b>Выбери счётное слово</b>${r.items.map(x=>`<div>${['zhang','item'].map(id=>button('measure',d.label(id),`data-id="${x.id}" data-answer="${id}" class="${v.measures?.[x.id]===id?'selected':''}" aria-pressed="${v.measures?.[x.id]===id}" ${heard?'':'disabled'}`)).join('')}</div>`).join('')}</div>`:'';
 const replies=reply?`<div class="lg-shop-replies"><b>Корзина готова. Ответь покупателю.</b>${r.replies.map(id=>button('reply',d.label(id),`data-answer="${id}"`)).join('')}</div>`:'';
 return `<div class="lg-shop-guest">${d.actor('squirrel-girl')}<span>Для солнечного показа</span></div><div class="lg-shopping-list"><small>${g.mode==='collect'?'СПИСОК ПОКУПОК':'НУЖНО СОБРАТЬ'}</small>${list}</div><div class="lg-shop-shelf">${shelf}</div><div class="lg-shopping-cart"><div>${basket||'<span class="lg-empty-cart">Корзина пока пустая</span>'}</div><i></i><i></i></div>${measures}${replies}`;
}
