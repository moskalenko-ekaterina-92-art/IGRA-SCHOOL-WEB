// Positions are independent of questions and network requests. A lane keeps
// moving when the active word changes; escaped creatures circle back around.
export const makePykhtikiMotion=()=>[400,540,650].map(x=>({x,returning:false}));
export function movePykhtiki(lanes,seconds,{paused=false,slow=false,activeLane=0}={}){
 if(paused)return lanes;
 for(const [i,p] of lanes.entries()){
  if(p.returning){p.x+=1100*seconds;if(p.x>=850){p.x=700;p.returning=false;}}
  else{p.x-=(i===activeLane?76:48+i*5)*(slow?.6:1)*seconds;if(p.x< -275)p.x+=1000;}
 }
 return lanes;
}
