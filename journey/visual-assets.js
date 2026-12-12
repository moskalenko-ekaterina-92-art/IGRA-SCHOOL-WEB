import {meaningArt} from './adventure-ui.js';
import {magicThemes} from './magic-themes.js';
import {clubArtPaths} from './club-art.js';
import {languageBook} from './language-books.js';
import {shopImages} from './shop-art.js';
import {birthdayArtPaths} from './birthday-ui.js';
import {foreignGuests} from './foreign-guests.js';

const imagePath=s=>typeof s==='string'&&/^\/(?!\/)[^<>"\s]+\.(?:png(?:\.webp)?|webp|jpg|svg)$/i.test(s);
export function taskVisualAssets(t,lesson,round=0){
 if(!t||!lesson)return [];
 const sources=new Set(),add=s=>{if(imagePath(s))sources.add(s);};
 const walk=value=>{if(typeof value==='string')add(value);else if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object')Object.values(value).forEach(walk);};
 const n=lesson.number,r=t.game?.rounds?.[round];
 if(n===5&&t.schoolScene){
  if(['friends','photo'].includes(t.schoolScene))add('/IGRA-SCHOOL-WEB/lesson05/school-friends-cutout-dec9.webp');
  if(['classroom','classroom-question'].includes(t.schoolScene))add('/IGRA-SCHOOL-WEB/lesson05/school-pupils-cutout-dec9.webp');
  for(const name of ['fox','pik','rozi','top'])add('/IGRA-SCHOOL-WEB/lesson05/'+name+'.webp');
 }
 if(n===11&&t.ageBoard)add('/IGRA-SCHOOL-WEB/lesson11/teacher-board-v2.png.webp');
 if(n===11&&t.expressGame?.kind==='moles')add('/IGRA-SCHOOL-WEB/lesson11/owl-burrow-dec8.png.webp');
 if(n===12){
  if(t.guestWelcome||t.game?.harborCast){add('/IGRA-SCHOOL-WEB/lesson12/hero.png.webp');foreignGuests.forEach(g=>add(g.image));}
  if(t.guestFriendship)add('/IGRA-SCHOOL-WEB/lesson12/friends-dec7.png.webp');
  if(t.expressGame?.kind==='moles')add('/IGRA-SCHOOL-WEB/lesson12/cloud-platform.png.webp');
 }
 if(t.game?.carnivalConversation){add('/IGRA-SCHOOL-WEB/lesson10/mika-listening.webp');add('/IGRA-SCHOOL-WEB/lesson10/lumi-pizza.webp');}
 if(n===9){
  [t.term,r?.term,r?.expected,...r?.choices||[]].forEach(id=>add(birthdayArtPaths[id]));
  if(t.birthdayScene){Object.values(birthdayArtPaths).forEach(add);add('/IGRA-SCHOOL-WEB/lesson09/animals-atlas.png.webp');}
  if(t.birthdayScene==='zodiac')add('/IGRA-SCHOOL-WEB/lesson09/zodiac-frame-dec10.webp');
  if(t.game?.birthdayDialogue){add('/IGRA-SCHOOL-WEB/lesson09/animals-atlas.png.webp');add('/IGRA-SCHOOL-WEB/hero/motion-turtle-0.webp');add('/IGRA-SCHOOL-WEB/lesson09/birthday-bunny.webp');for(const path of ['/IGRA-SCHOOL-WEB/lesson05/pencil.webp','/IGRA-SCHOOL-WEB/lesson05/wallet.webp','/IGRA-SCHOOL-WEB/lesson05/book.webp','/IGRA-SCHOOL-WEB/lesson07/phone.webp'])add(path);}
  if(t.game?.zodiacGame){add('/IGRA-SCHOOL-WEB/lesson09/animals-atlas.png.webp');add('/IGRA-SCHOOL-WEB/lesson09/zodiac-hide-garden-v1.png.webp');if(t.game.zodiacGame==='hide')for(let i=1;i<=4;i++)add(`/IGRA-SCHOOL-WEB/lesson09/hide-bush-${i}-dec10.webp`);if(t.game.zodiacGame==='painter')add('/IGRA-SCHOOL-WEB/lesson09/bunny-painter-v1.png.webp');}
 }
 if(n===8){
  const ids=[t.term,...t.model||[],...t.sceneLesson?.cards?.map(c=>c.art)||[],r?.item,r?.expected,...r?.choices||[],...r?.inventory||[]];
  ids.forEach(id=>add(shopImages[id]));
  if(t.shopModel)Object.values(shopImages).forEach(add);
  if(t.shopModel==='distance'||r?.variant==='shopNear')add('/IGRA-SCHOOL-WEB/lesson08/shop-cabinet-v3.png.webp');
  if(['shopList','shopPrice'].includes(r?.variant)||r?.shopCounter){for(const name of ['counter','cart','basket'])add('/IGRA-SCHOOL-WEB/lesson08/shop-'+name+'-v3.png.webp');}
  if(t.shopReward)add('/IGRA-SCHOOL-WEB/lesson08/shop-celebration-v3.png.webp');
  if(t.shopIntro||t.shopDelivery)add('/IGRA-SCHOOL-WEB/lesson08/shop-squirrel-delivery-v2.png.webp');
 }
 if(n===7){
  for(const id of [t.clubWordArt,r?.person,r?.photo,t.clubOpenEnding?'clubOpen':null,...r?.choices||[]])add(clubArtPaths[id]);
  if(r?.variant==='clubBag')add(clubArtPaths.clubBagInside);
  if(r?.variant==='pocket')add(clubArtPaths.clubPocketInside);
  if(t.clubGrammar==='both')add(clubArtPaths.clubFriendsRead);
  if(t.clubLibraryIntro||t.clubGrammar==='and'||r?.variant==='languages')for(const id of ['chinese','french','english','japanese','spanish','russian'])add(`/IGRA-SCHOOL-WEB/lesson07/club-book-${id}-v3.png.webp`);
 }
 if(n===6)for(const sport of ['hockey','baseball'])if([t.term,...t.sceneLesson?.cards?.map(c=>c.art)||[],r?.expected,...r?.choices||[]].includes(sport))add(`/IGRA-SCHOOL-WEB/lesson06/sports-${sport}-team-v2.png.webp`);
 if(t.sceneLesson||t.game?.mode==='scene-quest'){
  if(n===6)add('/IGRA-SCHOOL-WEB/lesson06/sports-team-atlas-v1.png.webp');
  if(n===7){for(const name of ['club-dad-pocket-v1','express-green-bag'])add('/IGRA-SCHOOL-WEB/lesson07/'+name+'.png.webp');for(const name of ['cat','panda','rabbit'])add('/IGRA-SCHOOL-WEB/hero/motion-'+name+'-0.webp');}
 }
 if(t.game?.pandaJourney){add('/IGRA-SCHOOL-WEB/mechanics-art/enchanted-pond.png.webp');add('/IGRA-SCHOOL-WEB/mechanics-art/fairytale-stepping-stone.png.webp');}
 if(t.game?.combinationSafe){add('/IGRA-SCHOOL-WEB/mechanics-art/musical-safe.png.webp');add('/IGRA-SCHOOL-WEB/lesson03/gift-0.webp');}
 if(t.game?.deliverySorting){add('/IGRA-SCHOOL-WEB/lesson03/gift-0.webp');add('/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp');}
 walk({...t,game:t.game?{...t.game,rounds:r?[r]:[]}:undefined});
 add(magicThemes[n]?.hero);
 const phase=t.express?.phase;
 add(t.background||t.adventure?.background||({station:'/IGRA-SCHOOL-WEB/lesson07/express-station.png.webp',baggage:'/IGRA-SCHOOL-WEB/lesson07/express-baggage.png.webp',clouds:'/IGRA-SCHOOL-WEB/lesson07/express-clouds.png.webp',route:'/IGRA-SCHOOL-WEB/lesson07/express-clouds.png.webp',reading:'/IGRA-SCHOOL-WEB/lesson07/L7B.webp',festival:'/IGRA-SCHOOL-WEB/lesson07/express-festival.png.webp'}[phase])||lesson.background||(t.event?.startsWith('G')?`/IGRA-SCHOOL-WEB/art/${t.event==='G24'?'G13':t.event}.png.webp`:`/lesson${String(n).padStart(2,'0')}/${t.event}${n>=11?'.png.webp':'.webp'}`));
 const ids=new Set([t.term,t.expected,...t.choices||[],...t.model||[],r?.term,r?.expected,...r?.choices||[]].filter(id=>typeof id==='string'&&lesson.terms[id]));
 for(const id of ids){
  for(const match of (languageBook(id,s=>String(s))||'').matchAll(/src="([^"]+)"/g))add(match[1]);
  walk(lesson.terms[id]);
  const markup=meaningArt(n,lesson.terms,id,s=>String(s));
  for(const match of markup.matchAll(/(?:src|href)="([^"]+)"/g))add(match[1]);
 }
 return [...sources];
}
