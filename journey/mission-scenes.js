import {audioThemes} from './audio-visuals.js';
import {frogAsset} from './frog-journey.js';
const sheetLessons=new Set([4,5,6,8,10,11,12,13,14,15]);
const successImages={1:'/IGRA-SCHOOL-WEB/hero/motion-chick-4.webp',2:'/IGRA-SCHOOL-WEB/lesson02/mary-1.webp',3:'/IGRA-SCHOOL-WEB/lesson03/pip-1.webp',7:'/IGRA-SCHOOL-WEB/lesson07/otter-reading.png.webp',9:'/IGRA-SCHOOL-WEB/lesson09/birthday-bunny-happy.webp'};
const heroLesson=src=>Number(src?.match(/\/lesson(\d+)\//)?.[1]||1);
export function heroArt(src,mood='working',cls=''){
 const n=heroLesson(src),alt=mood==='success'?'Герой радуется выполненной миссии':mood==='problem'?'Герой просит помочь':'Герой помогает в работе';
 if(/\/hero\/motion-(cat|panda|rabbit)-/.test(src))return `<img class="${cls}" src="${src}" alt="${alt}" draggable="false">`;
 if(n===7)return `<img class="${cls}" src="${mood==='success'?'/IGRA-SCHOOL-WEB/lesson07/express-oli-happy-v1.png.webp':mood==='problem'?'/IGRA-SCHOOL-WEB/lesson07/express-oli-search.png.webp':src}" alt="${alt}" draggable="false">`;
 if(n===4)return `<img class="${cls} squirrel-pose" src="/IGRA-SCHOOL-WEB/lesson04/${mood==='success'?'squirrel-success-v3.png.webp':mood==='problem'?'squirrel-welcome-v3.png.webp':'squirrel.webp'}" alt="${alt}" draggable="false">`;
 if(sheetLessons.has(n)&&mood!=='working')return `<svg class="hero-mood ${cls} mood-${mood}" role="img" aria-label="${alt}" viewBox="0 0 887 887" preserveAspectRatio="xMidYMax meet"><image href="/lesson${String(n).padStart(2,'0')}/hero-moods-v2.png.webp" x="${mood==='success'?-887:0}" y="0" width="1774" height="887"/></svg>`;
 const art=mood==='success'?successImages[n]||src:n===3&&mood==='working'?'/IGRA-SCHOOL-WEB/lesson03/pip-2.webp':src;
 return `<img class="${cls}" src="${art}" alt="${alt}" draggable="false">`;
}
const pic=(src,alt='')=>`<img src="${src}" alt="${alt}" draggable="false">`;
const missionArt={bridge:['/IGRA-SCHOOL-WEB/mechanics-art/treasure-bridge.png.webp','Мост друзей'],safe:['/IGRA-SCHOOL-WEB/mechanics-art/musical-safe.png.webp','Звуковая шкатулка'],post:['/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp','Волшебный почтовый ящик'],mirror:['/IGRA-SCHOOL-WEB/adventure-mirror.webp','Зеркало друзей'],sign:['/IGRA-SCHOOL-WEB/lesson01/jade-storybook.webp','Книга записей'],pairs:['/IGRA-SCHOOL-WEB/lesson01/jade-storybook.webp','Книга находок'],wheel:['/IGRA-SCHOOL-WEB/mechanics-art/syllable-wheel-v2.png.webp','Колесо слогов'],radio:['/IGRA-SCHOOL-WEB/mechanics-art/musical-safe.png.webp','Звуковая шкатулка'],'stroke-garden':['/IGRA-SCHOOL-WEB/mechanics-art/garden-bloom-v2.png.webp','Цветущий сад'],'stroke-lantern':['/IGRA-SCHOOL-WEB/adventure-lantern.webp','Светящийся фонарик'],'stroke-workshop':['/IGRA-SCHOOL-WEB/mechanics-art/enchanted-door.png.webp','Дверь мастерской'],'stroke-post':['/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp','Почта деталей'],'stroke-bridge':['/IGRA-SCHOOL-WEB/mechanics-art/treasure-bridge.png.webp','Мост черт']};
export function missionObject(a,win,esc){
 const kind=a.missionKind||'collection',state=win?'resolved':'problem';let body;
 if(kind==='names'){
  const friends=[['wang-0.webp','Ван Цзямин'],['mary-0.webp','Мэри'],['zhenya-0.webp','Женя'],['dima-v1.png.webp','Дима']];
  body=`<div class="mission-friends-cast">${friends.map(([file,name])=>`<figure>${pic('/IGRA-SCHOOL-WEB/lesson02/'+file,name)}<figcaption>${name}</figcaption></figure>`).join('')}</div>`;
 }else if(kind==='conversation'){
  const e=a.speechExample;body=`<div class="conversation-preview"><div class="preview-utterance">${e?`<strong lang="zh">${esc(e.hanzi)}</strong><span>${esc(e.pinyin)}</span><small>${esc(e.ru)}</small>`:'<strong>Давай поговорим!</strong>'}</div><div class="preview-speakers">${heroArt(a.hero,'working')}${pic(a.friend||'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Друг слушает и отвечает')}</div></div>`;
 }else if(kind==='pond')body=pic('/IGRA-SCHOOL-WEB/mechanics-art/enchanted-pond.png.webp','Пруд с дорожкой к берегу')+`<img class="pond-mission-frog" src="${frogAsset}" alt="Лягушка ждёт помощи">`;
 else {const [src,title]=kind==='audio'?(audioThemes[heroLesson(a.hero)]||audioThemes[1]):missionArt[kind]||[a.missionProp||a.prop||'/IGRA-SCHOOL-WEB/adventure-chest.webp','Находка для друзей'];body=pic(src,title);}
 return `<div class="mission-object mission-${kind} ${state}">${body}</div>`;
}
