import {revisionGame} from './revision-game-ui.js';
const img=(src,alt='')=>`<img src="${src}" alt="${alt}" draggable="false">`;
export function festivalDetail(g,v,r,{b,word,object,esc,audio,w}){
 const revised=revisionGame(g,v,r,{b,word,object,esc,audio,w});if(revised)return revised;
 const code=+g.catalogId.slice(1);let content='',controls='';
 const key=(id,label)=>b('choose',label,`data-id="${id}"`);
 if(g.mode==='mosaic'){
  const draw=(part)=>`<svg viewBox="${part.x} ${part.y} ${part.width} ${part.height}" preserveAspectRatio="xMidYMid meet" overflow="hidden"><g transform="translate(0,900) scale(1,-1)">${r.glyph.strokes.map(p=>`<path d="${p}"/>`).join('')}</g></svg>`;
  content=`<div class="fest-mosaic-target"><b class="fest-meaning-cue">${v.feedback?.correct||v.feedback&&!g.simpleRetryFeedback?esc(r.character):esc(r.meaningCue||'Восстанови знак')}</b><div class="fest-mosaic-grid cells-${r.parts.length}">${r.parts.map((p,j)=>b('cell',w.placed[j]?draw(p):'?',`data-index="${j}" ${!w.selected||w.placed[j]?'disabled':''}`)).join('')}</div></div><div class="fest-mosaic-tray">${r.partOrder.map(id=>{const p=r.parts.find(x=>x.id===id);return b('piece',draw(p),`data-id="${id}" class="${w.selected===id?'selected':''}" ${Object.values(w.placed).includes(id)?'disabled':''}`);}).join('')}</div>`;
 }else if(g.mode==='paint'){
  content=`<div class="fest-painter-tools">${img('/IGRA-SCHOOL-WEB/mechanics-art/artists-palette.png.webp')}${r.paintTools.map((id,i)=>b('paint-tool',word(id),`data-id="${id}" class="paint-${i} ${w.selected===id?'selected':''}" ${w.placed[id]?'disabled':''}`)).join('')}</div><div class="fest-paint-canvas">${r.choices.map(id=>b('paint',object(id),`data-id="${id}" class="${w.placed[id]?'painted':'unpainted'}" ${!w.selected||w.placed[id]?'disabled':''}`)).join('')}</div>`;
 }else if(g.mode==='count'){
  const count=w.count||0,tens=Math.floor(count/10),ones=count%10;
  content=`<div class="fest-count-order">${word(r.term)}<small>${code===68?'Сколько цветов посадим?':'Собери это число'}</small></div><div class="fest-count-world ${code===68?'flowerbeds':'magic-abacus'}"><div class="fest-ten-groups">${Array.from({length:tens},()=>`<div class="fest-bundle">${Array.from({length:10},()=>'<i><img src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt="Цветок"></i>').join('')}<b>10</b></div>`).join('')}</div><div class="fest-single-units">${Array.from({length:ones},()=>'<i><img src="/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp" alt="Цветок"></i>').join('')}</div><strong class="fest-count-display">${count}</strong></div>`;
  controls=b('count','−10','data-delta="-10"')+b('count','−1','data-delta="-1"')+b('count','+1','data-delta="1"')+b('count','+10','data-delta="10"')+b('check',code===68?'Клумба готова':'Проверить число','class="primary"');
 }else if(g.mode==='cook'){
  content=`<div class="fest-kitchen-guests">${[g.hero,g.friend].map((src,i)=>`<div>${img(src)}<b>${r.recipient===i?'★ Жду заказ':'Друг'} </b>${w.phase===2?b('serve','Подать сюда',`data-index="${i}"`):''}</div>`).join('')}</div><div class="fest-kitchen-table">${w.dish?`<div class="fest-prepared-dish ${w.preparation||''}">${object(w.dish)}</div>`:'<b>Гости ждут угощение</b>'}</div><div class="fest-kitchen-shelf">${!w.phase?r.choices.map(id=>b('dish',object(id),`data-id="${id}"`)).join(''):w.phase===1?[['bowl','Миска'],['plate','Тарелка']].map(([value,title])=>b('prepare',`<i class="fest-dish-${value}"></i><b>${title}</b>`,`data-value="${value}"`)).join(''):''}</div>`;
 }else if(g.mode==='runner'){
  content=`<div class="fest-race-track">${r.choices.map((id,i)=>`<div class="fest-race-lane ${i===(w.lane??1)?'active':''}"><span>${word(id)}</span><i class="fest-track-obstacle">${code===51?'✦':''}</i></div>`).join('')}<div class="fest-racer" style="left:${((w.lane??1)+.5)*100/r.choices.length}%">${img(code===51?'/IGRA-SCHOOL-WEB/mechanics-art/delivery-car.png.webp':g.hero)}</div></div><div class="fest-distance"><span style="width:${v.round/g.rounds.length*100}%"></span></div>`;
  controls=b('move','◀','data-delta="-1"')+b('jump',code===51?'Газ!':'Прыжок!','class="primary"')+b('move','▶','data-delta="1"');
 }else if(g.mode==='grammar'){
  content=`<div class="fest-context">${esc(r.context)}</div><div class="fest-grammar-doors">${r.doors.map(door=>b('door',`${img('/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door.png.webp')}<span>${esc(door.text)}</span>`,`data-id="${door.id}"`)).join('')}</div>`;
 }else if(g.mode==='tower'){
  const blocks=Math.min(v.round+(v.feedback?.correct?1:0),4),start=Math.max(0,v.round+(v.feedback?.correct?1:0)-4);content=`<div class="fest-tower-site"><div class="fest-tower-lamp">✦</div><div class="fest-stacked-blocks">${Array.from({length:blocks},(_,i)=>`<div style="--block:${i}">${word(g.rounds[start+i].expected)}</div>`).join('')}</div>${b('stack',w.selected?word(w.selected):'Поставь выбранный блок',`class="fest-drop-block" ${w.selected?'':'disabled'}`)}</div><div class="fest-blocks-tray">${r.choices.map(id=>b('block',word(id),`data-id="${id}" class="${w.selected===id?'selected':''}"`)).join('')}</div><div class="fest-tower-order">${r.audio?'Послушай заказ блока':object(r.term)}</div>`;
 }else if(code===79){
  content=`<div class="fest-detective-note">${word(r.term)}<small>Найди героя по описанию</small></div><div class="fest-age-portraits">${r.choices.map(id=>key(id,`${img(r.ageCards[id].female?'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp':g.hero)}<b>${r.ageCards[id].age}</b>`)).join('')}</div>`;
 }else if(code===82){
  const chosen=w.draft||[];content=`<div class="fest-context">${b('sequence','▶ Послушать историю')}</div><div class="fest-story-slots">${r.targetPieces.map((_,i)=>`<span>${chosen[i]?object(r.pieces.find(p=>p.id===chosen[i]).term):i+1}</span>`).join('')}</div><div class="fest-story-pool">${r.pieces.map(p=>b('piece',object(p.term),`data-id="${p.id}" ${chosen.includes(p.id)||!r.sequence.every((_,i)=>w.heard.includes('sequence:'+i))?'disabled':''}`)).join('')}</div>`;
  controls=b('undo','← Вернуть сцену')+b('check','Показать историю','class="primary" '+(chosen.length===r.targetPieces.length?'':'disabled'));
 }else return null;
 return {content,controls};
}
