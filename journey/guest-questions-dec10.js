import {foreignGuests,guestPortrait,guestFlag} from './foreign-guests.js';
export function guestQuestionsStory(t,terms,esc,listen){
 const line=id=>`<strong lang="zh">${esc(terms[id].hanzi)}</strong><span>${esc(terms[id].pinyin)}</span><small>${esc(terms[id].ru)}</small>`;
 const qa=(q,a)=>`<article><div class="guest-question">${line(q)}${listen(q)}</div><div class="guest-answer">${line(a)}${listen(a)}</div></article>`;
 const next='<div class="adv-controls"><button class="primary" data-do="c-next">Далее</button></div>';
 if(t.countryTeacher)return `<section class="country-teacher"><img src="${t.board}" alt="Пингвин-учитель у доски"><div class="country-board"><h2>Знакомимся с гостем</h2><div class="country-board-columns"><article><h3>Из какой ты страны?</h3>${line('nationalAsk')}${listen('nationalAsk')}${line('nationalFrance')}${listen('nationalFrance')}</article><article><h3>Откуда ты приехал?</h3>${line('originAsk')}${listen('originAsk')}${line('fromFrance')}${listen('fromFrance')}</article></div><p class="country-board-note">Слева — из какой страны человек. Справа — откуда он приехал.</p></div></section>${next}`;
 if(t.countryQuestions){const g=foreignGuests[t.guestIntroduction],national='national'+g.country[0].toUpperCase()+g.country.slice(1);return `<section class="country-guest-model"><div class="country-guest-person">${guestPortrait(g.image,g.name)}<h2>${guestFlag(g.country)} ${esc(g.name)}</h2><b>${esc(g.countryRu)}</b>${listen('guestHello'+t.guestIntroduction)}</div><div class="country-guest-exchange"><h2>Фифи спрашивает · ${esc(g.name)} отвечает</h2>${qa('nationalAsk',national)}${qa('originAsk',g.origin)}</div></section>${next}`;}
 return '';
}
