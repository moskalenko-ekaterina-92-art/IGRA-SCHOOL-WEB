// A bounded, shared decode cache. Foreground requests overtake speculative work;
// missing decoration and slow connections never block opening the lesson.
export function createImageCache({ImageClass=Image,concurrency=4,limit=32,timeoutMs=5000}={}){
 const entries=new Map(),queue=[];let running=0;
 function trim(){for(const [key,value] of entries){if(entries.size<=limit)break;if(value.status==='loaded')entries.delete(key);}}
 function pump(){
  while(running<concurrency&&queue.length){
   queue.sort((a,b)=>b.priority-a.priority);const entry=queue.shift();running++;entry.status='loading';
   const image=entry.image=new ImageClass();image.decoding='async';image.fetchPriority=entry.priority?'high':'low';
   let settled=false;
   const finish=status=>{if(settled)return;settled=true;clearTimeout(timer);image.onload=image.onerror=null;entry.status=status;running--;entry.resolve(status);if(status!=='loaded')entries.delete(entry.src);trim();pump();};
   const timer=setTimeout(()=>finish('timeout'),timeoutMs);
   image.onerror=()=>finish('error');image.onload=async()=>{try{await image.decode?.();}catch{}finish('loaded');};
   try{image.src=entry.src;}catch{finish('error');}
  }
 }
 function load(src,priority=0){
  if(entries.has(src)){const entry=entries.get(src);entry.priority=Math.max(entry.priority,priority);entries.delete(src);entries.set(src,entry);return entry.promise;}
  const entry={src,priority,status:'queued'};entry.promise=new Promise(resolve=>entry.resolve=resolve);entries.set(src,entry);queue.push(entry);return entry.promise;
 }
 const unique=sources=>[...new Set((sources||[]).filter(Boolean))];
 function prefetch(sources){const jobs=unique(sources).map(src=>load(src));pump();return Promise.all(jobs);}
 async function ready(sources,budgetMs=1800){
  const jobs=unique(sources).map(src=>load(src,1));pump();let timer;
  await Promise.race([Promise.all(jobs),new Promise(resolve=>timer=setTimeout(resolve,budgetMs))]);clearTimeout(timer);
 }
 return {prefetch,ready};
}
