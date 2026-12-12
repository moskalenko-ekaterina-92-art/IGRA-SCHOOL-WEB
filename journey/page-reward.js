// A lesson awards one leaf of the book. The closed book is only the collection menu.
const pages = {
 1:['Приветствия друзей','你好！','Nǐ hǎo!','Привет!'],
 2:['Остров отражений','我叫玛丽。','Wǒ jiào Mǎlì.','Меня зовут Мэри.'],
 3:['Почта добрых слов','谢谢你！','Xièxie nǐ!','Спасибо тебе!'],
 4:['Звериная школа','老师','lǎoshī','учитель'],
 5:['Школа гномиков','我的朋友','wǒ de péngyou','мой друг'],
 6:['Солнечная команда','打羽毛球','dǎ yǔmáoqiú','играть в бадминтон'],
 7:['Книжный экспресс','汉语','Hànyǔ','китайский язык'],
 8:['Лесной кинотеатр','照片','zhàopiàn','фотография'],
 9:['Праздник друзей','生日快乐！','Shēngrì kuàilè!','С днём рождения!'],
 10:['Карнавал дружбы','我喜欢','wǒ xǐhuan','мне нравится'],
 11:['Фонарики возраста','你几岁？','Nǐ jǐ suì?','Сколько тебе лет?'],
 12:['Воздушная гавань','你是哪国人？','Nǐ shì nǎ guó rén?','Из какой ты страны?'],
 13:['Доставка друзьям','你住在哪儿？','Nǐ zhù zài nǎr?','Где ты живёшь?'],
 14:['Семейный альбом','我的家','wǒ de jiā','моя семья'],
 15:['Город помощников','医生','yīshēng','врач']
};
export function pageReward(n, note=''){
 const [title,hanzi,pinyin,ru]=pages[n];
 return `<section class="page-award" aria-label="Ожившая страница ${n} Нефритовой книги"><img src="/IGRA-SCHOOL-WEB/lesson01/reward-page.png.webp" alt="Отдельная страница Нефритовой книги с цветами и золотыми узорами"><div class="page-award-content"><small>НЕФРИТОВАЯ КНИГА · СТРАНИЦА ${n}</small><h2>${title}</h2><span class="page-award-han" lang="zh">${hanzi}</span><span class="page-award-pin">${pinyin}</span><span class="page-award-ru">${ru}</span><strong>Страница ожила — она твоя!</strong><small>${note}</small></div></section>`;
}
