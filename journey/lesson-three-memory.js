export function memoryBoard(task,state){const pages=[];for(let i=0;i<task.pairs.length;i+=4)pages.push(task.pairs.slice(i,i+4));const index=pages.findIndex(words=>words.some(id=>!state.memoryMatched.includes(id+'-zh')||!state.memoryMatched.includes(id+'-ru')));return {index:Math.max(0,index),total:pages.length,words:pages[Math.max(0,index)]};}
export function memoryOrder(words,seed){
 const cards=words.flatMap(id=>[id+'-zh',id+'-ru']);
 // Retain an already-started board when upgrading an older saved game.
 if(!seed){const order=cards.length===8?[0,3,4,1,6,5,2,7]:cards.length===4?[0,3,2,1]:cards.map((_,i)=>i);return order.map(i=>cards[i]);}
 let h=2166136261;for(const c of seed+'|'+words.join('|'))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;
 const random=()=>{h+=0x6D2B79F5;let x=h;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296;};
 for(let i=cards.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]];}return cards;
}
export function memoryLayout(words,game,task,state,lesson){
 const legacy=game.state.memoryLegacy?.includes(lesson+':'+state.cursor+':'+(state.runs||0));
 return memoryOrder(words,legacy?null:game.state.memorySeed+':'+lesson+':'+(state.runs||0)+':'+task.id);
}
