import {languageBook} from './language-books.js';
import {cinemaArt} from './cinema-art.js';
import {shopArt} from './shop-art.js';
import {clubArtPaths} from './club-art.js';
export const sports=['football','basketball','pingpong','swimming','badminton','tennis','rugby','volleyball'];
const things={book:'/IGRA-SCHOOL-WEB/lesson05/book.webp',case:'/IGRA-SCHOOL-WEB/lesson05/case.webp',bag:'/IGRA-SCHOOL-WEB/lesson05/bag.webp',wallet:'/IGRA-SCHOOL-WEB/lesson05/wallet.webp',pencil:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',pen:'/IGRA-SCHOOL-WEB/lesson05/pen.webp',money:'/IGRA-SCHOOL-WEB/lesson05/money.webp',coach:'/IGRA-SCHOOL-WEB/lesson06/coach.webp',hockey:'/IGRA-SCHOOL-WEB/lesson06/hockey.webp',baseball:'/IGRA-SCHOOL-WEB/lesson06/baseball.webp',ball:'/IGRA-SCHOOL-WEB/lesson06/ball.webp',dad:'/IGRA-SCHOOL-WEB/lesson07/express-dad-backpack-v2.png.webp',goodfriend:'/IGRA-SCHOOL-WEB/lesson07/express-lena.png.webp',oli:'/IGRA-SCHOOL-WEB/lesson07/express-oli.png.webp',schoolbag:'/IGRA-SCHOOL-WEB/lesson07/express-green-bag.png.webp',phone:'/IGRA-SCHOOL-WEB/lesson07/phone.webp',glasses:'/IGRA-SCHOOL-WEB/lesson07/glasses.webp',fox:'/IGRA-SCHOOL-WEB/lesson05/fox.webp',rabbit:'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp',pik:'/IGRA-SCHOOL-WEB/lesson05/pik.webp',rozi:'/IGRA-SCHOOL-WEB/lesson05/rozi.webp',top:'/IGRA-SCHOOL-WEB/lesson05/top.webp'};
export function sceneArt(id,esc=x=>x){
 if(id==='clubAnd')return `<div class="club-and-picture">${languageBook('chinese',esc)}<div><b lang="zh">和</b><span>hé · и</span></div>${languageBook('french',esc)}</div>`;
 if(clubArtPaths[id])return `<img class="sq-object club-art-${id}" src="${clubArtPaths[id]}" alt="" draggable="false">`;
 if(['hockey','baseball'].includes(id))return `<img class="sq-photo sq-team-photo" src="/IGRA-SCHOOL-WEB/lesson06/sports-${id}-team-v2.png.webp" alt="Команда играет: ${id==='hockey'?'хоккей':'бейсбол'}" draggable="false">`;
 if(id.startsWith('shop-set:')){const [,item,count]=id.split(':');return `<div class="sq-object shop-product-set">${Array.from({length:Number(count)},()=>sceneArt(item,esc)).join('')}</div>`;}
 const shop=shopArt(id,esc);if(shop)return shop;
 const cinema=cinemaArt(id,esc);if(cinema)return cinema;
 const club={clubDad:'/IGRA-SCHOOL-WEB/lesson07/club-dad-pocket-v1.png.webp',lucy:'/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp',panda:'/IGRA-SCHOOL-WEB/hero/motion-panda-0.webp'};
 Object.assign(club,{clubVisitorGirl:'/IGRA-SCHOOL-WEB/lesson07/club-visitor-girl-v2.png.webp',clubVisitorDad:'/IGRA-SCHOOL-WEB/lesson07/club-visitor-dad-v2.png.webp',clubVisitorBoy:'/IGRA-SCHOOL-WEB/lesson07/club-visitor-boy-v2.png.webp'});
 if(club[id])return `<img class="sq-object" src="${club[id]}" alt="" draggable="false">`;
 if(id==='team')return sceneArt('football',esc);
 if(id==='today')return '<div class="sq-calendar" role="img" aria-label="Сегодня на календаре"><span>СЕГОДНЯ</span><b>☀</b><i>День турнира</i></div>';
 if(id==='correct'||id==='incorrect')return `<div class="sq-verdict-art ${id}" role="img" aria-label="${id==='correct'?'Совпадает':'Не совпадает'}">${id==='correct'?'✓':'×'}</div>`;
 const at=sports.indexOf(id);if(at>=0)return `<div class="sq-photo" style="--photo-x:${at%4*100/3}%;--photo-y:${at<4?0:100}%" role="img" aria-label="Спортивная команда"></div>`;
 return languageBook(id,esc)||`<img class="sq-object" src="${things[id]||'/IGRA-SCHOOL-WEB/lesson05/book.webp'}" alt="" draggable="false">`;
}
