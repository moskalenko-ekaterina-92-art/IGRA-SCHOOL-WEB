const editions={chinese:['Китайский','汉语','Hànyǔ'],zhongwen:['Китайский','中文','Zhōngwén'],french:['Французский','法语','Fǎyǔ'],english:['Английский','英语','Yīngyǔ'],spanish:['Испанский','西班牙语','Xībānyáyǔ'],japanese:['Японский','日语','Rìyǔ'],russian:['Русский','俄语','Éyǔ']};
export function languageBook(id,esc){
 const e=editions[id];if(!e)return null;
 return `<figure class="meaning-scene language-edition illustrated-language-book" aria-label="Книга: ${esc(e[0])} язык"><img class="language-book-art" src="/IGRA-SCHOOL-WEB/lesson07/club-book-${id==='zhongwen'?'chinese':id}-v3.png.webp" alt="" draggable="false"><figcaption><strong lang="zh">${esc(e[1])}</strong><span>${esc(e[2])}</span><small>${esc(e[0])}</small></figcaption></figure>`;
}
