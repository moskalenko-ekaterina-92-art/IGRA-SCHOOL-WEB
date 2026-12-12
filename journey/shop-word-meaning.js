import {sceneArt} from './scene-quest-art.js';
export function shopWordMeaning(id,esc){
 if(!['this','that','notHave'].includes(id))return '';
 const art=x=>sceneArt(x,esc);
 if(id==='notHave')return `<figure class="meaning-scene shop-absence"><div class="meaning-art"><div class="shop-no-person">${art('panda')}</div><div class="shop-no-inventory"><strong>У Панды</strong><div>${art('book')}${art('pen')}</div><span>Книга и ручка есть</span></div><div class="shop-no-phone"><div>${art('phone')}<b>×</b></div><strong>Телефона нет</strong></div></div><figcaption>没有 — у Панды нет телефона</figcaption></figure>`;
 return `<figure class="meaning-scene shop-word-distance ${id}"><div class="meaning-art"><div class="shop-word-speaker">${art('rabbit')}<span>Я здесь</span></div><div class="shop-word-near">${art('book')}<small>рядом</small></div><div class="shop-word-far">${art('book')}<small>далеко</small></div><div class="shop-word-point" aria-hidden="true">➜</div></div><figcaption>${id==='this'?'这 — эта книга, рядом со мной':'那 — та книга, далеко от меня'}</figcaption></figure>`;
}
