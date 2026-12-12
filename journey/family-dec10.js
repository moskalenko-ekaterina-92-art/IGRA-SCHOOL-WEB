import {lessonMessages} from './lesson-messages-dec10.js';
export const koalaMembers={grandpa:'дедушка',grandma:'бабушка',dad:'папа',mom:'мама',brother:'старший брат',olderSister:'старшая сестра',youngerBrother:'младший брат',youngerSister:'младшая сестра'};
export const koalaArt=id=>id==='kiki'?'/IGRA-SCHOOL-WEB/lesson14/hero.png.webp':'/IGRA-SCHOOL-WEB/lesson14/'+(id==='catPet'?'cat':id)+'-koala-dec10.webp';
const im=(id,alt=koalaMembers[id]||id)=>`<img src="${koalaArt(id)}" alt="${alt}" draggable="false">`;
export function koalaCount(count=4){return `<div class="koala-count" aria-label="${count} членов семьи">${['dad','mom','brother','kiki','youngerSister'].slice(0,count).map(id=>`<span class="koala-count-person ${id}">${im(id,id==='kiki'?'Кики':koalaMembers[id])}</span>`).join('')}</div>`;}
export function koalaMeaning(id,terms,esc){
 const t=terms[id]||{},fig=(body,caption=t.ru)=>`<figure class="meaning-scene koala-meaning" data-family-word="${id}"><div class="meaning-art">${body}</div><figcaption>${esc(caption||'')}</figcaption></figure>`;
 if(id in koalaMembers){
  const sibling=['brother','olderSister','youngerBrother','youngerSister'].includes(id),little=id.startsWith('younger');
  return fig(sibling?`<div class="koala-siblings ${little?'younger':'older'}"><span class="koala-sibling-target"><i aria-hidden="true">↓</i>${im(id)}</span><span class="koala-sibling-kiki">${im('kiki','Кики')}<small>Кики</small></span></div>`:im(id),koalaMembers[id]+' Кики');
 }
 if(['familyCount','family4','fourPeople','familyAsk'].includes(id))return fig(koalaCount(4),id==='familyCount'?'Считаем членов семьи: 四口人 — четыре человека':t.ru);
 if(['family5','fivePeople'].includes(id))return fig(koalaCount(5));
 if(['home','myHome','myFamily','family','problem'].includes(id))return fig(im('family','Все родные Кики — семья коал'),'Семья Кики');
 if(id==='human')return fig(`<div class="koala-person-word"><strong lang="zh">人</strong>${im('kiki','Кики знакомит со словом 人')}</div>`,'人 — человек. 四口人 — четыре человека в семье.');
 if(['dog','catPet','haveDog','haveCat','smallCat','bigDog','catAge','it2'].includes(id))return fig(im(['catPet','haveCat','smallCat','catAge','it2'].includes(id)?'cat':'dog',['catPet','haveCat','smallCat','catAge','it2'].includes(id)?'Кошка Кики':'Собака Кики')+(id==='it2'?'<span class="koala-pet-age">2 года</span>':''));
 if(id==='it')return fig(`<div class="koala-it-scene"><span class="koala-it-label"><b lang="zh">它</b><span>tā</span><i aria-hidden="true">→</i></span>${im('dog','Говорим о собаке: 它')}</div>`,'它 — говорим о животном. Сейчас — об этой собаке.');
 if(['big','small'].includes(id))return fig(`<div class="koala-size-pets koala-size-objects"><span class="large-pet">${id==='big'?'<i aria-hidden="true">↓</i>':''}<img src="/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp" alt="Большое яблоко"></span><span class="small-pet">${id==='small'?'<i aria-hidden="true">↓</i>':''}<img src="/IGRA-SCHOOL-WEB/lesson02/garden-apple.webp" alt="Маленькое яблоко"></span></div>`,id==='big'?'Большое яблоко — рядом такое же, но маленькое':'Маленькое яблоко — рядом такое же, но большое');
 if(['animalCount','still','twoAnimals'].includes(id))return fig(`<div class="koala-pet-pair">${im('dog','Собака')}<b>${id==='still'?'+':''}</b>${im('cat','Кошка')}</div>`,id==='still'?'Есть собака, а ещё — кошка':id==='animalCount'?'只 — считаем животных: 一只狗，一只猫':t.ru);
 if(['beautiful','itPretty'].includes(id))return fig(`<div class="koala-pretty-pet">${im('cat','Красивая белая кошка с розовым бантом')}<span aria-hidden="true">✦</span></div>`,'Посмотри, какая красивая кошка!');
 return '';
}
export function koalaStory(t,terms,esc){
 const ending=t.familyStory==='ending',solo=t.familyStory==='kiki';
 if(ending||solo)return '';
 return `<section class="koala-family-intro"><article><small>СЕМЬЯ КИКИ</small><h2>${esc(t.adventureScene.title)}</h2><p>${esc(t.text)}</p><img class="koala-intro-kiki" src="/IGRA-SCHOOL-WEB/lesson14/hero.png.webp" alt="Кики знакомит со своей семьёй"></article><div class="koala-family-gallery">${Object.keys(koalaMembers).map(id=>`<button data-do="c-speak" data-id="${id}" aria-label="Послушать: ${esc(terms[id].hanzi)}">${im(id)}<strong lang="zh">${esc(terms[id].hanzi)}</strong><small>${koalaMembers[id]}</small></button>`).join('')}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">${esc(t.next||'Далее')}</button></div>`;
}
export function koalaPainter(g,v,r,{b,esc,terms}){
 return `<div class="koala-painter"><div class="koala-easel"><img class="koala-easel-art" src="/IGRA-SCHOOL-WEB/lesson14/painter-koala-dec10.webp" alt="Кики рисует семейный портрет"><div class="koala-painted-person ${v.feedback?.correct?'colored':''}" aria-label="${v.feedback?.correct?'Цветной портрет':'Карандашный портрет'}">${im(r.expected,terms[r.expected].ru)}</div></div><div class="koala-paint-options"><h3>Кто на портрете?</h3>${r.choices.map(id=>b('choose',`<strong lang="zh">${esc(terms[id].hanzi)}</strong><span>${esc(terms[id].pinyin)}</span>`,`data-id="${id}" ${v.feedback?'disabled':''}`)).join('')}</div></div>`;
}
export function koalaPhone(g,v,r,{b,audio,w,esc,terms}){
 const relative=koalaMembers[r.relative],sender=relative[0].toUpperCase()+relative.slice(1);
 return lessonMessages(g,v,{...r,sender,senderImage:koalaArt(r.relative)},{b,esc,terms,w,audio});
}
