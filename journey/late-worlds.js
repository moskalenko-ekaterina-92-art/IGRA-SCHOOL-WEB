import {lateMeaning} from './late-dec6-ui.js';
import {lateIslands} from './late-islands.js';
// Meaningful pictures share the established discovery layout; none sit over labels.
export function lateVisual(number,id,esc){
 const modern=lateMeaning(number,id?.replace(/^late-/,''),{},esc);if(modern)return modern;
 const theme=lateIslands[number];if(!theme)return null;
 const key=id?.replace(/^late-/,'');
 const im=(src,alt)=>`<img src="${src}" alt="${esc(alt)}">`;
 const hero=()=>im(theme.hero,theme.name),object=()=>im(theme.object,theme.objectName);
 const caption=(html,text,cls='')=>`<figure class="late-picture ${cls}"><div class="late-art">${html}</div><figcaption>${esc(text)}</figcaption></figure>`;
 const badge=text=>`<b class="late-badge">${esc(text)}</b>`;
 const simpleHouse=(shop=false)=>`<svg viewBox="0 0 240 240" class="late-house" role="img" aria-label="${shop?'Магазин':'Дом'}"><path d="M30 105V215Q120 232 210 215V105" fill="#c2ee3c" stroke="#78a927" stroke-width="7"/><path d="M15 108Q120-25 225 108Z" fill="#f54894" stroke="#ff8bc1" stroke-width="8"/><rect x="94" y="140" width="54" height="82" rx="22" fill="#ffc63e" stroke="#fff19b" stroke-width="7"/><rect x="47" y="124" width="31" height="40" rx="10" fill="#64e9ef" stroke="#fff6b1" stroke-width="6"/><rect x="162" y="124" width="31" height="40" rx="10" fill="#64e9ef" stroke="#fff6b1" stroke-width="6"/>${shop?'<path d="M20 100H220V128Q195 150 170 128Q145 150 120 128Q95 150 70 128Q45 150 20 128Z" fill="#ffe35a" stroke="#f2ad26" stroke-width="4"/>':''}</svg>`;
 const house=(shop=false)=>[12,13].includes(number)?im('/lesson'+number+'/'+(number===12?'fifi':'bublik')+'-house.png.webp',number===12?'Дом Фифи':'Дом-пекарня Бублика'):simpleHouse(shop);
 const flag=id=>{const bars=id==='russia'?'<path fill="#fff" d="M0 0H300V60H0Z"/><path fill="#1758c8" d="M0 60H300V120H0Z"/><path fill="#e53950" d="M0 120H300V180H0Z"/>':id==='france'?'<path fill="#1647a2" d="M0 0H100V180H0Z"/><path fill="#fff" d="M100 0H200V180H100Z"/><path fill="#ef4456" d="M200 0H300V180H200Z"/>':id==='china'?'<path fill="#ed354c" d="M0 0H300V180H0Z"/><g fill="#ffdf4c"><path d="m48 25 8 24 25 0-20 15 8 24-21-15-21 15 8-24-20-15h25z"/><path d="m99 15 3 9h10l-8 6 3 9-8-6-8 6 3-9-8-6h10z"/><path d="m117 40 3 9h10l-8 6 3 9-8-6-8 6 3-9-8-6h10z"/><path d="m117 73 3 9h10l-8 6 3 9-8-6-8 6 3-9-8-6h10z"/><path d="m99 98 3 9h10l-8 6 3 9-8-6-8 6 3-9-8-6h10z"/></g>':'<path fill="#19468a" d="M0 0H300V180H0Z"/><path d="M0 0L300 180M300 0L0 180" stroke="#fff" stroke-width="34"/><path d="M0 0L300 180M300 0L0 180" stroke="#e6354d" stroke-width="13"/><path d="M150 0V180M0 90H300" stroke="#fff" stroke-width="52"/><path d="M150 0V180M0 90H300" stroke="#e6354d" stroke-width="31"/>';return `<svg viewBox="0 0 300 180" class="late-flag" aria-label="Флаг" role="img">${bars}</svg>`;};
 if(key==='problem'){
  const figure=(src,alt,label,cls='')=>`<div class="late-problem-figure ${cls}">${im(src,alt)}<span>${esc(label)}</span></div>`;
  const scenes={
   11:figure(theme.hero,theme.name,'Тиша','guide')+figure(theme.object,'Фонарик с перепутанной подписью','Чей фонарик?','prop')+figure('/IGRA-SCHOOL-WEB/lesson11/sister.png.webp','Младшая сестра Тиши','Сколько лет сестрёнке?'),
   12:figure(theme.hero,theme.name,'Фифи','guide')+figure('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Новый гость у причала','Как зовут?')+figure('/IGRA-SCHOOL-WEB/hero/motion-panda-0.webp','Гость ждёт знакомства','Из какой страны?'),
   13:figure(theme.hero,theme.name,'Бублик','guide')+figure(theme.object,'Заказ без адреса','Куда доставить?','prop')+figure('/IGRA-SCHOOL-WEB/lesson07/phone.webp','Звонок заказчику','Узнаем адрес'),
   14:figure(theme.hero,theme.name,'Кики','guide')+figure('/IGRA-SCHOOL-WEB/lesson14/family-koala-dec10.webp','Фотография семьи','Кто на фотографии?','photo')+figure('/IGRA-SCHOOL-WEB/lesson14/pets.png.webp','Фотография питомцев','Сколько питомцев?','photo'),
   15:figure(theme.hero,theme.name,'Искорка','guide')+figure('/IGRA-SCHOOL-WEB/lesson15/doctor.png.webp','Врач ждёт приглашения','Кто поможет гостям?')+figure('/IGRA-SCHOOL-WEB/lesson15/grandpa.png.webp','Дедушка готовится к встрече','Познакомим родных')
  };
  return `<div class="late-problem-scene">${scenes[number]}</div>`;
 }
 if(['required-guide','hero','win'].includes(key))return caption(hero()+(key==='win'?object():''),key==='win'?theme.win:theme.name);
 if(key==='object')return caption(object(),theme.objectName);
 if(number===11){
  const sister=()=>im('/IGRA-SCHOOL-WEB/lesson11/sister.png.webp','Младшая сестра Тиши с рюкзаком');
  if(key==='primary')return caption(im('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Ученик начальной школы')+im('/IGRA-SCHOOL-WEB/lesson07/book.webp','Книга ученика'),'Ученик начальной школы');
  if(['sister','sister8'].includes(key))return caption(sister()+(key==='sister8'?badge('8 лет'):''),key==='sister8'?'Младшая сестра · 8 лет':'Младшая сестра Тиши');
  if(['age','years','age12'].includes(key))return caption(hero()+badge(key==='age'?'? лет':'12 лет'),key==='age'?'Спрашиваем о возрасте':'Тише двенадцать лет');
 }
 if(number===12){
  if(['china','russia','france','britain'].includes(key))return caption(flag(key),{china:'Китай',russia:'Россия',france:'Франция',britain:'Великобритания'}[key]);
  if(key==='surname')return caption(hero()+badge('张 · Чжан'),'Фамилия гостя — Чжан');
  if(key==='ne')return caption(hero()+badge('А ты?'),'Фифи ответила и спрашивает собеседника');
  if(['from','come'].includes(key))return caption(flag('china')+'<b class="late-arrow">➜</b>'+hero(),key==='from'?'Из Китая — начало пути':'Гость приезжает к Фифи');
  if(key==='visit')return caption(hero()+im('/IGRA-SCHOOL-WEB/lesson06/ball.webp','Мяч для игры')+im('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Друг играет с Фифи'),'Фифи и друг играют в мяч');
  if(['home','invite'].includes(key))return caption(house()+hero()+(key==='invite'?im('/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp','Гость Фифи'):''),key==='home'?'Дом Фифи':'Фифи встречает гостя: «Добро пожаловать!»');
 }
 if(number===13){
  if(['pizza','pizza2','twoPizza','onePizza','portion','want'].includes(key))return caption(object()+(['pizza2','twoPizza'].includes(key)?object():''),['portion','onePizza'].includes(key)?'Одна порция пиццы':['pizza2','twoPizza'].includes(key)?'Две порции пиццы':key==='want'?'Гость выбирает пиццу для заказа':'Пицца готова к доставке');
  if(key==='address6')return caption(house()+badge('6'),'Дом номер 6');
  if(['live','at','address8','houseNumber'].includes(key))return caption(house()+badge('8'),key==='at'?'Бублик находится у дома':key==='houseNumber'?'Номер дома — 8':'Бублик живёт в доме 8');
  if(key==='shop')return caption(house(true)+object(),'Магазин, где можно купить пиццу');
  if(key==='clerk')return caption(hero()+object(),'Бублик принимает заказ — он продавец');
  if(['phoneHello','pleaseAsk'].includes(key))return caption(hero()+im('/IGRA-SCHOOL-WEB/lesson07/phone.webp','Телефон'),key==='phoneHello'?'Бублик отвечает на звонок: «Алло!»':'Вежливо начинаем вопрос');
  if(['soon','arrive','okay'].includes(key))return caption(hero()+(key==='okay'?badge('✓'):house()),key==='okay'?'Продавец согласился выполнить заказ':key==='soon'?'Бублик сейчас отправляется к дому':'Бублик добрался до нужного дома');
 }
 const pets=()=>im('/IGRA-SCHOOL-WEB/lesson14/pets.png.webp','Большой пёс и маленькая кошка');
 if(number===14){
  if(['familyCount','human','mom','brother','family4'].includes(key))return caption(im('/IGRA-SCHOOL-WEB/lesson14/family-koala-dec10.webp','Папа, мама, старший брат и Кики'),{familyCount:'Семья Кики: 4 человека · 四口人',human:'На фотографии — четыре человека',mom:'Мама — в розовом платье, вторая слева',brother:'Старший брат Кики — в жёлтой футболке',family4:'Папа, мама, старший брат и Кики'}[key],'late-family');
  if(['big','small','animalCount','dog','it','beautiful','still','catPet','pets','cat2'].includes(key))return caption(pets(),{big:'Пёс большой, кошка маленькая',small:'Кошка маленькая, пёс большой',animalCount:'Два питомца · 两只',dog:'Собака — слева',it:'Рассказываем о животном: 它',beautiful:'Какие красивые питомцы!',still:'Есть пёс, а ещё — кошка',catPet:'Кошка — справа',pets:'Большой пёс и маленькая кошка',cat2:'Маленькой кошке два года'}[key]);
 }
 if(number===15){
  const pictures={doctor:'doctor',youngerBrother:'brother',grandpa:'grandpa',grandma:'grandma'};
  if(pictures[key])return caption(im('/IGRA-SCHOOL-WEB/lesson15/'+pictures[key]+'.png.webp',{doctor:'Папа Искорки — врач',youngerBrother:'Младший брат Искорки',grandpa:'Дедушка — папин папа',grandma:'Бабушка — папина мама'}[key]),{doctor:'Папа помогает заболевшим — он врач',youngerBrother:'Младший брат Искорки',grandpa:'Дедушка — папин папа',grandma:'Бабушка — папина мама'}[key]);
  if(key==='neighbor')return caption(house()+im('/IGRA-SCHOOL-WEB/lesson15/grandpa.png.webp','Сосед')+house(),'Сосед живёт в доме рядом');
  if(['like','but','theyPets','pets'].includes(key))return caption(pets(),{like:'Искорке нравятся собаки',but:'Искорке нравятся собаки, а брату — кошки',theyPets:'Рассказываем о питомцах: они · 它们',pets:'У друзей разные любимые питомцы'}[key]);
 }
 return id?.startsWith('late-')?caption(hero(),theme.name):null;
}
