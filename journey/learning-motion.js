// Motion expresses a completed choice; it never changes the expected answer.
export async function flyIntoMirror(stage,button,alive){
 const source=stage.querySelector('.fest-choice-cue .cr-han'),target=button.closest('.audio-object-choice')?.querySelector('.audio-object-art img');
 if(!source||!target)return alive();
 const from=source.getBoundingClientRect(),to=target.getBoundingClientRect(),bounds=stage.getBoundingClientRect(),scale=bounds.width/1280;
 const fly=source.cloneNode(true);fly.classList.add('mirror-flying-word');fly.setAttribute('aria-hidden','true');
 Object.assign(fly.style,{left:(from.x-bounds.x)/scale+'px',top:(from.y-bounds.y)/scale+'px',width:from.width/scale+'px',height:from.height/scale+'px'});
 stage.append(fly);source.style.visibility='hidden';
 const dx=(to.x+to.width*.5-from.x-from.width*.5)/scale,dy=(to.y+to.height*.44-from.y-from.height*.5)/scale;
 target.closest('.audio-object-art').classList.add('mirror-accepting');
 const animation=fly.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.6}px,${dy-80}px) scale(.85)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:1,offset:.84},{transform:`translate(${dx}px,${dy}px) scale(.02)`,opacity:0}],{duration:stage.classList.contains('quiet')?1:1100,easing:'ease-in-out',fill:'forwards'});
 const observer=new MutationObserver(()=>{if(!alive())animation.cancel();});observer.observe(stage,{childList:true,subtree:true});
 try{await animation.finished;return alive();}catch{return false;}finally{observer.disconnect();fly.remove();target.closest('.audio-object-art')?.classList.remove('mirror-accepting');if(source.isConnected)source.style.visibility='';}
}
export async function turnSyllableWheel(stage,from,to,count,direction=null){
 const disc=stage.querySelector('.wheel-disc');if(!disc||from===to)return;
 const step=360/count,delta=direction??(((to-from+count*1.5)%count)-count*.5),a=-from*step,b=a-delta*step;
 const options={duration:stage.classList.contains('quiet')?1:430,easing:'cubic-bezier(.22,.7,.25,1)',fill:'forwards'};
 const animations=[disc.animate([{transform:`rotate(${a}deg)`},{transform:`rotate(${b}deg)`}],options)];
 for(const [i,label] of [...disc.querySelectorAll('.wheel-spoke>span')].entries())animations.push(label.animate([{transform:`rotate(${-i*step-a}deg)`},{transform:`rotate(${-i*step-b}deg)`}],options));
 await Promise.all(animations.map(x=>x.finished.catch(()=>{})));
}
