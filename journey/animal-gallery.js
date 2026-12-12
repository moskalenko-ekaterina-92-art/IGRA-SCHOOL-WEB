export const zodiacAnimals=[
 ['rat','鼠','shǔ','крыса'],['ox','牛','niú','бык'],['tiger','虎','hǔ','тигр'],['rabbit','兔','tù','кролик'],
 ['dragon','龙','lóng','дракон'],['snake','蛇','shé','змея'],['horse','马','mǎ','лошадь'],['goat','羊','yáng','коза / овца'],
 ['monkey','猴','hóu','обезьяна'],['rooster','鸡','jī','петух / курица'],['dog','狗','gǒu','собака'],['pig','猪','zhū','свинья']
];
let animalClipSequence=0;
export function animalArt(id){const i=zodiacAnimals.findIndex(a=>'zod-'+a[0]===id);if(i<0)return null;const clip='animal-crop-'+(++animalClipSequence);return `<svg class="zodiac-animal" role="img" aria-label="${zodiacAnimals[i][3]}" viewBox="0 0 362 362" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><rect width="362" height="362"/></clipPath></defs><g clip-path="url(#${clip})"><image href="/IGRA-SCHOOL-WEB/lesson09/animals-atlas.png.webp" x="${-362*(i%4)}" y="${-362*Math.floor(i/4)}" width="1448" height="1086"/></g></svg>`;}
export function animalGallery(group,label){return `<section class="animal-gallery">${zodiacAnimals.slice(group*3,group*3+3).map(a=>`<article>${animalArt('zod-'+a[0])}${label('zod-'+a[0],true)}<button class="listen-word" data-do="c-speak" data-id="zod-${a[0]}">▶ Слушать</button></article>`).join('')}</section>`;}
