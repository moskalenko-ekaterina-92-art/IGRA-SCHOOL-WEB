// Pointer Events cover mouse, pen and touch, including the scaled lesson stage.
export function createTripleDrag(stage, {ready, context, drop}) {
 let drag=null, picked=null, suppressClickUntil=0, suppressedSource=null;
 const slots=()=>[...stage.querySelectorAll('[data-triple-slot]')];
 const announce=text=>{const node=stage.querySelector('.adv-triple-status');if(node)node.textContent=text;};
 function reset(){
  if(drag){drag.node.style.transform='';drag.node.classList.remove('dragging');try{drag.node.releasePointerCapture(drag.pointer);}catch{}}
  drag=null;picked=null;
  stage.querySelectorAll('[data-triple-source]').forEach(b=>{b.classList.remove('in-hand');b.setAttribute('aria-pressed','false');});
  slots().forEach(b=>b.classList.remove('drop-ready','drop-over'));
 }
 async function place(item,slot){
  if(!ready()||item.context!==context()||slot.dataset.tripleSlot!==item.channel)return;
  reset();await drop(item.channel,item.id);
 }
 stage.addEventListener('pointerdown',e=>{
  const node=e.target.closest('[data-triple-source]');
  if(!node||node.disabled||!ready()||e.button!==0)return;
  reset();drag={node,id:node.dataset.id,channel:node.dataset.channel,pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false,context:context()};
  node.setPointerCapture(e.pointerId);
 });
 stage.addEventListener('pointermove',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;e.preventDefault();drag.node.classList.add('dragging');
  const scale=stage.getBoundingClientRect().width/1280;
  drag.node.style.transform=`translate(${dx/scale}px,${dy/scale}px)`;
  slots().forEach(b=>{const r=b.getBoundingClientRect(),same=b.dataset.tripleSlot===drag.channel;b.classList.toggle('drop-ready',same);b.classList.toggle('drop-over',same&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom);});
 });
 stage.addEventListener('pointerup',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const item=drag,moved=item.moved,slot=slots().find(b=>{const r=b.getBoundingClientRect();return b.dataset.tripleSlot===item.channel&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;});
  reset();if(!moved)return;
  suppressClickUntil=performance.now()+400;suppressedSource=item.node;
  if(slot)void place(item,slot);else announce('Перенеси карточку на подходящее место под картинкой.');
 });
 stage.addEventListener('pointercancel',reset);
 stage.addEventListener('keydown',e=>{if(e.key==='Escape'){reset();announce('Карточка возвращена. Можно выбрать другую.');}});
 stage.addEventListener('click',e=>{
  if(e.detail>0&&performance.now()<suppressClickUntil&&e.target.closest('[data-triple-source]')===suppressedSource){e.preventDefault();e.stopImmediatePropagation();return;}
  const source=e.target.closest('[data-triple-source]'),slot=e.target.closest('[data-triple-slot]');
  if(!source&&!slot)return;
  e.preventDefault();e.stopImmediatePropagation();if(!ready()||source?.disabled)return;
  if(source){reset();picked={id:source.dataset.id,channel:source.dataset.channel,context:context()};source.classList.add('in-hand');source.setAttribute('aria-pressed','true');slots().forEach(b=>b.classList.toggle('drop-ready',b.dataset.tripleSlot===picked.channel));announce('Теперь нажми на подсвеченное место под картинкой.');}
  else if(picked)void place(picked,slot);
 },true);
 return {reset};
}
