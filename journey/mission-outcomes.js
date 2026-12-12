import {magicThemes,platformGoals,dropGoals} from './magic-themes.js';

// Stored with successful feedback, so reloading cannot skip the final scene.
export function missionOutcome(n,t,next){
 // These games render and persist their own themed victory scene.
 if(t?.expressGame?.theme)return null;
 if(!t||t.outcome===false||/-write$|-trace$|-learn$|-story$|-complete$|-speak$/.test(t.type))return null;
 const theme=magicThemes[n],m=t.magic;
 if(t.outcome)return {lesson:n,hero:theme.hero,name:theme.name,prop:m?.kind==='flying'?theme.flyingObject:theme.object,...t.outcome};
 let kind=m?.kind||t.game?.kind||t.game||t.type.replace(/^(?:c|l\d|lake|final|workshop)-/,''),last=true;
 if(m){last=m.kind==='memory'||m.round+1>=m.total;if(!last)return null;}
 else if(t.rally){if(t.rally.round+1<t.rally.total)return null;kind='rally';}
 else if(t.type==='l2-jump'){if(t.jumpNumber<6)return null;kind='platform';}
 else if(typeof t.game==='string'&&t.game===next?.game)return null;
 else if(['choice','race','maze','whack','catch','launch'].includes(kind)&&t.type===next?.type&&t.event===next.event&&t.visual===next.visual&&!t.game)return null;
 const common={lesson:n,hero:theme.hero,name:theme.name,prop:theme.object,kind:'receive',title:'Помощь пришла вовремя!',text:theme.win};
 const reward=(kind,title,text,extra={})=>({...common,kind,title,text,...extra});
 if(kind==='maze'&&n>=11){
  const endings={11:['sibling-reunion','Тиша нашёл сестрёнку!','Тиша дошёл до башни и передал сестрёнке её фонарик.'],12:['harbor-arrival','Гость добрался до причала!','Фифи встречает гостя. Дорожное письмо доставлено.'],13:['pizza-delivery','Пицца доставлена к нужному дому!','Бублик передал заказ. Житель открывает коробку.'],14:['album-restored','Семейная фотография вернулась в альбом!','Кики вставляет снимок на место. Семья снова вместе на странице.'],15:['neighbors-meet','Соседи встретились!','Искорка привела гостей на площадь. Теперь каждый может вручить свой подарок.']}[n];
  return reward(...endings);
 }
 if(kind==='branch')return reward('bridge','Мостик готов — Пип перешёл лужу!','Ты подобрал веточки. Теперь почтальон может доставить письма.',{prop:'/IGRA-SCHOOL-WEB/lesson03/stroke-branch.webp'});
 if(kind==='worm')return reward('feed','Птенец получил червячков!','Теперь у почтового птенца есть силы разносить письма.',{hero:'/IGRA-SCHOOL-WEB/hero/motion-chick-4.webp',prop:'/IGRA-SCHOOL-WEB/lesson03/sound-worm.webp'});
 if(kind==='nuts')return reward('receive','Орешки у белочек!','Запасы собраны. Белочки угощают друзей.',{prop:'/IGRA-SCHOOL-WEB/lesson04/sound-nut.webp'});
 if(kind==='fish')return reward('fish','Рыбки вернулись в пруд!','Ты нашёл верные черты — теперь рыбки свободно плавают.',{prop:'/IGRA-SCHOOL-WEB/lesson04/stroke-fish.webp'});
 if(kind==='panda')return reward('bridge','Панда добрался до лисёнка!','Все камушки позади. Друзья снова вместе!',{hero:'/IGRA-SCHOOL-WEB/hero/motion-panda-4.webp',friend:'/IGRA-SCHOOL-WEB/lesson05/fox.webp',prop:'/IGRA-SCHOOL-WEB/lesson02/jump-island-0.webp'});
 if(kind==='fox')return reward('signs','Таблички на своих местах!','Лисички расставили таблички — гости найдут праздник.',{prop:'/IGRA-SCHOOL-WEB/lesson05/fox-sign.webp'});
 if(kind==='rally')return reward('rally','Друзья сыграли целый розыгрыш!','Твои переводы помогли передать воланчик пять раз.',{hero:'/IGRA-SCHOOL-WEB/lesson06/bunny-badminton.webp',friend:'/IGRA-SCHOOL-WEB/lesson06/snow-badminton.webp',prop:'/IGRA-SCHOOL-WEB/lesson06/shuttle-word.png.webp'});
 if(kind==='platform')return reward('platform','Добрались до самого верха!',`${theme.name} забирает находку: ${platformGoals[n].name.toLowerCase()}. Спасибо за помощь!`,{prop:platformGoals[n].image});
 if(kind==='drops')return reward(n===1?'flower':n===4?'fish':n===3?'mail':n===2?'butterflies':'receive',dropGoals[n].success,{1:'Цыпа любуется распустившимся цветком.',2:'Огоньки показывают Мэри путь к зеркалу.',3:'Письма в ящике. Пип отправляется к друзьям.',4:'Белочка отпускает рыбок в школьный пруд.',5:'Лисёнок складывает карандаши в пенал.',6:'Команда забирает воланчики на корт.',7:'Выдрёнок раздаёт веера гостям.',8:'Лучик угощает зрителей перед сеансом.',9:'Пуфик ставит угощение на праздничный стол.',10:'Мика зажигает живую открытку.',11:'Тиша зажигает фонарики для сестрёнки.',12:'Фифи встречает самолётики у причала.',13:'Бублик укладывает готовые пиццы в коробки.',14:'Кики вставляет семейные фотографии в рамки.',15:'Искорка раздаёт сумочки помощникам.'}[n],{prop:theme.dropObject,goal:dropGoals[n].image});
 if(kind==='flying')return reward(n===1||n===3?'mail':'receive','Все находки вернулись!',{1:'Приглашения собраны. Цыпа отправляет их друзьям.',2:'Фонарики зажглись — встреча у зеркала начинается.',3:'Пип складывает посылки для доставки.',4:'Белочки наполнили корзинку орешками.',5:'Лисёнок возвращает рюкзачки хозяевам.',6:'Тренер выкатывает мячи на поле.',7:'Выдрёнок расставляет спасённые книги.',8:'Лучик развешивает афиши. Кинотеатр открыт!',9:'Пуфик радуется собранным подаркам.',10:'Мика угощает друзей шоколадом.',11:'Тиша несёт найденные письма сестрёнке.',12:'Фифи раскладывает карты маршрутов.',13:'Бублик отвозит коробки пиццы друзьям.',14:'Кики возвращает листочки в семейный альбом.',15:'Искорка вручает подарки соседям.'}[n],{prop:theme.flyingObject});
 if(kind==='memory')return reward('pairs','Все пары на своих местах!',{1:'Цыпа раскладывает яблоки для пикника.',2:'Мэри готовит угощение для встречи.',3:'Пип вернул посылкам адресные бирки.',4:'Белочки раскладывают запасы для праздника.',5:'Лисёнок вернул подписи находкам.',6:'Тренер готовит инвентарь для команды.',7:'Книги заняли свои полки.',8:'Лучик рассадил гостей кинотеатра.',9:'Подарки получили правильные бирки.',10:'Мика восстановил кадры открытки.',11:'Тиша вернул парные подписи фонарикам.',12:'Самолётики получили дорожные подписи.',13:'Коробки пиццы получили адреса.',14:'Кики восстановила подписи фотографий.',15:'Значки помощников снова на своих местах.'}[n]);
 if(kind==='maze'||kind==='race')return reward('arrival','Дорога найдена!',`${theme.name} вышел к друзьям с нужными находками. Слова прежних уроков помогли в пути!`);
 if(kind==='butterfly')return reward('butterflies','Бабочки привели друзей к зеркалу!','Мэри добралась до светлой поляны.',{prop:'/IGRA-SCHOOL-WEB/lesson02/garden-butterfly.webp',goal:'/IGRA-SCHOOL-WEB/adventure-mirror.webp'});
 if(kind==='apple')return reward('receive','Угощение собрано!','Мэри принесла яблоки друзьям.',{prop:'/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp'});
 if(kind==='mirror'||kind==='correction'||kind==='passport')return reward('signs','Друзья узнали свои отражения!','Подписи исправлены — каждый нашёл своё место.',{prop:'/IGRA-SCHOOL-WEB/adventure-mirror.webp'});
 if(kind==='deliver'||kind==='delivery'||kind==='launch')return reward('mail','Доставка удалась!','Посылка добралась до адресата. Друг рад твоей помощи!',{prop:'/IGRA-SCHOOL-WEB/lesson03/gift-0.webp',goal:'/IGRA-SCHOOL-WEB/lesson03/launch-mailbox.webp'});
 if(n===5&&(kind==='return'||kind==='find-object'||kind==='catch'))return reward('receive','Находка вернулась к хозяину!','Лисёнок передал вещь другу — теперь она на своём месте.',{prop:t.object?`/IGRA-SCHOOL-WEB/lesson05/${t.object}.webp`:theme.object});
 if(kind==='whack')return reward('flower','Школьный сад ожил!','Вода вернулась в пруд, цветы подняли лепестки.',{prop:'/IGRA-SCHOOL-WEB/art/flower.png.webp'});
 if(kind==='shoot')return reward('rally','Мяч в корзине!','Команда радуется твоему точному броску.',{prop:'/IGRA-SCHOOL-WEB/lesson06/basketball.webp',friend:'/IGRA-SCHOOL-WEB/lesson06/snow-basketball.webp'});
 // Ordinary construction/dialogue games still get a visible, local consequence.
 if(['catch','build','dialogue','choice','error','grammar','count','sort','pack','claw','train','repair','transform','recall','stage','scene','search','lantern','match','recognise','deliver','repair-word'].includes(kind)){
  const story={1:['signs','Цыпа понял друзей!','Друзья снова могут встретиться.', '/IGRA-SCHOOL-WEB/hero/motion-chick-4.webp'],2:['signs','Проход к друзьям открыт!','Верные слова вернули отражения.', '/IGRA-SCHOOL-WEB/adventure-mirror.webp'],3:['mail','Почта снова работает!','Пип отправляет подписанную посылку другу.', '/IGRA-SCHOOL-WEB/lesson03/gift-0.webp'],4:['arrival','Друзья пришли в школу!','Каждый нашёл своё место на празднике.', '/IGRA-SCHOOL-WEB/lesson04/sound-nut.webp'],5:['receive','Вещь нашла хозяина!','Лисёнок передаёт находку другу.', '/IGRA-SCHOOL-WEB/lesson05/bag.webp'],6:['rally','Команда готова играть!','Рыжик передаёт инвентарь спортсменам.', '/IGRA-SCHOOL-WEB/lesson06/ball.webp'],7:['receive','Встреча под фонарями началась!','Выдрёнок передаёт книгу гостю.', '/IGRA-SCHOOL-WEB/lesson07/book.webp'],8:['arrival','В кинотеатре всё готово!','Лучик встречает зрителей у экрана.', '/IGRA-SCHOOL-WEB/adventure-scroll.webp'],9:['receive','Пуфик получил сюрприз!','Друзья вручают подарок и поздравляют его.', '/IGRA-SCHOOL-WEB/lesson03/gift-2.webp'],10:['receive','Новый кадр ожил!','Мика и Луми показывают собранную сцену.', '/IGRA-SCHOOL-WEB/lesson10/chocolate.webp'] }[n];
  return story?reward(story[0],story[1],story[2],{prop:story[3]}):reward('receive','Друг получил твою помощь!',{11:'Тиша зажигает фонарик с верной подписью возраста.',12:'Фифи вручает гостю его дорожное письмо.',13:'Бублик передаёт заказ по правильному адресу.',14:'Кики возвращает подписанную фотографию в альбом.',15:'Искорка вручает значок нужному помощнику.'}[n]);
 }
 return null;
}

export function missionSession(s){
 if(s.orderedLessons?.[s.activeLesson||1]&&!s.practice?.active)return {session:s.orderedLessons[s.activeLesson||1],ack:'c-ack'};
 if(s.practice?.active)return {session:s.practice.session,ack:'c-ack'};
 const n=s.activeLesson||1,key={2:'lessonTwo',3:'lessonThree',4:'lessonFour',5:'lessonFive',6:'lessonSix',7:'lessonSeven',8:'lessonEight',9:'lessonNine',10:'lessonTen',11:'lessonEleven',12:'lessonTwelve',13:'lessonThirteen',14:'lessonFourteen',15:'lessonFifteen'}[n];
 if(key)return {session:s[key],ack:n<6?`l${n}-ack`:'c-ack'};
 for(const [name,ack]of [['finale','final-ack'],['workshop','workshop-ack'],['lake','lake-ack']])if(s[name]?.active)return {session:s[name],ack};
 return {session:s.legacy||s,ack:'ack-feedback',field:'lastFeedback'};
}
