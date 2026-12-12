export function createChildMenu(d){
 let library=null,kind=null,lesson=1,strokeTimer=null,strokeOpener=null,menuOpener=null,strokeRequest=0;
 const esc=d.esc;
 function hideStroke(){const panel=d.overlay.querySelector('#cm-stroke-panel');if(!panel?.hasAttribute('role'))return false;strokeRequest++;clearTimeout(strokeTimer);panel.replaceChildren();panel.removeAttribute('role');panel.removeAttribute('aria-modal');panel.removeAttribute('aria-label');for(const el of panel.parentElement.children)el.inert=false;strokeOpener?.isConnected&&strokeOpener.focus({preventScroll:true});strokeOpener=null;return true;}
 function close(){if(!kind)return false;strokeRequest++;clearTimeout(strokeTimer);kind=null;d.close();menuOpener?.isConnected&&menuOpener.focus({preventScroll:true});return true;}
 function keydown(e){if(!kind)return false;const panel=d.overlay.querySelector('#cm-stroke-panel[role="dialog"]')||d.overlay.querySelector('.cm-modal');if(!panel)return false;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(!hideStroke())close();return true;}if(e.key==='Tab'){const nodes=[...panel.querySelectorAll('button:not(:disabled),select:not(:disabled),a[href]')].filter(el=>!el.closest('[inert]'));if(!nodes.length)return true;const first=nodes[0],last=nodes.at(-1);if(!nodes.includes(document.activeElement)||e.shiftKey&&document.activeElement===first||!e.shiftKey&&document.activeElement===last){e.preventDefault();(e.shiftKey?last:first).focus({preventScroll:true});}return true;}return false;}
 const lessonButtons=()=>`<div class="cm-lessons" aria-label="Выбери урок">${library.map(l=>`<button data-do="cm-lesson" data-lesson="${l.number}" ${l.locked?'disabled title="Сначала пройди предыдущий урок"':''} class="${l.number===lesson?'selected':''}">${l.number}</button>`).join('')}</div>`;
 function render(){
  clearTimeout(strokeTimer);const row=library.find(l=>l.number===lesson),state=d.game().state;
  const title=kind==='dictionary'?'Словарь и написание':kind==='lesson-games'?'Игры для тренировки':'Мои успехи';
  let body='';
  if(kind==='dictionary')body=lessonButtons()+`<h3>Урок ${lesson} · ${esc(row.title)}</h3><div class="cm-words">${row.words.map(w=>`<article><strong lang="zh">${esc(w.hanzi)}</strong><span>${esc(w.pinyin)}</span><p>${esc(w.ru)}</p><button data-do="cm-audio" data-id="${esc(w.id)}">▶ Слушать</button><div class="cm-stroke-links">${[...new Set(w.characters)].map(ch=>`<button data-do="cm-stroke" data-char="${ch}" aria-label="Написание ${ch}">${ch} ✎</button>`).join('')}</div></article>`).join('')}</div>`;
  if(kind==='lesson-games')body=lessonButtons()+`<h3>Урок ${lesson} · ${esc(row.title)}</h3><p>Выбери игру. Твоё место в истории сохранится.</p><div class="cm-games">${row.games.map(g=>`<button data-do="cm-game" data-id="${esc(g.id)}">${esc(g.name)} <span>▶</span></button>`).join('')}</div>`;
  if(kind==='profile'){
   body=`<p>${d.game().devReview?.active?'Сейчас открыт просмотр. Здесь показан сохранённый учебный прогресс — просмотр страниц его не меняет.':'Здесь видно, сколько заданий каждого урока ты уже выполнил.'}</p><div class="cm-results">${library.map(l=>{const p=d.game().lessonProgress?.[l.number]||{done:0,total:0,remaining:0,percent:0,remainingPercent:100};return `<article><b>Урок ${l.number}</b><span>${esc(l.title)}</span><strong class="cm-percent">${p.percent}% пройдено</strong><progress max="100" value="${p.percent}" aria-label="Урок ${l.number}: пройдено ${p.percent} процентов"></progress><span class="cm-remaining">Осталось ${p.remainingPercent}%</span><small class="cm-completed-count">Выполнено ${p.done} из ${p.total} заданий · осталось ${p.remaining}</small>${p.percent===100?'<strong>✓ Урок пройден!</strong>':''}</article>`;}).join('')}</div>`;
  }
  d.overlay.dataset.html='child-menu';d.overlay.innerHTML=`<section class="modal cm-modal" role="dialog" aria-modal="true" aria-label="${title}"><div class="cm-head"><h2>${title}</h2><button class="secondary" data-do="cm-close">В игру ✕</button></div>${body}</section>${kind==='dictionary'?'<section id="cm-stroke-panel" aria-live="polite"></section>':''}`;
 }
 async function click(a,b){
  if(['dictionary','lesson-games','practice-menu','profile'].includes(a)){library=await fetch('/api/library').then(r=>{if(!r.ok)throw Error('Не удалось открыть словарь');return r.json();});menuOpener=b;kind=a==='practice-menu'?'lesson-games':a;lesson=(d.game().state.practice?.active?d.game().state.practice.lesson:null)||d.game().state.activeLesson||1;render();d.overlay.querySelector('[data-do="cm-close"]').focus({preventScroll:true});return true;}
  if(!a.startsWith('cm-'))return false;
  if(a==='cm-close'){close();}
  else if(a==='cm-lesson'){lesson=Number(b.dataset.lesson);render();}
  else if(a==='cm-audio'){const w=library[lesson-1].words.find(w=>w.id===b.dataset.id);await d.play(w.localRecording||w.audio,b);}
  else if(a==='cm-game'){const id=b.dataset.id;clearTimeout(strokeTimer);kind=null;d.close();await d.send({type:'practice-open',lesson,mode:'lesson-game',word:id});}
  else if(a==='cm-stroke'){
   clearTimeout(strokeTimer);const request=++strokeRequest,ch=b.dataset.char;let stroke;try{const response=await fetch('/api/library/stroke?character='+encodeURIComponent(ch));if(!response.ok)throw Error();stroke=await response.json();}catch{stroke=null;}const panel=d.overlay.querySelector('#cm-stroke-panel');if(!panel||request!==strokeRequest)return true;
   if(!panel.hasAttribute('role'))strokeOpener=b;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Написание '+ch);for(const el of panel.parentElement.children)if(el!==panel)el.inert=true;
   if(!stroke?.paths){panel.innerHTML='<p>Не удалось загрузить образец. Попробуй открыть его ещё раз.</p><button data-do="cm-hide-stroke">Закрыть</button>';panel.querySelector('button').focus({preventScroll:true});return true;}
   panel.innerHTML=`<h3>Как пишется ${ch}</h3><svg viewBox="0 0 1024 1024" role="img" aria-label="Порядок черт ${ch}"><path class="cm-guide" d="M512 0V1024M0 512H1024M0 0L1024 1024M0 1024L1024 0"/><g transform="translate(0 900) scale(1 -1)">${stroke.paths.map((p,i)=>`<path d="${p}" class="cm-stroke" data-index="${i}"/>`).join('')}</g></svg><p>Смотри, повторяй пальцем и называй черты.</p><button data-do="cm-stroke" data-char="${ch}">▶ Показать ещё раз</button><button data-do="cm-hide-stroke">Закрыть</button>`;
   panel.querySelector('[data-do="cm-hide-stroke"]').focus({preventScroll:true});let i=0;const next=()=>{const path=panel.querySelector(`[data-index="${i}"]`);if(!path)return;path.classList.add('shown');i++;strokeTimer=setTimeout(next,850);};next();
  }else if(a==='cm-hide-stroke'){hideStroke();}
  return true;
 }
 return {click,close,keydown};
}
