import {collectibleStories} from './collectible-stories.js';
import {lateIslands} from './late-islands.js';
// Each lesson has its own reason to use its words. Artwork stays local.
export const magicThemes={
 1:{hero:'/IGRA-SCHOOL-WEB/hero/motion-chick-0.webp',name:'Игра-цыпа',object:'/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp',place:'Сад дружбы',need:'Друзья собираются на первый общий пикник.',memory:'Ветер перепутал приглашения. Соедини слово с его значением, чтобы каждый друг получил приглашение.',platform:'Корзинка для пикника застряла наверху. Помоги Цыпе подняться по ступенькам со знакомыми словами.',drops:'Цветы возле ворот поникли. Поймай капельки с услышанным словом и наполни лейку.',flying:'Приглашения разлетелись! Послушай друга и поймай нужное письмо.',maze:'Угощения потерялись в саду. Проведи Цыпу к названным словам, обходя пушистиков.',win:'Приглашения собраны, цветы политы — друзья могут встретиться!'},
 2:{hero:'/IGRA-SCHOOL-WEB/lesson02/mary-0.webp',name:'Мэри',object:'/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp',place:'Сад отражений',need:'Дракончики хотят устроить встречу у восстановленного зеркала.',memory:'Именные билеты отражаются неправильно. Найди пары, чтобы дракончики узнали своих гостей.',platform:'Лента для зеркала улетела на облака. Поднимись за ней вместе с Мэри.',drops:'У яблонь высох ручеёк. Собери услышанные капельки, чтобы напоить сад.',flying:'Ветер уносит именные письма. Поймай то, которое произносит дракончик.',maze:'Женя потерял дорожные указатели. Верни знакомые слова с этого и прошлых островов.',win:'В сад вернулась вода, а все приглашения нашли хозяев!'},
 3:{hero:'/IGRA-SCHOOL-WEB/lesson03/pip-0.webp',name:'Почтальон Пип',object:'/IGRA-SCHOOL-WEB/lesson03/gift-0.webp',place:'Чудесная почта',need:'Пип готовит воздушную доставку благодарностей.',memory:'У посылок перепутаны бирки. Соедини китайское слово и перевод, чтобы вернуть адреса.',platform:'Почтовый ключ застрял на верхнем балконе. Помоги Пипу добраться по верным словам.',drops:'Почтовые цветы погасли без воды. Собери услышанные капельки для цветочной почты.',flying:'Письма подхватил ветер! Послушай адресную подсказку и поймай нужное.',maze:'Посылки укатились в садовые коридоры. Доставь слова с этого и прошлых островов.',win:'Адреса восстановлены, цветы светятся, почта снова доставляет чудеса!'},
 4:{hero:'/IGRA-SCHOOL-WEB/lesson04/squirrel.webp',name:'Белочка',object:'/IGRA-SCHOOL-WEB/lesson04/sound-nut.webp',place:'Школьный сад',need:'Белочки помогают подготовить праздник звериной школы.',memory:'Школьные значки перепутались. Найди пары слов и значений для гостей.',platform:'Флажок праздника застрял на верхней ветке. Помоги белочке подняться по верным ступенькам.',drops:'Школьному пруду не хватает воды. Поймай нужные капельки, чтобы рыбки смогли плавать.',flying:'Белочки рассыпали запасы! Слушай и собирай орешки с нужной записью.',maze:'Дорожки к школе потеряли указатели. Найди знакомые слова раньше пушистиков.',win:'Пруд наполнен, флаг поднят — звериная школа готова к празднику!'},
 5:{hero:'/IGRA-SCHOOL-WEB/lesson05/fox.webp',name:'Лисёнок',object:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',place:'Деревня находок',need:'Гномики открывают бюро забытых вещей.',memory:'Бирки от вещей перемешались. Найди слово и его перевод, чтобы вернуть порядок.',platform:'Связка ключей оказалась на крыше. Помоги лисёнку подняться по верным словам.',drops:'Сад гномиков сохнет. Собери капельки, пока друзья разбирают находки.',flying:'Ветер поднял вещи в воздух! Послушай подсказку и верни вещь с нужной биркой.',maze:'Вещи спрятаны в зелёных коридорах. Найди слова этого и прошлых уроков.',win:'Ключи у гномиков, вещи подписаны, сад снова зеленеет!'},
 6:{hero:'/IGRA-SCHOOL-WEB/lesson06/coach.webp',name:'Тренер Рыжик',object:'/IGRA-SCHOOL-WEB/lesson06/ball.webp',place:'Стадион друзей',need:'Команде нужно подготовить стадион к дружескому матчу.',memory:'На шкафчиках пропали подписи. Соедини слова и значения, чтобы команда нашла инвентарь.',platform:'Флаг команды завис над трибунами. Поднимись к нему по верным словам.',drops:'Траве на поле нужна вода. Собери услышанные капельки для полива.',flying:'Мячи рассыпались по стадиону. Послушай и поймай мяч с нужной записью.',maze:'Команда потеряла маршрут до поля. Верни указатели со знакомыми словами.',win:'Поле полито, мячи собраны, флаг команды поднят!'},
 7:{hero:'/IGRA-SCHOOL-WEB/lesson07/otter-adventure.png.webp',name:'Выдрёнок',object:'/IGRA-SCHOOL-WEB/lesson07/book.webp',place:'Сад фонарей',need:'Друзья готовят вечер чтения под фонарями.',memory:'С книжных полок слетели подписи. Найди пары слов и значений.',platform:'Последний фонарик слишком высоко. Помоги выдрёнку подняться по верным словам.',drops:'Корням светящегося дерева нужна вода. Поймай капельки с услышанной записью.',flying:'Страницы книг подхватил ветер! Послушай и поймай нужную книгу.',maze:'Друзья заблудились между фонарями. Найди указатели со словами прошлых встреч.',win:'Книги спасены, дерево напоено — вечер чтения начинается!'},
 8:{hero:'/IGRA-SCHOOL-WEB/lesson08/squirrel.webp',name:'Лучик',object:'/IGRA-SCHOOL-WEB/lesson04/sound-nut.webp',place:'Лесной кинотеатр',need:'Бельчата готовят открытие кинотеатра.',memory:'Билеты разорвались на пары. Соедини слово и перевод, чтобы рассадить гостей.',platform:'Катушка с фильмом застряла наверху. Поднимись вместе с Лучиком.',drops:'Цветам у входа нужна вода. Поймай нужные капельки до прихода гостей.',flying:'Летающие орешки мешают показу! Слушай и собирай нужные в корзину.',maze:'Гости ищут дорогу к экрану. Верни таблички со знакомыми словами.',win:'Билеты готовы, катушка найдена — можно начинать показ!'},
 9:{hero:'/IGRA-SCHOOL-WEB/lesson09/birthday-bunny.webp',name:'Пуфик',object:'/IGRA-SCHOOL-WEB/lesson03/gift-2.webp',place:'Сад сюрпризов',need:'Друзья устраивают праздник для Пуфика.',memory:'Подарочные бирки смешались. Найди пары слов и переводов.',platform:'Праздничная звезда застряла над садом. Поднимись к ней по верным словам.',drops:'Букету для Пуфика нужна вода. Поймай капельки с услышанной записью.',flying:'Подарки улетают! Послушай и поймай подарок с нужным словом.',maze:'Сюрпризы спрятаны в саду. Отыщи знакомые слова, пока пушистики не догнали.',win:'Подарки собраны, букет свежий — сюрприз для Пуфика готов!'},
 10:{hero:'/IGRA-SCHOOL-WEB/lesson10/mika.webp',name:'Мика',object:'/IGRA-SCHOOL-WEB/lesson10/chocolate.webp',place:'Карнавал дружбы',need:'Мика собирает всё необходимое для живой открытки.',memory:'Кадры открытки перепутались. Соедини слово и значение, чтобы вернуть подписи.',platform:'Звезда декорации застряла над сценой. Помоги Мике добраться до неё.',drops:'Цветочная декорация поникла. Поймай нужные капельки и оживи её.',flying:'Угощения разлетаются по сцене! Послушай и собери нужные.',maze:'Реквизит потерялся за кулисами. Найди знакомые слова всех пройденных островов.',win:'Кадры подписаны, декорации ожили — друзья готовы к карнавалу!'}
};
// Each island uses its own scenery; the camera moves between places in that world.
export function magicBackground(n,kind){
 if(n===7)return kind==='platform'||kind==='maze'?'/IGRA-SCHOOL-WEB/lesson07/express-clouds.png.webp':kind==='memory'?'/IGRA-SCHOOL-WEB/lesson07/express-baggage.png.webp':kind==='drops'?'/IGRA-SCHOOL-WEB/lesson07/L7B.webp':'/IGRA-SCHOOL-WEB/lesson07/express-station.png.webp';
 if(n===1&&kind==='platform')return '/IGRA-SCHOOL-WEB/lesson01/jump-sky.png.webp';
 if(lateIslands[n])return `/lesson${n}/L${n}${['memory','flying','complete'].includes(kind)?'A':'B'}.png.webp`;
 const scenes={1:{memory:'/IGRA-SCHOOL-WEB/art/G01.png.webp',platform:'/IGRA-SCHOOL-WEB/art/G04.png.webp',drops:'/IGRA-SCHOOL-WEB/art/G02.png.webp',flying:'/IGRA-SCHOOL-WEB/art/G01.png.webp',maze:'/IGRA-SCHOOL-WEB/art/G13.png.webp',complete:'/IGRA-SCHOOL-WEB/art/G01.png.webp'},2:{memory:'/IGRA-SCHOOL-WEB/lesson02/L2B.webp',platform:'/IGRA-SCHOOL-WEB/lesson02/L2J.webp',drops:'/IGRA-SCHOOL-WEB/lesson02/L2A.webp',flying:'/IGRA-SCHOOL-WEB/lesson02/garden-orchard.webp',maze:'/IGRA-SCHOOL-WEB/lesson02/L2C.webp'},3:{memory:'/IGRA-SCHOOL-WEB/lesson03/L3A.webp',platform:'/IGRA-SCHOOL-WEB/lesson03/L3D.webp',drops:'/IGRA-SCHOOL-WEB/lesson03/L3B.webp',flying:'/IGRA-SCHOOL-WEB/lesson03/L3C.webp',maze:'/IGRA-SCHOOL-WEB/lesson03/L3B.webp'},4:{memory:'/IGRA-SCHOOL-WEB/lesson04/story-mixed-classroom.webp',platform:'/IGRA-SCHOOL-WEB/lesson04/L4A.webp',drops:'/IGRA-SCHOOL-WEB/lesson04/fishing-pond.webp',flying:'/IGRA-SCHOOL-WEB/lesson04/L4B.webp',maze:'/IGRA-SCHOOL-WEB/lesson04/story-school-restored.webp'}};
 return scenes[n]?.[kind]||`/lesson${String(n).padStart(2,'0')}/L${n}${({memory:'A',platform:'B',drops:'C',flying:'A',maze:'B',complete:'C'})[kind]||'C'}.webp`;
}
export const dropGoals={
 1:{mode:'flowers',label:'Вода для цветов',success:'Цветы подняли лепестки!',image:'/IGRA-SCHOOL-WEB/art/flower.png.webp'},
 2:{mode:'mirror',label:'Чистое зеркало',success:'Пыльца смыта — отражение снова видно!'},
 3:{mode:'ink',label:'Волшебные чернила',success:'Чернила готовы для почтовых адресов!'},
 4:{mode:'pond',label:'Вода для пруда',success:'Пруд наполнен — рыбки могут плавать!',image:'/IGRA-SCHOOL-WEB/lesson04/stroke-fish.webp'},
 5:{mode:'wash',label:'Чистая находка',success:'Грязь смыта — сумка готова вернуться хозяину!',image:'/IGRA-SCHOOL-WEB/lesson05/bag.webp'},
 6:{mode:'field',label:'Полив стадиона',success:'Трава на поле снова зелёная!'},
 7:{mode:'canal',label:'Вода в канале',success:'Канал наполнен — бумажные кораблики могут плыть!'},
 8:{mode:'wheel',label:'Водяное колесо',success:'Колесо завертелось — кинотеатр получил энергию!'},
 9:{mode:'drink',label:'Напиток для гостей',success:'Праздничный напиток готов!'},
 10:{mode:'cool',label:'Прохладный фонтан',success:'Фонтан заработал — Луми больше не жарко!',image:'/IGRA-SCHOOL-WEB/lesson10/lumi-hot.webp'}
};
export const platformGoals={
 1:{image:'/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp',name:'Яблоко для пикника',text:'Последнее яблоко для пикника осталось высоко на дереве. Помоги Цыпе подняться по верным словам.'},
 2:{image:'/IGRA-SCHOOL-WEB/lesson02/garden-butterfly.webp',name:'Бабочка-проводник',text:'Бабочка-проводник не может спуститься с облака. Поднимись вместе с Мэри и помоги ей найти дорогу вниз.'},
 3:{image:'/IGRA-SCHOOL-WEB/lesson03/gift-0.webp',name:'Последняя посылка',text:'Последняя посылка застряла на верхнем балконе. Помоги Пипу добраться до неё по верным словам.'},
 4:{image:'/IGRA-SCHOOL-WEB/lesson04/sound-nut.webp',name:'Орешек для праздника',text:'Орешек для школьного праздника застрял на верхней ветке. Помоги белочке добраться до него.'},
 5:{image:'/IGRA-SCHOOL-WEB/lesson05/pencil.webp',name:'Карандаш гномика',text:'Карандаш гномика укатился на крышу. Помоги лисёнку подняться и вернуть находку.'},
 6:{image:'/IGRA-SCHOOL-WEB/lesson06/ball.webp',name:'Мяч команды',text:'Мяч команды оказался над трибунами. Помоги тренеру подняться по верным словам и вернуть мяч.'},
 7:{image:'/IGRA-SCHOOL-WEB/adventure-lantern.webp',name:'Фонарик встречи',text:'Последний фонарик слишком высоко. Помоги выдрёнку подняться и зажечь его для друзей.'},
 8:{image:'/IGRA-SCHOOL-WEB/lesson07/book.webp',name:'Книга историй',text:'Книга историй застряла над кинотеатром. Поднимись вместе с Лучиком, чтобы вернуть историю на экран.'},
 9:{image:'/IGRA-SCHOOL-WEB/lesson03/gift-2.webp',name:'Подарок Пуфика',text:'Подарок Пуфика унесло на верхний уступ. Помоги ему подняться и спасти сюрприз.'},
 10:{image:'/IGRA-SCHOOL-WEB/lesson01/jade-storybook.webp',name:'Страница живой открытки',text:'Страница живой открытки улетела над сценой. Поднимись вместе с Микой и верни её друзьям.'}
};
for(const [n,goal]of Object.entries(platformGoals))magicThemes[n].platform=goal.text;
Object.assign(magicThemes[2],{drops:'Зеркало покрылось пыльцой. Поймай капельки с услышанным словом и смой пыльцу, чтобы снова увидеть отражение.',win:'Зеркало чистое, именные письма собраны — дракончики встречают гостей!'});
Object.assign(magicThemes[3],{drops:'У Пипа закончились волшебные чернила. Собери капельки с услышанными словами, чтобы снова подписывать посылки.',win:'Адреса восстановлены, чернила готовы — почта снова доставляет чудеса!'});
Object.assign(magicThemes[4],{win:'Пруд наполнен, орешки собраны — звериная школа готова к празднику!'});
Object.assign(magicThemes[5],{drops:'Найденная сумка вся в грязи. Поймай капельки с нужной записью и помоги гномикам отмыть её.',win:'Карандаш найден, сумка чистая — вещи возвращаются к хозяевам!'});
Object.assign(magicThemes[6],{win:'Поле полито, мячи возвращены — команда готова к матчу!'});
Object.assign(magicThemes[7],{drops:'Бумажные кораблики друзей застряли в сухом канале. Поймай услышанные капельки и наполни канал.',win:'Книги спасены, кораблики плывут — вечер дружбы начинается!'});
Object.assign(magicThemes[8],{drops:'Водяное колесо кинотеатра остановилось. Поймай капельки с услышанными словами, чтобы колесо снова завертелось.',win:'Билеты готовы, книга найдена, водяное колесо работает — можно начинать показ!'});
Object.assign(magicThemes[9],{drops:'Для гостей не хватает волшебного напитка. Собери капельки с услышанными словами и наполни кувшин.',win:'Подарки собраны, напиток готов — сюрприз для Пуфика удался!'});
Object.assign(magicThemes[10],{drops:'Луми жарко под огнями сцены. Поймай нужные капельки, чтобы включить прохладный фонтан.',win:'Кадры подписаны, Луми больше не жарко — друзья готовы к карнавалу!'});

// The visible collectible and the problem must name the same thing.
const pictureStories={
 1:{memory:'Цыпа готовит яблоки для пикника. Переверни карточки с яблоками и найди пары: слово и его перевод.',flying:'Яблоки для пикника закружились в воздухе! Послушай слово и поймай яблоко с нужной записью.',drops:'Цветок поник. Поймай капельки с услышанным словом и помоги ему снова расцвести.',win:'Яблоки собраны, цветок полит — Цыпа готов к пикнику с друзьями!'},
 2:{memory:'Дракончики собирают яблоки для встречи. Открой карточки с яблоками и найди пары слов и переводов.',flying:'Яблоки закружились над садом. Помоги Мэри собрать яблоко с услышанным словом.'},
 3:{memory:'Пип сортирует посылки. Переверни карточки с посылками и найди пары: слово и его перевод.',flying:'Посылки подхватил ветер! Послушай подсказку и поймай посылку с нужной записью.'},
 4:{memory:'Белочки раскладывают орешки по парам. Открой карточки с орешками и соедини слово с его переводом.'},
 5:{memory:'Гномики собирают карандаши. Переверни карточки с карандашами и найди пары слов и переводов.',flying:'Карандаши разлетелись! Послушай и поймай карандаш с нужным словом.'},
 6:{memory:'Тренер готовит мячи к матчу. Открой карточки с мячами и найди пары слов и переводов.'},
 7:{memory:'Книги перепутались. Переверни книжные карточки и найди пары слов и переводов.',flying:'Книги поднялись в воздух! Послушай и поймай книгу с нужным словом.'},
 8:{memory:'Лучик готовит орешки для гостей кинотеатра. Открой карточки с орешками и найди пары слов и переводов.'},
 9:{memory:'Пуфик разбирает подарки. Открой карточки с подарками и соедини слово с его переводом.'},
 10:{memory:'Мика готовит шоколад для друзей. Открой шоколадные карточки и найди пары слов и переводов.'}
};
for(const [n,story]of Object.entries(pictureStories))Object.assign(magicThemes[n],story);
platformGoals[1].text='Яблоко для пикника унесло на верхний островок. Помоги Цыпе добраться до него по островкам со словами.';
platformGoals[4].text='Орешек для праздника оказался на верхнем островке. Помоги белочке добраться до него.';
platformGoals[10].name='Нефритовая книга';platformGoals[10].text='Нефритовая книга улетела над сценой. Поднимись вместе с Микой по островкам и верни её друзьям.';
for(const [n,goal]of Object.entries(platformGoals))magicThemes[n].platform=goal.text;
dropGoals[1].label='Вода для цветка';dropGoals[1].success='Цветок снова расцвёл!';
for(const [n,t] of Object.entries(lateIslands)){
 magicThemes[n]=t;
 platformGoals[n]={image:t.object,name:t.goal,text:t.platform};
 dropGoals[n]={mode:t.dropMode,label:t.drop,success:t.dropWin,...(n==='15'?{image:'/IGRA-SCHOOL-WEB/art/flower.png.webp'}:{})};
}

// Story-specific props use the exact same tested floating-target mechanic.
for(const [n,story] of Object.entries(collectibleStories)){
 const theme=magicThemes[n];
 theme.drops=story.text;theme.dropObject=story.asset;theme.dropName=story.name;
 theme.dropTitle=story.title;theme.flyingObject=story.flying||theme.object;
 theme.flyingTitle=story.flyingTitle||'Летающие находки';
 if(story.flyingText)theme.flying=story.flyingText;
 theme.win=story.win;
 dropGoals[n]={mode:n==='1'?'flowers':'restore',image:story.goal,label:story.title,success:story.done};
}

magicThemes[2].object='/IGRA-SCHOOL-WEB/adventure-mirror.webp';
magicThemes[2].memory='Зеркальца перепутали подписи гостей. Открой зеркальные карточки и найди пары слов и переводов.';

Object.assign(magicThemes[7],{hero:'/IGRA-SCHOOL-WEB/lesson07/express-oli.png.webp',name:'Оли',place:'Книжный экспресс',object:'/IGRA-SCHOOL-WEB/lesson07/book.webp',need:'Экспресс должен доставить книги на праздник.',memory:'Багажные бирки перепутались. Найди пары слов и переводов.',platform:'Книгу унесло на облако. Поднимись по островкам со словами и верни её читателю.',drops:'Звуковые закладки вылетели из книг. Послушай слог и поймай нужную закладку.',flying:'Ветер уносит билеты! Послушай слово и верни нужный билет пассажиру.',maze:'Найди знакомые слова на указателях и открой дорогу экспрессу.',win:'Книги доставлены, пассажиры на празднике — путешествие удалось!',dropObject:'/IGRA-SCHOOL-WEB/lesson07/express-bookmark.png.webp',dropName:'Закладка',dropTitle:'Закладки для книг',flyingObject:'/IGRA-SCHOOL-WEB/lesson07/express-ticket.png.webp',flyingTitle:'Билеты книжного экспресса'});
platformGoals[7]={image:'/IGRA-SCHOOL-WEB/lesson07/book.webp',name:'Книга Оли',text:magicThemes[7].platform};
dropGoals[7]={mode:'restore',image:'/IGRA-SCHOOL-WEB/lesson07/book.webp',label:'Закладки в книгах',success:'Закладки вернулись в книги!'};

Object.assign(magicThemes[7],{hero:"/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp",name:"Люси",speaker:"Люси",place:"Языковой клуб",need:"Друзья выбирают языки для занятий.",memory:"Найди пары слов и переводов для карточек клуба.",flying:"Послушай слог и поймай нужную закладку.",flyingTitle:"Закладки языкового клуба",flyingObject:"/IGRA-SCHOOL-WEB/lesson07/express-bookmark.png.webp",maze:"Помоги Люси найти знакомые слова в лабиринте клуба.",win:"Друзья нашли общие интересы. Языковой клуб открыт!"});
platformGoals[7].name="Книга клуба";

platformGoals[6]={image:"/IGRA-SCHOOL-WEB/lesson01/friendship-cup.webp",name:"Кубок турнира",text:"Помоги тренеру подняться к кубку по платформам со спортивными словами."};

// Lesson eight now takes place in a stationery and electronics shop.
Object.assign(magicThemes[8],{place:'Открываем магазин',need:'Лучик готовит магазин к приходу покупателей.',memory:'Открой карточки и найди пары: название товара и его перевод.',platform:'Помоги Лучику добраться до книги на верхней полке.',drops:'Фонтан у магазина остановился. Собери капельки с нужными словами.',flying:'Ценники подхватил ветер. Послушай слово и поймай нужную карточку.',maze:'Пройди с Лучиком по лабиринту к названию нужного товара.',win:'Покупки собраны — магазин открыт!'});
Object.assign(platformGoals[8],{name:'Книга с верхней полки',text:'Покупателю нужна книга с верхней полки. Помоги Лучику подняться к ней.'});
Object.assign(dropGoals[8],{label:'Фонтан магазина',success:'Фонтан заработал — встречаем покупателей!'});
