// These images warm the visual cache. Missing decoration must never reject startup.
export async function warmStartupImages(sources,{ImageClass=Image,timeoutMs=4000,retain=[],warn=message=>console.warn(message)}={}){
 return Promise.all([...new Set(sources.filter(Boolean))].map(src=>new Promise(resolve=>{
  const image=new ImageClass();let done=false;
  const finish=status=>{if(done)return;done=true;clearTimeout(timer);image.onload=null;image.onerror=null;if(status!=='loaded')warn(`IGRA: ${status} startup image ${src}`);resolve({src,status});};
  const timer=setTimeout(()=>finish('timeout'),timeoutMs);
  retain.push(image);
  image.onload=()=>finish('loaded');
  image.onerror=()=>finish('unavailable');
  try{image.src=src;}catch{finish('unavailable');}
 })));
}

export function startupAssets(game,lateIslands){return game.courseLesson?.design==='studio'&&!game.state.practice?.active?[...['studio-backstage','studio-table','studio-table-friends','studio-theatre','lumi','lumi-happy','lumi-eating','lumi-pizza','lumi-hot','lumi-playing','mika','mika-listening','cake','rice','pizza','chocolate'].map(id=>'/IGRA-SCHOOL-WEB/lesson10/'+id+'.webp'),'/IGRA-SCHOOL-WEB/hero/motion-cat-0.webp']:game.state.activeLesson>=11?[`/lesson${game.state.activeLesson}/L${game.state.activeLesson}A.png.webp`,lateIslands[game.state.activeLesson].hero]:game.state.practice?.active?[game.courseLesson.background]:[6,7,8,9,10,11,12,13,14,15].includes(game.state.activeLesson)?['/lesson'+String(game.state.activeLesson).padStart(2,'0')+'/'+game.task.event+'.webp',...(game.state.activeLesson===6?['coach','snow-basketball','bunny-badminton']:game.state.activeLesson===7?['dad','otter','mouse','reader','pack','party']:game.state.activeLesson===8?['squirrel','squirrel-girl']:game.state.activeLesson===10?['lumi','mika']:['birthday-bunny']).map(id=>game.state.activeLesson===7?'/IGRA-SCHOOL-WEB/lesson07/'+({dad:'dad-lantern',otter:'otter-adventure',mouse:'mouse-reading',reader:'otter-reading',pack:'otter-search',party:'friends-celebrate'}[id])+'.png.webp':'/lesson'+String(game.state.activeLesson).padStart(2,'0')+'/'+id+'.webp')]:[...['G01','G02','G03','G04','G05',...(game.task.event==='G24'?['G13']:['G07','G13'].includes(game.task.event)?[game.task.event]:[])].map(id=>`/IGRA-SCHOOL-WEB/art/${id}.png.webp`),...['cat','chick','rabbit','panda','dragon','turtle'].map(id=>`/IGRA-SCHOOL-WEB/hero/motion-${id}-0.webp`)];}
