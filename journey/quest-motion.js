export async function animateQuest(stage,button,kind,r,w,alive){
 let source,target;
 if(kind==='quest-add'){source=button.querySelector('img,svg');target=stage.querySelectorAll('.quest-ten-frame>span')[w.draft.length];}
 if(kind==='quest-item'){source=button.querySelector('img,svg');target=stage.querySelector('.quest-stage-label>b:last-child');}
 if(kind==='quest-pick'&&r.variant==='animals'&&button.dataset.id===r.expected){source=button.querySelector('svg');target=stage.querySelector('.quest-team-gate');}
 if(kind==='quest-pick'&&r.variant==='route'&&button.dataset.id===r.expected){source=stage.querySelector('.quest-player-start>img,.quest-player-start>svg');target=button;}
 if(kind==='quest-hop'){source=stage.querySelector('.quest-baton')||stage.querySelector('.quest-relay-order');target=button.querySelector('.quest-runner');}
 if(!source||!target)return;
 const a=source.getBoundingClientRect(),z=target.getBoundingClientRect(),p=stage.getBoundingClientRect(),scale=p.width/1280;
 const fly=document.createElement('div');fly.className='quest-flight';fly.setAttribute('aria-hidden','true');
 const baton=kind==='quest-hop';fly.innerHTML=baton?'<span style="font-size:42px;color:#d34a88;text-shadow:0 2px #fff4a2">✦</span>':source.outerHTML;
 const width=baton?50:a.width/scale,height=baton?50:a.height/scale;
 Object.assign(fly.style,{left:(a.x-p.x)/scale+'px',top:(a.y-p.y)/scale+'px',width:width+'px',height:height+'px'});stage.append(fly);
 const dx=(z.x+z.width/2-a.x)/scale-width/2,dy=(z.y+z.height/2-a.y)/scale-height/2,finalScale=baton?1:Math.min(1,z.width/a.width,z.height/a.height)*.8;
 const anim=fly.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-55}px) scale(.85)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(${finalScale})`,opacity:1}],{duration:stage.classList.contains('quiet')||matchMedia('(prefers-reduced-motion:reduce)').matches?1:650,easing:'ease-in-out',fill:'forwards'});
 const observer=new MutationObserver(()=>{if(!alive())anim.cancel();});observer.observe(stage,{childList:true,subtree:true});
 try{await anim.finished;}catch{}finally{observer.disconnect();fly.remove();}
}
