// The key is shuffled independently of the encoded message and answer pieces.
export function cipherView(round,seed='igra'){
 let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;
 const rand=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296;};
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const symbols=shuffle(round.cipher.map(x=>x.symbol)),map=round.cipher.map((x,i)=>({...x,symbol:symbols[i]}));
 let legend=shuffle(map);if(legend.every((x,i)=>x.id===round.targetPieces[i]))legend.push(legend.shift());
 const encoded=round.targetPieces.map(id=>map.find(x=>x.id===id).symbol);
 return {legend,encoded,pieces:shuffle(round.pieces)};
}
