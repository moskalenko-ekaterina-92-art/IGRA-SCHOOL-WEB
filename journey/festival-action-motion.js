// One visible action before committing an answer. No clock pressure on learners.
export const basketArt='<svg viewBox="0 0 120 95" aria-label="Корзина" role="img"><path d="M25 43Q24 5 60 5T95 43" fill="none" stroke="#a87532" stroke-width="10"/><path d="M9 40H111L99 85Q60 98 21 85Z" fill="#deb364" stroke="#94672b" stroke-width="4"/><path d="M18 55H103M21 69H100M34 43L40 87M58 43V90M82 43L77 88" fill="none" stroke="#fce1a0" stroke-width="6"/><rect x="7" y="36" width="106" height="13" rx="6" fill="#f7d180" stroke="#94672b" stroke-width="3"/></svg>';
export async function animateFestivalAction(stage,code,target,alive){
 const tool=stage.querySelector('.fest-tool');if(!tool||!target)return;
 const quiet=stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const animations=[],scale=stage.getBoundingClientRect().width/1280;
 const from=tool.getBoundingClientRect(),to=target.getBoundingClientRect();
 if(code===39){
  const dy=(to.y+to.height*.25-from.y-from.height)/scale;
  animations.push(tool.animate([{transform:'translateX(-50%)'},{transform:`translate(-50%,${dy}px)`,offset:.48},{transform:'translateX(-50%)'}],{duration:quiet?1:1100,fill:'forwards',easing:'ease-in-out'}));
  animations.push(target.animate([{transform:'none',opacity:1,offset:0},{transform:'none',opacity:1,offset:.48},{transform:`translateY(${-dy}px) scale(.75)`,opacity:.2}],{duration:quiet?1:1100,fill:'forwards'}));
 }else if(code===40){
  const dy=(from.y-to.y-to.height/2)/scale;
  animations.push(target.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${dy}px) scale(.55)`,opacity:1},{transform:`translateY(${dy+10}px) scale(.3)`,opacity:0}],{duration:quiet?1:700,fill:'forwards',easing:'ease-in'}));
 }else if([36,46].includes(code)){
  animations.push(target.animate([{transform:'scale(1)'},{transform:'scale(1.13)'},{transform:'scale(.1)',opacity:0}],{duration:quiet?1:420,fill:'forwards'}));
 }else{
  const dx=(to.x+to.width/2-from.x-from.width/2)/scale,dy=(to.y+to.height/2-from.y-from.height/2)/scale;
  animations.push(tool.animate([{transform:'translateX(-50%)'},{transform:`translate(calc(-50% + ${dx}px),${dy}px) ${code===47?'rotate(35deg)':'scale(.65)'}`}],{duration:quiet?1:500,fill:'forwards',easing:'ease-in-out'}));
 }
 const observer=new MutationObserver(()=>{if(!alive())animations.forEach(a=>a.cancel());});observer.observe(stage,{childList:true,subtree:true});
 try{await Promise.all(animations.map(a=>a.finished));}catch{}finally{observer.disconnect();if(!alive())animations.forEach(a=>a.cancel());}
}
