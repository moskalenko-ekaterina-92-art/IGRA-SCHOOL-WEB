import {animalArt,animalGallery} from './animal-gallery.js';
export function createNewWorlds({esc,actor,prop,label,number}){
 const object=id=>{
 if(id?.startsWith('zod-'))return animalArt(id);
 if(id==='disc')return '<div class="nw-disc"><i></i></div>';
 if(id==='paper')return '<div class="nw-paper"></div>';
 if(id==='picture')return '<div class="nw-paper drawing"><i>☀</i><span>⌁⌁⌁</span></div>';
 if(id==='photo')return `<div class="nw-photo">${actor('squirrel')}<i>✦</i></div>`;
 if(id==='folder')return '<div class="nw-folder"><i></i><b>✦</b></div>';
 if(id==='notebook')return '<div class="nw-notebook"><i></i><b>✦</b></div>';
 if(id==='mouseDevice')return '<div class="nw-mouse-device"><i></i></div>';
 if(id==='telephone')return '<div class="nw-phone"><i>☎</i><div>• • •<br>• • •<br>• • •</div></div>';
 if(id==='birthday')return cake();
 if(['wallet','case','pencil','book','phone'].includes(id))return prop(id);
 return null;
 };
 const stack=(id,count)=>`<div class="nw-object-stack count-${count}">${Array.from({length:count},()=>`<div>${object(id)}</div>`).join('')}</div>`;
 const group=ids=>`<div class="cr-group">${ids.map(id=>`<div>${actor(id)}</div>`).join('')}</div>`;
 const nearFar=(far=false,friend=false)=>`<div class="nw-distance"><div class="nw-distance-hero">${actor(friend?'cat':'squirrel')}</div><div class="nw-near ${far?'':'focus'}">${friend?actor('birthday-bunny'):object('disc')}<small>рядом с нами</small></div><div class="nw-far ${far?'focus':''}">${friend?actor('squirrel-girl'):object('disc')}<small>далеко</small></div><svg viewBox="0 0 500 290" aria-hidden="true"><path d="${far?'M120 200Q300 20 430 75':'M120 200Q175 170 210 215'}"/></svg></div>`;
 const card=()=>'<div class="nw-greeting-card"><img src="/IGRA-SCHOOL-WEB/lesson09/birthday-card.png.webp" alt="Праздничная открытка с цветами и бантом"><div><b lang="zh">生日快乐</b><small>shēngrì kuàilè</small><span>С днём рождения!</span></div></div>';
 function cake(){return '<div class="nw-cake nw-cake-illustrated"><img src="/IGRA-SCHOOL-WEB/lesson10/cake.webp" alt="Праздничный торт с кремом и клубникой"><span class="nw-candle"><i></i></span></div>';}
 function visual(id){const p=object(id);if(p)return `<div class="nw-single">${p}</div>`;
 if(id?.startsWith('animals-'))return animalGallery(Number(id.slice(8)),label);
 if(id?.startsWith('digits-'))return `<div class="nw-digits">${esc(id.slice(7))}</div>`;
 if(['squirrel','squirrel-girl','birthday-bunny'].includes(id))return group([id]);
 if(id==='teacher-timi')return group(['timi']);
 if(id==='cinema-team')return group(['squirrel','squirrel-girl']);
 if(['chinese-screen','cinema-win'].includes(id))return `<div class="nw-cinema"><div class="nw-screen">${id==='cinema-win'?'☀':'你好！'}<small>${id==='cinema-win'?'Истории вернулись!':'nǐ hǎo'}</small></div>${group(['squirrel','squirrel-girl'])}<div class="nw-discs-loaded">${stack('disc',3)}</div></div>`;
 if(id==='disc-box'||id==='disc-three')return `<div class="nw-box">${stack('disc',3)}</div>`;
 if(id==='empty-disc-box')return `<div class="nw-empty-world">${actor('squirrel')}<div class="nw-box empty"><span>Пусто</span></div><b>?</b></div>`;
 if(id==='flat-objects')return stack('paper',2)+stack('disc',1)+stack('photo',1);
 if(id==='paper-two')return stack('paper',2);
 if(id==='near-disc'||id==='far-disc')return nearFar(id==='far-disc');
 if(id==='case-many'||id==='case-twelve')return stack('case',12);
 if(id==='number-bundles')return '<div class="nw-digits">20 + 3<small>23</small></div>';
 if(id==='phone-code')return `<div class="nw-number-card">${actor('squirrel')}<span>☎<b>123 · 45</b><small>игровой номер</small></span></div>`;
 if(id==='ticket')return '<div class="nw-ticket">✦</div>';
 if(['birthday-curious','missing-friends'].includes(id))return `<div class="nw-searcher">${actor('birthday-bunny')}<span>?</span>${id==='missing-friends'?'<div class="nw-empty-place">Здесь никого нет</div>':''}</div>`;
 if(id==='birthday-happy')return group(['birthday-bunny-happy']);
 if(id==='birthday-friends')return group(['birthday-bunny-happy','squirrel','squirrel-girl']);
 if(id==='birthday-calendar')return `<div class="nw-calendar"><i>День рождения</i>${cake()}</div>`;
 if(id==='greeting-card')return card();
 if(id==='bunny-here'||id==='friend-there'||id==='near-far-friends')return nearFar(id!=='bunny-here',true);
 if(id==='lost-party-items')return stack('case',1)+stack('pencil',1)+stack('wallet',1);
 if(['case-near','pencil-near','wallet-near'].includes(id))return `<div class="nw-item-near">${actor('birthday-bunny-happy')}<div>${object(id.split('-')[0])}<b>Здесь</b></div></div>`;
 if(id==='birthday-win')return `<div class="nw-birthday-win">${group(['birthday-bunny-happy','squirrel','squirrel-girl'])}${cake()}${card()}</div>`;
 if(id==='calendar-wheel')return `<div class="nw-zodiac">${['🐀','🐂','🐅','🐇','🐉','🐍','🐎','🐐','🐒','🐓','🐕','🐖'].map((x,i)=>`<span style="--angle:${i*30}deg">${x}</span>`).join('')}<b>12 лет</b></div>`;
 return null;
 }
 function worldState(scene,world){
 if(number()===8)return ''; // The shop uses its own product and purchase scenes.
 if(number()===8&&scene==='L8A')return `<div class="nw-world-state nw-cinema-state">${[0,1,2].map(i=>`<div class="nw-loaded-disc" style="left:${607+i*100}px">${i<world.cinema?object('disc'):''}</div>`).join('')}${world.cinema===3?'<div class="nw-projection-beam"></div><div class="nw-projecting">☀<small>你好！</small></div>':''}</div>`;
 if(number()===8&&scene==='L8C')return `<div class="nw-world-state nw-delivery-shelf"><b>Доставка ${world.delivery} / 6</b>${[0,1,2,3,4,5].map(i=>`<div class="${i<world.delivery?'arrived':''}">${object('disc')}</div>`).join('')}</div>`;
 if(number()===9&&scene==='L9B')return `<div class="nw-world-state nw-found-shelf"><b>Нашли вместе</b>${[...new Set(world.found||[])].filter(id=>object(id)).map(id=>`<div>${object(id)}</div>`).join('')}</div>`;
 if(number()===9&&scene==='L9C')return `<div class="nw-world-state nw-party-lights">${Array.from({length:5},(_,i)=>`<i class="${i<world.final?'lit':''}" style="--i:${i}">✿</i>`).join('')}</div>`;
 return '';
 }
 return {visual,object,worldState};
}
