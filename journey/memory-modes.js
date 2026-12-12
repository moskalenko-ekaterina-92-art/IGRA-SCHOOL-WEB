export const memoryModes={
 'word-meaning':{label:'Слово и значение',faces:['hanzi','meaning'],skill:'meaning'},
 'picture-picture':{label:'Две картинки',faces:['picture','picture'],skill:null},
 'picture-hanzi':{label:'Картинка и слово',faces:['hanzi','picture'],skill:'picture'},
 'hanzi-pinyin':{label:'Иероглифы и пиньинь',faces:['hanzi-only','pinyin'],skill:'character'},
 'audio-picture':{label:'Звук и картинка',faces:['audio','picture'],skill:'listening'},
 'audio-hanzi':{label:'Звук и слово',faces:['audio','hanzi'],skill:'listening'},
};
export const memoryMode=g=>memoryModes[g.mode==='picture'?'picture-hanzi':g.mode]||{label:'Слово и значение',faces:['hanzi','meaning'],skill:'meaning'};
export const memoryFace=(g,card)=>memoryMode(g).faces[card.endsWith('-zh')?0:1];
