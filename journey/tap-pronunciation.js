import {tapRecordings,unavailableTermRecordings} from './tap-pronunciation-catalog.js';

export const chineseKey=text=>String(text||'').replace(/[^\p{Script=Han}]/gu,'');
// A lesson prompt owns the player until it ends (including loading/lead-in).
// Interrupting it loses the callback that unlocks the answer buttons.
export const canStartTapPronunciation=player=>!player||player.tapReading===true;
const termIndexes=new WeakMap();
const unavailable=new Set(unavailableTermRecordings);
const sourceFor=t=>{const src=t?.localRecording||t?.audio;return src&&!unavailable.has(src)?src:null;};
function termIndex(terms){
 if(!terms||typeof terms!=='object')return {};
 if(!termIndexes.has(terms)){
  const index={};
  for(const t of Object.values(terms))if(t?.hanzi&&sourceFor(t))index[chineseKey(t.hanzi)]??=sourceFor(t);
  termIndexes.set(terms,index);
 }
 return termIndexes.get(terms);
}
export function pronunciationSources(text,terms={},termId){
 const key=chineseKey(text);if(!key)return [];
 const term=terms[termId],local=termIndex(terms);
 const exact=term&&chineseKey(term.hanzi)===key&&sourceFor(term)||local[key]||tapRecordings[key];
 if(exact)return [exact];
 // A newly assembled sentence can be read without a network speech service.
 // Prefer whole phrases, then words; never substitute a hidden expected answer.
 const sources=[];let remaining=key;
 while(remaining){
  const chars=[...remaining];let found=false;
  for(let length=chars.length;length>0;length--){const part=chars.slice(0,length).join(''),src=local[part]||tapRecordings[part];if(src){sources.push(src);remaining=chars.slice(length).join('');found=true;break;}}
  if(!found)return [];
 }
 return sources;
}
export function keepTapForAction(action){
 const type=action?.type==='c-game-action'?action.action?.type:action?.type;
 return /(?:answer|pick|select|tile|node|card|connect|replace|check|deliver|memory|find|hop|drop|choose|stroke)/.test(type||'')&&!/(?:next|ack|close|open|clear|reset)/.test(type||'');
}

export function installTapPronunciation({stage,terms,play,canPlay=()=>true}){
 const skip='script,style,textarea,input,select,option,canvas,[contenteditable="true"],[data-no-pronunciation],#pollen,#links';
 const interactive='button,a,[data-do],[role="button"]';
 const mark=(el,text,insideControl=false)=>{
  if(!pronunciationSources(text,terms()).length)return;
  el.dataset.pronunciation=chineseKey(text);
  el.classList.add('tap-chinese');
  if(!insideControl&&!el.closest(interactive)){el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label','Слушать: '+text.trim());}
  if(!el.title)el.setAttribute('title','Нажми, чтобы послушать');
 };
 function decorate(root){
  if(!root?.isConnected||root.nodeType!==1||root.closest(skip)||root.closest('[data-pronunciation]'))return;
  const walker=stage.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())if(/\p{Script=Han}/u.test(walker.currentNode.nodeValue))nodes.push(walker.currentNode);
  for(const node of nodes){
   const parent=node.parentElement;if(!parent||parent.closest(skip)||parent.closest('[data-pronunciation]'))continue;
   const text=node.nodeValue;
   if(parent.namespaceURI==='http://www.w3.org/2000/svg'){if(parent.tagName.toLowerCase()==='text')mark(parent,text);continue;}
   if(parent.childNodes.length===1&&!/[^\p{Script=Han}\p{P}\s]/u.test(text)){mark(parent,text);continue;}
   const fragment=stage.ownerDocument.createDocumentFragment();let end=0;
   for(const match of text.matchAll(/[\p{Script=Han}]+(?:[，。！？、：；\s]+[\p{Script=Han}]+)*/gu)){
    fragment.append(text.slice(end,match.index));const span=stage.ownerDocument.createElement('span');span.textContent=match[0];mark(span,match[0],!!parent.closest(interactive));fragment.append(span);end=match.index+match[0].length;
   }
   fragment.append(text.slice(end));node.replaceWith(fragment);
  }
 }
 const observer=new MutationObserver(records=>{
  // Do not watch animation/style/position changes; only newly rendered text.
  observer.disconnect();
  const roots=new Set();for(const r of records){if(r.type==='characterData')roots.add(r.target.parentElement);else for(const node of r.addedNodes)roots.add(node.nodeType===3?node.parentElement:node);}
  for(const root of roots)decorate(root);observe();
 });
 function observe(){observer.observe(stage,{childList:true,subtree:true,characterData:true});}
 function targetFor(event){
  let target=event.target.closest?.('[data-pronunciation]');
  // Clicking empty space on a one-word choice also reads that choice.
  if(!target){const button=event.target.closest?.('button,[data-do]');const labels=button?.querySelectorAll('[data-pronunciation]');if(labels?.length===1)target=labels[0];}
  return target;
 }
 function read(event,allowDisabled=false){
  if(!canPlay())return;const target=targetFor(event);if(!target||target.closest('[hidden],[inert]')||!allowDisabled&&target.closest('[disabled],[aria-disabled="true"]'))return;
  const control=target.closest('[data-do]'),action=control?.dataset.do||'';
  // These controls already start a recording and may mark a listening task heard.
  if(/(?:^|-)(?:speak|listen|audio)(?:-|$)|dialogue-(?:line|play)|^c-play|^l[2345]-play/.test(action))return;
  const id=target.closest('[data-pronunciation-id]')?.dataset.pronunciationId||control?.dataset.id||control?.dataset.answer;
  const sources=pronunciationSources(target.dataset.pronunciationText||target.textContent,terms(),id);if(!sources.length)return;
  const next=i=>play(sources[i],target,i+1<sources.length?()=>next(i+1):null,1,{tap:true});
  void next(0);
  // Choosing an answer remains the same click. A standalone word only plays audio.
 }
 stage.addEventListener('click',read,true);
 // Revealed memory cards and already chosen tiles remain listenable. Their
 // native disabled state still prevents an extra answer or score change.
 const readDisabled=event=>{if(event.target.closest?.('[disabled],[aria-disabled="true"]'))read(event,true);};
 stage.addEventListener('pointerdown',readDisabled,true);
 stage.addEventListener('keydown',event=>{
  if(!['Enter',' '].includes(event.key)||event.repeat)return;
  const target=event.target;if(!target.matches?.('[data-pronunciation][role="button"]')||target.closest('button,a,[data-do]'))return;
  event.preventDefault();target.click();
 });
 decorate(stage);observe();
 return {refresh:()=>{observer.disconnect();decorate(stage);observe();},dispose:()=>{observer.disconnect();stage.removeEventListener('click',read,true);stage.removeEventListener('pointerdown',readDisabled,true);}};
}
