// Shared geometry for every lesson. Braided corridors have multiple escape routes.
// Only the entrance is a dead end; each word remains reachable without crossing another.
export const mazeRows=[
 '###############',
 '#.............#',
 '#.#.#.#####.#.#',
 '#.....#.......#',
 '#.#####.#####.#',
 '#.........#...#',
 '#.###.##..#.#.#',
 '#.............#',
 '#######.#######'
];
export const mazeCellWidth=50,mazeCellHeight=38;
export const mazeStart=[7,8],mazeGoals=[[3,1],[7,1],[13,3]],mazeMonsterStarts=[[5,1],[13,7]];
export const directions={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
export function mazeMove(position,direction){const d=directions[direction];if(!d)throw Error('Выбери направление.');const next=[position[0]+d[0],position[1]+d[1]];return mazeRows[next[1]]?.[next[0]]==='.'?next:position;}
export function mazeGoal(position){return mazeGoals.findIndex(p=>p[0]===position[0]&&p[1]===position[1]);}
export const sameCell=(a,b)=>a[0]===b[0]&&a[1]===b[1];
export function mazePath(from,to,reverse=false){
 const queue=[[from,[]]],seen=new Set([from.join(',')]),dirs=Object.keys(directions);if(reverse)dirs.reverse();
 for(let i=0;i<queue.length;i++){const [p,path]=queue[i];if(sameCell(p,to))return path;
  for(const dir of dirs){const next=mazeMove(p,dir),key=next.join(',');if(!seen.has(key)){seen.add(key);queue.push([next,[...path,dir]]);}}
 }return null;
}
export function chaseStep(monster,player,reverse=false){const path=mazePath(monster,player,reverse);return path?.length?mazeMove(monster,path[0]):monster;}
// Validate the local movement log once at the end of a run, without saving every frame.
export function replayMazePath(path){
 if(!Array.isArray(path)||path.length>5000)throw Error('Начни путь заново.');let p=[...mazeStart];
 for(const dir of path){const next=mazeMove(p,dir);if(sameCell(next,p))throw Error('Через стену пройти нельзя.');if(mazeGoal(p)>=0)throw Error('Сначала забери найденное слово.');p=next;}
 return p;
}
