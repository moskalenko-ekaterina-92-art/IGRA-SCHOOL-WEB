// Resample the whole stroke by distance, never just its first pointer events.
export function resampleStroke(points,limit=120){
 // Five decimals exceed screen precision and keep complex glyphs below the
 // action payload limit even on high-frequency stylus hardware.
 const compact=p=>p.map(v=>Math.round(v*100000)/100000);
 if(points.length<=limit)return points.map(compact);
 const lengths=[0];
 for(let i=1;i<points.length;i++)lengths.push(lengths.at(-1)+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 if(!lengths.at(-1))return [points[0],points.at(-1)].map(p=>[...p]);
 let k=1;return Array.from({length:limit},(_,i)=>{
  const distance=lengths.at(-1)*i/(limit-1);
  while(k<lengths.length-1&&lengths[k]<distance)k++;
  const t=(distance-lengths[k-1])/(lengths[k]-lengths[k-1]||1);
  return compact(points[k].map((v,j)=>points[k-1][j]+t*(v-points[k-1][j])));
 });
}
