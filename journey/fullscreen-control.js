// A display control, separate from the four learning/navigation sections.
const style=document.createElement('link');style.rel='stylesheet';style.href='/IGRA-SCHOOL-WEB/journey/fullscreen-control.css';document.head.append(style);
const button=document.createElement('button');
button.id='fullscreen-toggle';button.type='button';
button.innerHTML='<svg viewBox="0 0 34 34" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><small>Экран</small>';
document.querySelector('#stage header').append(button);
const update=()=>{
 const full=Boolean(document.fullscreenElement);
 button.setAttribute('aria-pressed',String(full));button.setAttribute('aria-label',full?'Выйти из полного экрана':'На весь экран');
 button.title=full?'Свернуть экран · Esc':'Развернуть игру на весь экран';
 button.querySelector('small').textContent=full?'Свернуть':'Экран';
 button.querySelector('path').setAttribute('d',full?'M5 12h7V5 M22 5v7h7 M29 22h-7v7 M12 29v-7H5':'M12 5H5v7 M22 5h7v7 M29 22v7h-7 M12 29H5v-7');
};
button.addEventListener('click',async event=>{
 event.stopPropagation();
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
 catch{const notice=document.getElementById('notice'),message=document.createElement('div');message.className='notice-popup';message.textContent='Полный экран недоступен в этой вкладке. Открой игру в Chrome или Edge и нажми F11.';notice.replaceChildren(message);setTimeout(()=>message.remove(),7000);}
 update();
});
document.addEventListener('fullscreenchange',update);update();
