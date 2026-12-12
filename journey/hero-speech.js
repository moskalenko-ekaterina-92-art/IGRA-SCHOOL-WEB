// Speech stays readable while it appears: hidden text reserves its final space.
// Repainting an audio button must not restart a character's current sentence.
export function createHeroSpeech(stage){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),progress=new Map();let seen=new WeakSet();
 let step='',queued=0,frame=0;const active=new Set();
 const finish=entry=>{entry.shown.textContent=entry.text;entry.shown.removeAttribute('aria-hidden');entry.hidden.textContent='';entry.node.classList.remove('speech-typing');entry.node.removeAttribute('role');entry.node.removeAttribute('tabindex');entry.node.removeAttribute('aria-label');active.delete(entry);progress.set(entry.key,Infinity);};
 function tick(now){
  const queue=[...active].filter(e=>{if(e.node.isConnected)return true;active.delete(e);return false;}).sort((a,b)=>a.node.compareDocumentPosition(b.node)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  // All parts of a speech share one queue, including its final request.
  const e=queue[0];
  for(const waiting of queue.slice(1))waiting.start=null;
  if(e){
   if(e.start===null)e.start=now-e.count*22;
   const count=Math.min(e.chars.length,Math.max(e.count,Math.floor((now-e.start)/22)));e.count=count;progress.set(e.key,count);
   e.shown.textContent=e.chars.slice(0,count).join('');e.hidden.textContent=e.chars.slice(count).join('');if(count===e.chars.length)finish(e);
  }
  frame=active.size?requestAnimationFrame(tick):0;
 }
 function scan(){
  queued=0;const current=stage.dataset.speechSequence||stage.dataset.step||'';if(current!==step){step=current;progress.clear();active.clear();seen=new WeakSet();}
  const occurrences=new Map();
  for(const node of stage.querySelectorAll('.adv-story-copy > p:not(.adv-previous),.adv-goal')){
   if(node.querySelector('button,input,a'))continue;
   const text=node.textContent.trim();if(!text)continue;
   const occurrence=occurrences.get(text)||0;occurrences.set(text,occurrence+1);
   if(seen.has(node))continue;seen.add(node);
   node.dataset.heroSpeech='';const key=step+'|'+text+'|'+occurrence;
   if(reduced.matches||progress.get(key)===Infinity)continue;
   const shown=document.createElement('span'),hidden=document.createElement('span');hidden.className='speech-pending';hidden.setAttribute('aria-hidden','true');shown.setAttribute('aria-hidden','true');
   const chars=Array.from(text),count=progress.get(key)||0;shown.textContent=chars.slice(0,count).join('');hidden.textContent=chars.slice(count).join('');
   node.replaceChildren(shown,hidden);node.classList.add('speech-typing');node.setAttribute('role','button');node.setAttribute('tabindex','0');node.setAttribute('aria-label',text+' Нажми, чтобы показать всю реплику.');
   const entry={node,text,chars,shown,hidden,key,count,start:null};active.add(entry);
   const reveal=e=>{if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;e.preventDefault();e.stopPropagation();for(const prior of [...active])if(prior.node===node||prior.node.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING)finish(prior);};node.addEventListener('click',reveal);node.addEventListener('keydown',reveal);
  }
  if(active.size&&!frame)frame=requestAnimationFrame(tick);
 }
 const observer=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('[data-hero-speech]'))&&!queued)queued=requestAnimationFrame(scan);});
 observer.observe(stage,{childList:true,subtree:true});scan();
 return ()=>{observer.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(queued);active.clear();};
}
