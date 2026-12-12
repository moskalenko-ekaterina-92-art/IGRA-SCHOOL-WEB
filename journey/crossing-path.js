export const crossingStart={x:6,y:76},crossingFinish={x:94,y:69};
export function crossingPair(round,total){
 const x=20+round*64/Math.max(1,total-1);
 return [{x,y:49},{x,y:75}];
}
export function crossingTrail(g,v){
 // Older saves did not retain stepping stones. Reconstruct only completed,
 // correct landings, never a target for the current question.
 return g.rounds.slice(0,v.round).map((r,i)=>{
  const saved=v.pandaTrail?.find(p=>p.round===i);
  const p=saved||r.graph.find(p=>p.term===r.expected);
  return {...p,round:i};
 });
}

// One visible stone per answer. Alternating columns advance to the far bank.
export function fullCrossingRoute(total){
 const columns=Math.ceil(total/3),ys=[84,56,28];
 const stones=Array.from({length:total},(_,i)=>{
  const column=Math.floor(i/3),lane=i%3;
  return {x:columns===1?50:10+column*80/(columns-1),y:ys[column%2?2-lane:lane],round:i};
 });
 return {stones,start:{x:3,y:84},finish:{x:97,y:stones.at(-1)?.y||84},columns,stoneWidth:Math.min(98,1000/Math.max(1,columns))};
}

export function fullCrossingState(g,v){
 const route=fullCrossingRoute(g.rounds.length),correct=!!v.feedback?.correct,wrong=!!v.feedback&&!correct;
 const next=route.stones[Math.min(v.round,route.stones.length-1)];
 const from=v.round?route.stones[Math.min(v.round-1,route.stones.length-1)]:route.start;
 const column=Math.floor(next.round/3),dx=route.columns>1?40/(route.columns-1):15;
 const miss={x:next.x+(column===route.columns-1?-dx:dx),y:next.y+(next.y===84?-14:14)};
 const finished=!!v.done||correct&&v.round===g.rounds.length-1;
 const done=v.done?g.rounds.length:v.round+(correct?1:0);
 const arrival={...route.finish,x:route.finish.x-3};
 return {...route,correct,wrong,next,from,miss,finished,done,arrival,actor:finished?arrival:correct?next:wrong?miss:from};
}
