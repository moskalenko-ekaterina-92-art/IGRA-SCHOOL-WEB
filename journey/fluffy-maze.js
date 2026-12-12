import {createCourseArcade} from './course-arcade.js';

// Reuse the original green cell maze and its moving pursuers, inside one
// multi-round lesson game. Movement stays local; only a completed path is scored.
export function createFluffyMaze(d){
 let task=null,state=null,mount=0,audioTimer=0,lastAudio=null;
 async function listen(){
  const at=d.task(),v=d.state().learningGames?.[at.id],r=at.game.rounds[v?.round],token=d.game().devReview?.token;
  if(!r||v.feedback)return;
  await d.playRecording(d.audioUrl?.(r.audio)||d.terms()[r.audio]?.audio,d.stage.querySelector('[data-do="lg-listen"]'),async()=>{
   if(d.task().id===at.id&&d.game().devReview?.token===token&&d.state().learningGames?.[at.id]?.round===v.round&&!d.state().learningGames[at.id].feedback)await d.send({type:'c-game-action',step:at.id,action:{type:'listen'}});
  });
 }
 const arcade=createCourseArcade({
  ...d,hero:()=>d.task().game.hero,
  actor:src=>`<img src="${d.esc(src)}" alt="Герой в лабиринте">`,
  label:id=>`<b class="cr-han" lang="zh">${d.esc(d.terms()[id].hanzi)}</b><small class="cr-pin">${d.esc(d.terms()[id].pinyin||'')}</small>`,
  primary:(a,text,attrs='')=>`<button class="primary" data-do="${a}" ${attrs}>${text}</button>`,
  send:async a=>{
   const step=d.task().id,token=d.game().devReview?.token;
   if(!task||task.sourceId!==step||task.reviewToken!==token)return;
   const action=a.type==='c-ack'?{type:'ack'}:{type:a.type==='c-maze-caught'?'work-maze-caught':'work-maze-arrive',path:a.path};
   await d.send({type:'c-game-action',step,action});
  }
 });
 function render(t,v){
  const g=t.game,r=g.rounds[v.round],id=t.id+':'+v.round+':'+(d.game().devReview?.token||'');
  task={id,sourceId:t.id,reviewToken:d.game().devReview?.token,type:'c-maze',choices:r.choices,audio:r.audio,expected:r.expected,monsters:g.mazeMonsters,simpleRetryFeedback:true,continuous:g.continuous,autoRetry:g.autoRetry,autoStart:g.autoMazeAudio};
  state={heard:v.heard.includes(v.round)?[id]:[],arcadeAttempts:{[id]:v.tries},feedback:v.feedback?{...v.feedback,arcade:'maze',term:r.expected,position:v.work?.mazePosition,caught:v.work?.caught}:null};
  const html=arcade.markup(task,state),stamp=++mount;
  queueMicrotask(()=>{if(stamp===mount&&d.stage.querySelector('.fluffy-maze-game'))arcade.bind(task,state);});
  clearTimeout(audioTimer);
  const audioKey=id+':'+v.tries;
  if(g.autoMazeAudio&&!v.feedback&&!v.heard.includes(v.round)&&lastAudio!==audioKey){
   const start=()=>{if(stamp!==mount||d.task().id!==t.id)return;if(document.hidden||!d.canSend()||document.querySelector('#overlay:not(:empty)')||document.getElementById('speech-player')?.paused===false){audioTimer=setTimeout(start,300);return;}lastAudio=audioKey;void listen();};
   audioTimer=setTimeout(start,550);
  }
  return `<section class="lg-game fluffy-maze-game" aria-label="Лабиринт с пушистиками"><h2 class="lg-title">Лабиринт с пушистиками</h2><div class="fluffy-maze-clue"><div class="fluffy-maze-meaning"><small>НАЙДИ СЛОВО</small><strong>${d.esc(d.terms()[r.expected]?.ru||'Послушай запись')}</strong></div><button class="secondary" data-do="lg-listen">▶ Слушать</button><b>${v.round+1} / ${g.rounds.length}</b></div><img class="fluffy-maze-host" src="${d.esc(g.hero)}" alt="Друг помогает пройти лабиринт">${html}</section>`;
 }
 return {render,listen,click:(a,b)=>arcade.click(a,b,task,state),dispose(){mount++;clearTimeout(audioTimer);lastAudio=null;arcade.dispose();task=null;state=null;}};
}
