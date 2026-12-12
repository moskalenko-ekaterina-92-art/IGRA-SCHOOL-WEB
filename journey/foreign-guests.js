export const foreignGuests=[
 {country:'china',origin:'fromChina',name:'Чжан Мин',hanzi:'张明',pinyin:'Zhāng Míng',countryRu:'Китай',image:'/IGRA-SCHOOL-WEB/lesson12/guest-china-v2.png.webp',flag:'CN'},
 {country:'russia',origin:'fromRussia',name:'Миша',hanzi:'米沙',pinyin:'Mǐshā',countryRu:'Россия',image:'/IGRA-SCHOOL-WEB/lesson12/guest-russia-v2.png.webp',flag:'RU'},
 {country:'france',origin:'fromFrance',name:'Эмма',hanzi:'艾玛',pinyin:'Àimǎ',countryRu:'Франция',image:'/IGRA-SCHOOL-WEB/lesson12/guest-france-v2.png.webp',flag:'FR'},
 {country:'britain',origin:'fromBritain',name:'Том',hanzi:'汤姆',pinyin:'Tāngmǔ',countryRu:'Великобритания',image:'/IGRA-SCHOOL-WEB/lesson12/guest-britain-v2.png.webp',flag:'GB'}
];
// Frame the actual character, leaving the transparent export margins outside the view.
export function guestPortrait(src,name='Гость'){
 const fifi=src.includes('/hero.png.webp'),view=fifi?'0 30 1122 1372':'350 250 575 775',size=fifi?[1122,1402]:[1254,1254];
 return `<svg class="guest-portrait" viewBox="${view}" role="img" aria-label="${name}"><image href="${src}" width="${size[0]}" height="${size[1]}"/></svg>`;
}
export function guestFlag(country){const code=foreignGuests.find(g=>g.country===country)?.flag,star=(x,y,size,angle=0)=>`<path transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" d="M0-1 .224-.309 .951-.309 .363.118 .588.809 0 .382-.588.809-.363.118-.951-.309-.224-.309Z" fill="#ffde00"/>`;let body='';
 if(code==='CN')body='<path fill="#de2910" d="M0 0h150v100H0z"/>'+star(25,25,15)+star(50,10,5,23)+star(60,20,5,45)+star(60,35,5,68)+star(50,45,5,23);
 if(code==='RU')body='<path fill="#fff" d="M0 0h150v100H0z"/><path fill="#0039a6" d="M0 33.33h150v33.34H0z"/><path fill="#d52b1e" d="M0 66.67h150V100H0z"/>';
 if(code==='FR')body='<path fill="#fff" d="M0 0h150v100H0z"/><path fill="#002395" d="M0 0h50v100H0z"/><path fill="#ed2939" d="M100 0h50v100h-50z"/>';
 if(code==='GB')body='<path fill="#012169" d="M0 0h150v100H0z"/><path d="M0 0l150 100M150 0 0 100" stroke="#fff" stroke-width="20"/><path d="M0 0l150 100M150 0 0 100" stroke="#c8102e" stroke-width="7"/><path d="M75 0v100M0 50h150" stroke="#fff" stroke-width="34"/><path d="M75 0v100M0 50h150" stroke="#c8102e" stroke-width="20"/>';
 return `<svg class="guest-flag" viewBox="0 0 150 100" role="img" aria-label="Флаг: ${foreignGuests.find(g=>g.country===country)?.countryRu||''}">${body}</svg>`;
}
