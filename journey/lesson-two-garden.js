export function createMirrorGarden(d,api){
 const {esc,primary,secondary,send}=d,{label,dragon}=api;let timer=0,landingTimer=0,generation=0,animations=[];
 function dispose(){clearTimeout(timer);clearTimeout(landingTimer);for(const a of animations)a.cancel();animations=[];generation++;}
 const art=(id,alt)=>`<img src="/IGRA-SCHOOL-WEB/lesson02/garden-${id}.webp" alt="${alt}">`;
 function reflection(state){const count=Math.min(6,state.garden?.mirror?.length||0);return `<div class="mg-mirror" aria-label="Открыто частей отражения: ${count} из 6">${dragon('wang',count===6?1:0)}<div class="mg-mist">${Array.from({length:6},(_,i)=>`<i class="${i<count?'clear':''}"></i>`).join('')}</div><b>Отражение ${count} / 6</b></div>`;}
 function apples(t,s){
  const collected=s.garden?.collected||[],falling=s.feedback?.game==='apple'&&s.feedback.correct;
  const shown=Math.max(0,collected.length-(falling?1:0));
  return `<div class="mg-trees" role="img" aria-label="Две яблони со словами на яблоках">${art('two-trees','Две яблони')}</div><div class="mg-orchard-friends">${dragon('mary',falling?1:0)}${dragon('zhenya',falling?1:0)}</div><div class="mg-apples" data-count="${t.choices.length}">${t.choices.map((id,i)=>`<button style="--i:${i}" data-do="l2-answer" data-answer="${id}" ${!s.heard.includes(t.id)||s.feedback?'disabled':''} aria-label="Яблоко: ${esc(api.term(id).hanzi)}">${art('apple','Яблоко на дереве')}<span>${label(id)}</span></button>`).join('')}</div><div class="mg-basket" aria-label="Собрано яблок: ${shown}"><div class="mg-basket-handle"></div><div class="mg-basket-fruit">${collected.slice(0,shown).slice(-6).map(()=>art('apple','Собранное яблоко')).join('')}</div><div class="mg-basket-front"><b>Яблок: ${shown}</b></div></div>${t.group?`<div class="mg-group">${t.group==='theygirls'?dragon('mary')+dragon('mary'):dragon('mary')+dragon('zhenya')}<b>${t.group==='theygirls'?'Две девочки':t.group==='we'?'Мэри: «Мы с Женей»':'Женя и Мэри'}</b></div>`:''}`;
 }

 function butterflies(t,s){return `<div class="mg-meadow-friend">${dragon('mary',s.feedback?.correct?1:0)}</div><div class="mg-butterflies">${t.choices.map((id,i)=>`<button style="--i:${i}" data-do="l2-answer" data-answer="${id}" ${!s.heard.includes(t.id)||s.feedback?'disabled':''} aria-label="Бабочка: ${esc(api.term(id).pinyin)}">${art('butterfly','Бабочка со слогом на крыле')}<b>${esc(api.term(id).pinyin)}</b></button>`).join('')}</div><div class="mg-butterfly-count">Бабочки-проводники: ${s.garden?.butterflies?.length||0} / 8</div>`;}
 function butterflyIntro(){return `<div class="mg-meadow-friend">${dragon('mary')}</div><div class="mg-butterflies mg-butterfly-intro">${Array.from({length:3},(_,i)=>`<figure style="--i:${i}">${art('butterfly','Бабочка на цветке')}</figure>`).join('')}</div>`;}
 function markup(t,s){const f=s.feedback;let html='';
  if(t.game==='mirror')html=reflection(s)+`<div class="mg-word-keys">${t.choices.map(id=>`<button class="secondary" data-do="l2-answer" data-answer="${id}" ${f?'disabled':''}>${label(id)}</button>`).join('')}</div>`;
  if(t.game==='apple')html=apples(t,s);
  if(t.game==='butterfly')html=butterflies(t,s);
  if(f&&['mirror','apple','butterfly'].includes(t.game))html+=`<div class="mg-result ${f.correct?'correct':'retry'}" role="status">${f.correct?'✓ Правильно!':t.game==='butterfly'?'Это другой слог. Послушай ещё раз.':'Попробуй ещё раз.'}</div>${t.game==='butterfly'?`<div class="mg-butterfly-reaction">${art('butterfly-'+(f.correct?'happy':'sad'),f.correct?'Бабочка улыбается и показывает лайк':'Бабочка грустит, на щеках слёзки')}</div>`:''}`;
  if(t.audio&&!f)html+=`<div class="l2-controls mg-audio">${primary('l2-play',s.heard.includes(t.id)?'▶ Послушать ещё раз':'▶ Слушать слово')}${secondary('l2-play-slow','▶ Медленно')}<small>${s.heard.includes(t.id)?'Выбери услышанное.':'Сначала послушай до конца.'}</small></div>`;
  return html;
 }
 function passport(t,state){return `<div class="mg-passport-hero">${dragon(t.actor||'mary',state.feedback?.correct?1:0)}<div class="mg-passport-label">${state.feedback?.correct?label(state.feedback.term):'<b>Пропуск ждёт подписи</b>'}</div></div>`;}
 function correction(t,s){return `<div class="mg-correction-hero">${dragon(t.actor)}</div><div class="mg-wrong-label"><small>Зеркало подписало героя так:</small><div>${t.sentence.map((id,i)=>`<button class="${s.errorIndex===i?'selected':''}" data-do="l2-error-select" data-index="${i}" aria-label="Проверить слово ${esc(api.term(id).hanzi)}">${label(id)}</button>`).join('')}</div></div><div class="mg-replacements"><h3>${Number.isInteger(s.errorIndex)?'Выбери слово для замены':'Сначала найди ошибку в подписи'}</h3><div>${t.choices.map(id=>`<button class="secondary" data-do="l2-answer" data-answer="${id}" ${Number.isInteger(s.errorIndex)?'':'disabled'}>${label(id)}</button>`).join('')}</div></div>`;}
 function bind(t,s){dispose();const f=s.feedback;if(!f||!['mirror','apple','butterfly','passport','dialogue','correction'].includes(f.game))return;
  const token=generation;
  if(f.game==='apple'){
   const apple=[...d.stage.querySelectorAll('.mg-apples button')].find(b=>b.dataset.answer===f.selected),basket=d.stage.querySelector('.mg-basket');
   if(apple&&basket&&f.correct){
    const a=apple.getBoundingClientRect(),z=basket.getBoundingClientRect(),scale=d.stage.getBoundingClientRect().width/1280;
    const dx=(z.x+z.width/2-a.x-a.width/2)/scale,dy=(z.y+z.height*.30-a.y-a.height/2)/scale;
    apple.classList.add('mg-falling');
    const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // Gravity-shaped fall: no upward flight. The chosen apple shrinks as it
    // enters the basket; the counter changes only when it actually lands.
    animations.push(apple.animate(reduced?[{opacity:1},{opacity:0}]:[
     {transform:'translate(0,0) rotate(-4deg) scale(1)',opacity:1},
     {transform:`translate(${dx*.22}px,${dy*.06}px) rotate(5deg) scale(.92)`,offset:.28},
     {transform:`translate(${dx*.68}px,${dy*.44}px) rotate(-8deg) scale(.70)`,offset:.65},
     {transform:`translate(${dx}px,${dy}px) rotate(0deg) scale(.38)`,opacity:1,offset:.9},
     {transform:`translate(${dx}px,${dy+20}px) scale(.3)`,opacity:0}
    ],{duration:reduced?180:1100,easing:'linear',fill:'forwards'}));
    landingTimer=setTimeout(()=>{
     if(token!==generation)return;
     const count=s.garden?.collected?.length||0;
     basket.setAttribute('aria-label','Собрано яблок: '+count);
     basket.querySelector('b').textContent='Яблок: '+count;
     basket.querySelector('.mg-basket-fruit').innerHTML=Array.from({length:Math.min(6,count)},()=>art('apple','Собранное яблоко')).join('');
     basket.classList.add('mg-caught');
    },reduced?180:1050);
   }else if(apple){animations.push(apple.animate([{transform:'rotate(0)'},{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],{duration:420}));}
  }

  const ready=()=>{const now=d.game().state;if(token!==generation||now.activeLesson!==2||now.practice?.active||now.lessonTwo?.feedback?.step!==f.step)return;if(document.hidden||document.querySelector('#overlay:not(:empty)')||!d.canSend()){timer=setTimeout(ready,250);return;}send({type:'l2-ack'});};const sentence=['passport','dialogue','correction'].includes(f.game);timer=setTimeout(ready,sentence?(f.correct?1100:3000):f.game==='butterfly'?2300:1500);
 }
 return{markup,reflection,passport,correction,butterflyIntro,bind,dispose};
}
