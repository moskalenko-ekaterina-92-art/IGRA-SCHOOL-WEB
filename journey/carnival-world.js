// Lesson 10: shared scene vocabulary, with literal actions and separate expressions.
export function createCarnivalWorld({actor,prop}){
 const foodIds=['cake','rice','pizza','chocolate'];
 const names={cake:'Торт',rice:'Варёный рис',pizza:'Пицца',chocolate:'Шоколад'};
 const object=id=>foodIds.includes(id)?`<img class="cv-food" src="/IGRA-SCHOOL-WEB/lesson10/${id}.webp" alt="${names[id]}">`:null;
 const group=(ids,cls='')=>`<div class="cv-group ${cls}">${ids.map(id=>`<div>${actor(id)}</div>`).join('')}</div>`;
 const notes='<div class="cv-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></div>';
 function visual(id){
  if(foodIds.includes(id))return `<div class="cv-single">${object(id)}</div>`;
  if(['lumi-happy','lumi-worried','lumi-eating','mika-listening'].includes(id))return group([id==='lumi-worried'?'lumi':id]);
  if(id==='carnival-apart')return group(['lumi','mika'],'cv-apart')+'<span class="cv-broken-link" aria-label="Связь ещё не появилась">⋯ ? ⋯</span>';
  if(id==='carnival-today')return `<div class="cv-today"><div class="cv-calendar"><small>СЕГОДНЯ</small><b>☀</b><span>День карнавала</span></div>${actor('lumi-happy')}</div>`;
  if(['carnival-together','carnival-all-happy'].includes(id))return group(['lumi-happy','mika','cat'],'cv-together');
  if(id==='carnival-one-worried')return group(['mika','lumi','cat']);
  if(id==='carnival-hot')return group(['lumi-hot'])+'<i class="cv-sun" aria-label="Жаркое солнце">☀</i>';
  if(id==='carnival-new-ball')return `<div class="cv-new-ball">${prop('basketball')}<span>✦ Новый</span></div>`;
  if(id==='carnival-table')return `<div class="cv-feast">${group(['lumi-happy','mika'])}<div class="cv-table">${foodIds.map(object).join('')}</div></div>`;
  if(['carnival-music','carnival-listening-together'].includes(id))return `<div class="cv-music">${notes}${group(id==='carnival-music'?['mika-listening']:['lumi-happy','mika-listening'])}</div>`;
  if(id==='carnival-win')return `<div class="cv-win">${notes}${group(['lumi-playing','mika','cat'])}<div class="cv-final-food">${object('cake')}</div><div class="cv-friendship-ribbon">♥ Вместе получилось!</div></div>`;
  return null;
 }
 function worldState(scene,world){
  const treats=world.carnivalTreats||[],notesCount=world.carnivalNotes||0,lights=[world.carnivalLinks>0,treats.length>=4,notesCount>=6];
  let html=`<aside class="cv-world-state"><b>Секрет карусели</b><div>${['Друзья','Угощение','Музыка'].map((x,i)=>`<span class="${lights[i]?'lit':''}"><i>♥</i><small>${x}</small></span>`).join('')}</div>${scene==='L10C'?`<small>Мелодии ${notesCount} / 6</small>`:''}</aside>`;
  if(scene==='L10A')html+=`<div class="cv-carousel-sockets" aria-hidden="true">${lights.map((on,i)=>`<i class="${on?'lit':''}" style="--i:${i}">${on?'♥':''}</i>`).join('')}</div>`;
  if(scene==='L10B')html+=`<div class="cv-served-plates" aria-label="Поданные угощения">${foodIds.map(id=>`<span>${treats.includes(id)?object(id):''}</span>`).join('')}</div>`;
  if(scene==='L10C')html+=`<div class="cv-stage-lights" aria-hidden="true">${[2,4,6].map((n,i)=>`<i class="${notesCount>=n?'lit':''}" style="--i:${i}">♥</i>`).join('')}</div>${notesCount===6?'<div class="cv-melody-rings" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i><i>♫</i></div>':''}`;
  return html;
 }
 return {visual,object,worldState};
}
