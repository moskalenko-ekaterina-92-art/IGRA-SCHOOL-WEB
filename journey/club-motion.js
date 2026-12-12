// Animate in viewport coordinates so the photo lands on the recipient at any stage scale.
export async function sendClubPhoto(stage,recipient,alive){
 const source=stage.querySelector('.club-snapshot');if(!source||!recipient)return alive();
 const a=source.getBoundingClientRect(),b=recipient.getBoundingClientRect(),photo=source.cloneNode(true);
 photo.className='club-photo-flight';photo.setAttribute('aria-hidden','true');
 Object.assign(photo.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',margin:'0',zIndex:100000,pointerEvents:'none'});
 document.body.append(photo);source.classList.add('sending');
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
 try{await photo.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-65}px) scale(.7)`,offset:.48},{transform:`translate(${dx}px,${dy}px) scale(.25)`,opacity:1}],{duration:stage.classList.contains('quiet')?1:850,easing:'ease-in-out',fill:'forwards'}).finished;}finally{photo.remove();source.classList.remove('sending');}
 return alive();
}
