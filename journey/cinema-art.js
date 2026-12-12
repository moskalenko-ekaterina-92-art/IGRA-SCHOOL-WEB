import {createNewWorlds} from './new-worlds.js';
import {photograph} from './flat-objects.js';
export function cinemaArt(id,esc){
 const objects=['disc','paper','picture','photo','folder','notebook','mouseDevice','telephone'];
 const img=src=>`<img src="${src}" alt="" draggable="false">`;
 const nw=createNewWorlds({esc,actor:()=>img('/IGRA-SCHOOL-WEB/lesson08/squirrel.webp'),prop:()=>img('/IGRA-SCHOOL-WEB/lesson05/case.webp'),label:()=>'',number:()=>8});
 if(id==='cinemaHero')return `<img class="sq-object" src="/IGRA-SCHOOL-WEB/lesson08/squirrel.webp" alt="" draggable="false">`;
 if(objects.includes(id))return `<div class="sq-object cinema-prop">${id==='photo'?photograph():nw.object(id)}</div>`;
 if(id==='near-disc'||id==='far-disc')return `<div class="sq-object cinema-distance">${nw.visual(id)}</div>`;
 if(id.startsWith('cinema-number:'))return `<div class="sq-object cinema-number" role="img" aria-label="Номер ${esc(id.split(':')[1])}">${esc(id.split(':')[1])}</div>`;
 if(id.startsWith('cinema:')){const [,item,n]=id.split(':'),count=Number(n);return `<div class="sq-object cinema-set count-${count}" role="img" aria-label="${count===0?'Пустая коробка':'Количество предметов: '+count}">${count?Array.from({length:count},()=>`<div>${item==='photo'?photograph():nw.object(item)}</div>`).join(''):'<span>Пусто</span>'}</div>`;}
 return '';
}
