import {propertyMeaning} from './property-dec8.js';
const image=(src,alt='')=>`<img src="${src}" alt="${alt}" draggable="false">`;
const mary='/IGRA-SCHOOL-WEB/lesson02/mary-0.webp',wang='/IGRA-SCHOOL-WEB/lesson02/wang-0.webp',zhenya='/IGRA-SCHOOL-WEB/lesson02/zhenya-0.webp',dima='/IGRA-SCHOOL-WEB/lesson02/dima-v1.png.webp',rabbit='/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp';
export function semanticScene(n,t,esc){
 const h=(t.hanzi||'').replace(/[。！？!?.]/g,''),frame=(body,caption=t.ru)=>`<figure class="meaning-scene semantic-scene"><div class="meaning-art">${body}</div><figcaption>${esc(caption||'')}</figcaption></figure>`;
 if(n===10&&h==='新')return frame(image('/IGRA-SCHOOL-WEB/lesson10/new-ball-dec10.webp','Новый мяч только что достали из подарочной упаковки'),'Новый — им ещё не играли');
 const property=propertyMeaning(t,esc);if(property)return property;
 if(t.strokePath)return frame(`<svg class="named-stroke" viewBox="0 0 200 120"><path d="${t.strokePath}"/></svg>`);
 if(h==='校'||h==='学校')return frame(image('/IGRA-SCHOOL-WEB/scene-art/school-building-v1.png.webp','Школа: классы с партами, звонок и вывеска'),t.ru);
 if(h==='校长'||(h==='长'&&t.pinyin?.includes('zhǎng')))return frame(image('/IGRA-SCHOOL-WEB/scene-art/principal-owl-v1.png.webp','Руководитель школы — сова за директорским столом'),'Директор руководит школой');
 if(t.portrait||['王家明','玛丽','热尼亚','季马'].includes(h))return frame(image(t.portrait||({'王家明':wang,'玛丽':mary,'热尼亚':zhenya,'季马':dima})[h],t.ru));
 if(['我们','他们','她们','你们'].includes(h)){
  const who=h==='我们'?'我':h==='你们'?'你们':'他们',girls=h==='她们',group=girls?[mary,'/IGRA-SCHOOL-WEB/lesson08/squirrel-girl.webp']:[wang,zhenya];
  return frame(`<div class="pronoun-scene"><div class="pronoun-speaker ${h==='我们'?'inside-group':''}">${image(girls?'/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp':mary,'Говорящий персонаж')}<span class="speech-mark">${h==='我们'?'Я тоже в группе':'Я говорю друзьям'}</span></div><div class="pronoun-group ${h==='我们'?'with-speaker':''}">${group.map(x=>image(x,girls?'Девочка':'Друг')).join('')}<b>${h==='我们'?'и мои друзья':h==='你们'?'я обращаюсь к вам':girls?'говорю о девочках':'говорю о других друзьях'}</b></div><span class="pronoun-direction">${h==='我们'?'⟷':'➜'}</span></div>`,t.ru);
 }
 if(h==='是')return frame(`<div class="identity-roles-scene">${image('/IGRA-SCHOOL-WEB/scene-art/identity-roles-v3.png.webp','Три героя рассказывают о себе. В облачках: черепашка учит у доски, кролик читает книгу, олень лечит медвежонка.')}<div class="identity-role-labels"><b>Я — учитель</b><b>Я — ученик</b><b>Я — врач</b></div></div>`,'Говорим, кто мы и чем занимаемся');
 if(h==='不')return frame(`<div class="negation-scene"><div>${image('/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp','Яблоко')}<b>Это яблоко.</b></div><div class="negation-claim"><span>Груша?</span><strong>Нет</strong><b>Это не груша.</b></div></div>`,'Отрицаем: это не груша');
 if(n===3&&['谢谢','不客气','再见'].includes(h)){
  if(h==='谢谢')return frame(`<div class="courtesy-scene gratitude">${image('/IGRA-SCHOOL-WEB/lesson03/pip-2.webp','Пип получил посылку')}<div class="gift-exchange">${image('/IGRA-SCHOOL-WEB/lesson03/gift-0.webp','Полученный подарок')}<span>←</span></div>${image(rabbit,'Друг передал подарок')}<b>Пип благодарит за подарок</b></div>`,'Получил подарок и благодарит');
  if(h==='不客气')return frame(`<div class="courtesy-scene welcome">${image('/IGRA-SCHOOL-WEB/lesson03/pip-1.webp','Пип рад помочь')}<div class="gift-exchange"><span>♥</span><small>Спасибо!</small></div>${image(rabbit,'Друг благодарит Пипа')}<b>Пип отвечает на благодарность</b></div>`,'«Рад помочь!» — ответ на спасибо');
  return frame(`<div class="farewell-friends">${image('/IGRA-SCHOOL-WEB/scene-art/pip-farewell-v2.png.webp','Пип и кролик машут друг другу на прощание, стоя на дорожке')}</div>`,'Друзья говорят друг другу: «До свидания!»');
 }
 return null;
}
