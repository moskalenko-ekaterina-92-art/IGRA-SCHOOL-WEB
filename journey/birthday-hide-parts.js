import {zodiacAnimals} from './animal-gallery.js';
// Display-only crops of the same atlas that supplies the complete revealed animal.
// Each opening exposes one recognisable body part, never an entire face.
export const hideParts={
 'zod-rat':{box:[0,165,112,170],kind:'tail',bush:1},
 'zod-ox':{box:[52,0,260,85],kind:'horns',bush:2},
 'zod-tiger':{box:[0,142,92,175],kind:'tail',bush:3},
 'zod-rabbit':{box:[22,0,280,105],kind:'ears',bush:4},
 'zod-dragon':{box:[0,105,95,180],kind:'tail',bush:2},
 'zod-snake':{box:[35,270,287,75],kind:'coil',bush:3},
 'zod-horse':{box:[65,292,242,64],kind:'paws',bush:1},
 'zod-goat':{box:[25,0,250,62],kind:'horns',bush:4},
 'zod-monkey':{box:[0,175,104,170],kind:'tail',bush:4},
 'zod-rooster':{box:[130,0,126,52],kind:'comb',bush:1},
 'zod-dog':{box:[124,300,210,58],kind:'paws',bush:2},
 'zod-pig':{box:[40,8,295,65],kind:'ears',bush:3}
};
let partSequence=0;
export function hiddenAnimalPart(id){
 const i=zodiacAnimals.findIndex(a=>'zod-'+a[0]===id),part=hideParts[id],clip='bd-part-'+(++partSequence),[x,y,w,h]=part.box;
 return `<svg class="bd-animal-part" aria-hidden="true" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${clip})"><image href="/IGRA-SCHOOL-WEB/lesson09/animals-atlas.png.webp" x="${-362*(i%4)}" y="${-362*Math.floor(i/4)}" width="1448" height="1086"/></g></svg>`;
}
