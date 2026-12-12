// Logical stage coordinates; targets cannot enter the instruction or control areas.
export const floatingBounds={left:365,right:1110,top:345,bottom:430};
export const initialFloatingTargets=()=>[
 {x:390,y:345,vx:54,vy:34},{x:730,y:420,vx:-43,vy:-38},{x:1080,y:350,vx:-52,vy:41}
];
export function advanceFloatingTargets(points,seconds){
 const dt=Math.min(.05,Math.max(0,seconds)),b=floatingBounds;
 const next=points.map(p=>({...p,x:p.x+p.vx*dt,y:p.y+p.vy*dt}));
 for(const p of next){if(p.x<b.left||p.x>b.right){p.x=Math.max(b.left,Math.min(b.right,p.x));p.vx*=-1;}if(p.y<b.top||p.y>b.bottom){p.y=Math.max(b.top,Math.min(b.bottom,p.y));p.vy*=-1;}}
 for(let i=0;i<next.length;i++)for(let j=i+1;j<next.length;j++){
  const a=next[i],c=next[j],dx=c.x-a.x,dy=c.y-a.y;
  if(Math.abs(dx)<190&&Math.abs(dy)<170&&(c.vx-a.vx)*dx+(c.vy-a.vy)*dy<0){[a.vx,c.vx]=[c.vx,a.vx];[a.vy,c.vy]=[c.vy,a.vy];}
 }
 return next;
}
