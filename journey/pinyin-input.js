const rows=['aāáǎà','oōóǒò','eēéěè','iīíǐì','uūúǔù','üǖǘǚǜ'];
export function markTone(text,caret,tone){
 if(![0,1,2,3,4].includes(tone))throw Error('Неизвестный тон');
 for(let i=Math.min(caret,text.length)-1;i>=0;i--){const row=rows.find(r=>r.includes(text[i].toLowerCase()));if(!row)continue;const upper=text[i]===text[i].toUpperCase();return{text:text.slice(0,i)+(upper?row[tone].toUpperCase():row[tone])+text.slice(i+1),caret};}
 return{text,caret};
}
