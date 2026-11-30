export const dayNames=['週一','週二','週三','週四','週五','週六','週日'];
export function weekDays(words,week){
 const list=words.filter(word=>word.week===Number(week)),days=[];
 for(let start=0;start<list.length;start+=5){
  const entries=list.slice(start,start+5).map(word=>({...word,review:false}));
  const newCount=entries.length;
  for(let i=0;entries.length<5&&list.length;i++)entries.push({...list[i%list.length],review:true});
  days.push({index:days.length,label:dayNames[days.length]||`第${days.length+1}天`,start:start+1,end:start+newCount,newCount,entries});
 }
 return days;
}
