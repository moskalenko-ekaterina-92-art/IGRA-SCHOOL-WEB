// The envelope reaches the visible slot before the answer is committed.
export async function deliverEnvelope(stage,button,alive){
 const source=stage.querySelector('.sound-parcel-art'),slot=button.querySelector('.mailbox-flight-slot');
 if(!source||!slot||!alive())return false;
 const from=source.getBoundingClientRect(),to=slot.getBoundingClientRect(),bounds=stage.getBoundingClientRect(),scale=bounds.width/1280;
 const fly=source.cloneNode(true);fly.className='postal-flying-envelope';fly.setAttribute('aria-hidden','true');
 Object.assign(fly.style,{left:(from.x-bounds.x)/scale+'px',top:(from.y-bounds.y)/scale+'px',width:from.width/scale+'px',height:from.height/scale+'px'});
 stage.append(fly);source.style.visibility='hidden';
 const dx=(to.x+to.width/2-from.x-from.width/2)/scale,dy=(to.y+to.height/2-from.y-from.height/2)/scale;
 const animation=fly.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.5}px,${dy*.45-65}px) rotate(-12deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.65,.18) rotate(0deg)`,opacity:1,offset:.87},{transform:`translate(${dx}px,${dy}px) scale(.38,0)`,opacity:0}],{duration:stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion: reduce)').matches?1:1150,easing:'ease-in-out',fill:'forwards'});
 const observer=new MutationObserver(()=>{if(!alive())animation.cancel();});observer.observe(stage,{childList:true,subtree:true});
 try{await animation.finished;return alive();}catch{return false;}finally{observer.disconnect();fly.remove();if(source.isConnected)source.style.visibility='';}
}
