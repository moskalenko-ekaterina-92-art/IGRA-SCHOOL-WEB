// The Chinese names belong to the reference lesson. Games exercise shape and movement.
const stories={
 bridge:{name:'Мост из черт',problem:'У мостика пропали детали. Помоги найти подходящие формы, чтобы друзья перешли ручей.',outcome:'Мостик готов! Друзья могут перейти ручей.',reward:'Деталь на месте — мостик растёт!',mission:'bridge'},
 garden:{name:'Цветочные узоры',problem:'В саду ещё не раскрылись цветы. Выполняй задания с чертами — и клумба зацветёт.',outcome:'Цветы раскрылись! Друзья любуются узорным садом.',reward:'Ещё один цветок раскрылся!',mission:'stroke-garden'},
 post:{name:'Почта деталей',problem:'Посылки с деталями перепутались. Разберём их по форме и отправим друзьям.',outcome:'Все детали доставлены! Друзья могут закончить свои постройки.',reward:'Ещё одна посылка готова к доставке!',mission:'post'},
 lantern:{name:'Секреты фонариков',problem:'Фонарики погасли. Помоги узнать формы и движения кисти, чтобы вернуть им свет.',outcome:'Все фонарики светятся! Праздничная дорожка открыта.',reward:'Зажёгся ещё один фонарик!',mission:'stroke-lantern'},
 workshop:{name:'Мастерская ключей',problem:'Друзья принесли замки с необычными ключами. Найдём нужные формы и откроем мастерскую.',outcome:'Замки открыты! Мастерская снова встречает друзей.',reward:'Ещё один замок открыт!',mission:'stroke-workshop'}
};
const themes=['bridge','garden','post','lantern','workshop','bridge','lantern','workshop','garden','lantern','post','bridge','garden','workshop','lantern'];
export function strokeStory(lesson){const theme=themes[lesson-1]||'bridge';return {theme,...stories[theme]};}
export function strokeEndpoints(stroke){const nums=(stroke.path||stroke.strokePath).match(/-?\d+(?:\.\d+)?/g).map(Number);return {start:nums.slice(0,2),end:nums.slice(-2)};}
