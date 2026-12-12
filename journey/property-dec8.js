const art=(src,alt)=>`<img src="${src}" alt="${alt}" draggable="false">`;
const fox='/IGRA-SCHOOL-WEB/lesson05/fox.webp',rabbit='/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp',third='/IGRA-SCHOOL-WEB/lesson05/pik.webp';
const objects={'包':'bag','书':'book','笔':'pen','铅笔':'pencil','笔袋':'case','文具盒':'case','钱包':'wallet','钱':'money'};
const object=(h,alt='Вещь')=>art('/IGRA-SCHOOL-WEB/lesson05/'+(objects[h]||'book')+'.webp',alt);
export function ownershipPicture(h,esc,school=false){
 const fox=school?'/IGRA-SCHOOL-WEB/lesson05/pik.webp':'/IGRA-SCHOOL-WEB/lesson05/fox.webp',rabbit=school?'/IGRA-SCHOOL-WEB/lesson05/rozi.webp':'/IGRA-SCHOOL-WEB/hero/motion-rabbit-0.webp',third=school?'/IGRA-SCHOOL-WEB/lesson05/top.webp':'/IGRA-SCHOOL-WEB/lesson05/pik.webp';
 const m=(h||'').match(/^(我|你|他|我们|你们|他们)的(.+)$/);if(!m||!objects[m[2]])return '';
 const owner=m[1],group=owner.endsWith('们'),src=owner.startsWith('你')?rabbit:owner.startsWith('他')?third:fox;
 const whose=owner==='我'?'Моя':owner==='你'?'Твоя':owner==='他'?'Его':owner==='我们'?'Наша':owner==='你们'?'Ваша':'Их';
 return `<div class="ownership-picture"><small>${school?'Пик':'Лисёнок'} говорит: «${whose} вещь»</small><div class="ownership-owner">${art(src,'Владелец вещи')}${group?art(rabbit,'Второй владелец'):''}<span class="ownership-held">${object(m[2],esc(m[2]))}</span></div><b>${group?'Общая вещь друзей':'Вещь у своего владельца'}</b></div>`;
}
export function propertyMeaning(t,esc){
 const h=t.hanzi,wrap=(body,caption)=>`<figure class="meaning-scene property-meaning"><div class="meaning-art">${body}</div><figcaption>${esc(caption||t.ru)}</figcaption></figure>`;
 if(h==='包')return wrap(object(h,'Сумка с ручкой и ремнями'));
 if(h==='的')return wrap(`<div class="ownership-explanation"><div>${art(fox,'Лисёнок — владелец')}<b>Владелец</b></div><strong>的<small>de</small></strong><div>${object('书','Книга Лисёнка')}<b>Его вещь</b></div><p><span lang="zh">我的书</span><small>wǒ de shū</small>моя книга</p></div>`,'的 (de) связывает владельца и его вещь');
 if(h==='这')return wrap(`<div class="property-this">${art(fox,'Лисёнок показывает на книгу рядом')}<span class="property-point">➜</span><div>${object('书','Эта книга — рядом с Лисёнком')}<b>Эта книга рядом</b></div></div>`,'这 (zhè) — указываем на предмет рядом');
 if(h==='谁')return wrap(`<div class="property-who"><div>${art(fox,'Лисёнок спрашивает')}<b>Кто пришёл?</b></div><span>?</span><div class="property-visitor">${art(third,'Новый гость в дверях')}</div></div>`,'Спрашиваем о человеке: кто?');
 if(h==='谁的')return wrap(`<div class="property-whose"><div class="property-possible-owners">${art(fox,'Лисёнок')}${art(rabbit,'Кролик')}${art(third,'Пик')}</div><strong>Чья книга?</strong><div class="property-unclaimed">${object('书','Книга без подписи владельца')}<b>?</b></div></div>`,'Книга нашлась. Кто её владелец?');
 const owned=ownershipPicture(/^(我|你|他|我们|你们|他们)的$/.test(h||'')?h+'书':h,esc);return owned?wrap(owned):null;
}
export function ownershipTeaching(t,terms,esc,label,listen){
 if(!t.ownershipModel)return null;
 return `<section class="ownership-school"><h2>Кому принадлежит вещь?</h2><p>${esc(t.text)}</p><div class="ownership-models">${t.model.map(id=>`<article>${ownershipPicture(terms[id].hanzi,esc,t.schoolStory)}<div>${label(id,true)}${listen(id)}</div></article>`).join('')}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">Далее</button></div>`;
}
export function illustratedNumbers(t,n,terms,esc,listen){
 if(n!==5||!t.numberIntro)return null;
 const samples=['book','pencil','case'];
 return `<section class="number-boutique"><header><h2>${t.schoolStory?'Запасные вещи для класса':'Считаем находки'}</h2><p>Пересчитай предметы. Нажми «Слушать» и повтори число по-китайски.</p></header><div class="number-showcases">${t.model.map((id,j)=>{const count=Number(id.slice(1));return `<article><div class="number-name"><strong lang="zh">${esc(terms[id].hanzi)}</strong><span>${esc(terms[id].pinyin)}</span><b>${count}</b></div><div class="number-treasures" style="--count:${count}">${Array.from({length:count},(_,i)=>`<span>${art('/IGRA-SCHOOL-WEB/lesson05/'+samples[j%3]+'.webp','Предмет '+(i+1))}<small>${i+1}</small></span>`).join('')}</div>${listen(id)}</article>`;}).join('')}</div></section><div class="adv-controls"><button class="primary" data-do="c-next">Далее</button></div>`;
}
