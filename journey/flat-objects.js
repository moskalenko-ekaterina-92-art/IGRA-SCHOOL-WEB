// Bounded illustrations: the objects keep their proportions in lesson and game cards.
export function photograph(){
 return '<div class="illustrated-photo" role="img" aria-label="Фотография Лучика"><div class="photo-window"><img src="/IGRA-SCHOOL-WEB/lesson08/squirrel.webp" alt="Лучик на фотографии"></div></div>';
}
export function flatObjects(){
 return `<figure class="flat-object-examples" aria-label="Примеры плоских предметов"><div><article><div class="flat-object-art"><img src="/IGRA-SCHOOL-WEB/scene-art/school-desk-v1.png.webp" alt="Стол с плоской столешницей"></div><b>Стол</b></article><article><div class="flat-object-art">${photograph()}</div><b>Фотография</b></article><article><div class="flat-object-art"><div class="illustrated-paper" role="img" aria-label="Лист бумаги"></div></div><b>Лист бумаги</b></article></div><figcaption>Для этих предметов используем <span lang="zh">张</span> · zhāng</figcaption></figure>`;
}
