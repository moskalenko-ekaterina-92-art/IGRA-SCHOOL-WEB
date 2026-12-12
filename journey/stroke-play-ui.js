import {strokeShape} from './stroke-curriculum.js';
import {strokeEndpoints} from './stroke-play-content.js';
import {renderStrokeBridge} from './stroke-bridge-ui.js';
export function strokeProgress(theme,count,total=10,hero='/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp'){
 if(theme==='bridge')return `<div class="stroke-bridge-scene" style="--bridge-progress:${Math.min(1,count/total)}" aria-label="Мост: восстановлено ${count} из ${total}"><div class="bridge-water"></div><img class="stroke-bridge-art" src="/IGRA-SCHOOL-WEB/mechanics-art/treasure-bridge.png.webp" alt="Мост через ручей"><img class="stroke-bridge-traveller" src="${hero}" alt="Герой проходит по мосту"><div class="bridge-repaired" aria-hidden="true">${Array.from({length:Math.min(6,Math.ceil(count/total*6))},()=>'<i>✦</i>').join('')}</div></div>`;
 const [src,title]={garden:['/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp','Цветущий сад'],post:['/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp','Посылки для друзей'],workshop:['/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door.png.webp','Открываем мастерскую'],lantern:['/IGRA-SCHOOL-WEB/adventure-lantern.webp','Зажигаем фонарики'],bridge:['/IGRA-SCHOOL-WEB/mechanics-art/treasure-bridge.png.webp','Строим мост']}[theme]||['/IGRA-SCHOOL-WEB/adventure-chest.webp','Находки для друзей'];
 return `<div class="stroke-progress-world stroke-theme-${theme}" aria-label="${title}: ${count} из ${total}"><img src="${src}" alt=""><div class="stroke-progress-label"><b>${title}</b><progress max="${total}" value="${count}"></progress></div><strong>${count} / ${total}</strong></div>`;
}
export function brushRoute(s,reverse=false){
 let {start,end}=strokeEndpoints(s);if(reverse)[start,end]=[end,start];
 return `<svg viewBox="0 0 200 120" class="named-stroke stroke-brush-route" aria-hidden="true"><path d="${s.path||s.strokePath}"/><circle cx="${start[0]}" cy="${start[1]}" r="10" class="stroke-route-start"/><circle cx="${end[0]}" cy="${end[1]}" r="10" class="stroke-route-end"/></svg>`;
}
export function renderStrokePlay(g,v,r,{b,esc,terms,w}){
 if(g.bridgeBuild)return renderStrokeBridge(g,v,r,{b,esc,terms,w});
 const progress=strokeProgress(g.strokeTheme,v.round+(v.feedback?.correct?1:0),g.rounds.length,g.hero);
 const shape=id=>strokeShape(terms[id],'aria-hidden="true"');
 const option=id=>shape(id)+(r.variant==='memory'?`<small class="stroke-option-name">${esc(terms[id].ru)}</small>`:'');
 let body='';
 if(r.variant==='sort')body=`<div class="stroke-sort-board"><div class="stroke-sort-pieces">${r.cargo.map((id,i)=>b('select',option(id),`data-id="${id}" class="stroke-piece ${w.selected===id?'selected':''} ${w.matches[id]?'placed':''}" ${w.matches[id]?'disabled':''} aria-label="Деталь ${i+1}"`)).join('')}</div><div class="stroke-sort-destinations">${r.stations.map(id=>b('place',`<span>${esc(terms[id].ru)}</span><i>${w.matches[id]?shape(id):'＋'}</i>`,`data-id="${id}" class="stroke-place ${w.matches[id]?'filled':''}" ${!w.selected||w.matches[id]?'disabled':''} aria-label="Положить: ${esc(terms[id].ru)}"`)).join('')}</div></div>`;
 else if(r.variant==='memory'&&!w.phase&&!v.feedback)body=`<div class="stroke-memory-study"><div class="stroke-memory-lantern">${shape(r.term)}</div>${b('hide','Запомнил — спрятать','class="primary stroke-hide"')}</div>`;
 else if(r.variant==='direction')body=`<div class="stroke-ru-clue">${esc(r.cue)}<small><i class="green-dot"></i> начало · <i class="gold-dot"></i> конец</small></div><div class="stroke-shape-options direction-options">${r.routes.map((route,i)=>b('choose',brushRoute(terms[r.term],route==='backward')+`<small class="stroke-option-name">${esc(terms[r.term].ru)}</small>`,`data-id="${route}" aria-label="Дорожка ${i+1}"`)).join('')}</div>`;
 else body=`<div class="stroke-ru-clue">${r.variant==='memory'?'Какая черта была на фонарике?':esc(r.cue)}</div><div class="stroke-shape-options">${r.choices.map((id,i)=>b('choose',option(id),`data-id="${id}" aria-label="${r.variant==='memory'?esc(terms[id].ru):'Черта '+(i+1)}"`)).join('')}</div>`;
 return {content:`<div class="stroke-play-world variant-${r.variant} ${g.strokeTheme==='bridge'?'bridge-practice':''}">${progress}${body}</div>`,controls:''};
}
export function strokeFeedback(r,terms,esc){
 if(r.variant==='sort')return `<div class="stroke-feedback-pairs">${r.cargo.map(id=>`<span>${strokeShape(terms[id],'aria-hidden="true"')}<b>${esc(terms[id].ru)}</b></span>`).join('')}</div>`;
 return `<div class="stroke-feedback-shape">${r.variant==='direction'?brushRoute(terms[r.term]):strokeShape(terms[r.term],'aria-hidden="true"')}<span>${esc(terms[r.term].ru)}</span></div>`;
}
