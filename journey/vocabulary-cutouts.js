export const vocabularyCutouts={
 13:{street:'/IGRA-SCHOOL-WEB/lesson13/street-cutout-dec10.webp',okay:'/IGRA-SCHOOL-WEB/lesson13/okay-cutout-dec10.webp',soon:'/IGRA-SCHOOL-WEB/lesson13/soon-cutout-dec10.webp'},
 5:{friend:'/IGRA-SCHOOL-WEB/lesson05/school-friends-cutout-dec9.webp',pupil:'/IGRA-SCHOOL-WEB/lesson05/school-pupils-cutout-dec9.webp'},
 6:{play:'/IGRA-SCHOOL-WEB/lesson06/hit-cutout-dec9.webp'},
 9:{birthday:'/IGRA-SCHOOL-WEB/lesson09/birthday-celebration-cutout-v3.webp',youPolite:'/IGRA-SCHOOL-WEB/lesson09/polite-cutout-dec9.webp',find:'/IGRA-SCHOOL-WEB/lesson09/search-cutout-dec9.webp',at:'/IGRA-SCHOOL-WEB/lesson09/located-cutout-dec9.webp',here:'/IGRA-SCHOOL-WEB/lesson09/here-cutout-dec9.webp',where:'/IGRA-SCHOOL-WEB/lesson09/where-cutout-dec9.webp',know:'/IGRA-SCHOOL-WEB/lesson09/know-cutout-dec9.webp'},
 12:{from:'/IGRA-SCHOOL-WEB/lesson12/from-cutout-dec9.webp',come:'/IGRA-SCHOOL-WEB/lesson12/come-cutout-dec9.webp',invite:'/IGRA-SCHOOL-WEB/lesson12/invite-cutout-dec9.webp',china:'/IGRA-SCHOOL-WEB/lesson12/country-china-cutout-dec9.webp',russia:'/IGRA-SCHOOL-WEB/lesson12/country-russia-cutout-dec9.webp',france:'/IGRA-SCHOOL-WEB/lesson12/country-france-cutout-dec9.webp',britain:'/IGRA-SCHOOL-WEB/lesson12/country-britain-cutout-dec9.webp'}
};
export function vocabularyCutout(n,id,terms,esc){const path=vocabularyCutouts[n]?.[id];return path?`<figure class="meaning-scene vocabulary-cutout"><div class="meaning-art"><img src="${path}" alt="${esc(terms[id]?.ru||'')}" draggable="false"></div></figure>`:'';}
