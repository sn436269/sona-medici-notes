export const wordKey=text=>String(text).trim().toLocaleLowerCase('sv').normalize('NFC');
export function vocabulary(data){
 const words=new Map();
 function add(item,date=''){if(!item?.sv||!item?.zh)return;const key=wordKey(item.sv),existing=words.get(key);if(existing){if(date&&!existing.dates.includes(date))existing.dates.push(date);return;}words.set(key,{...item,id:'sv:'+key,dates:date?[date]:[]});}
 for(const day of data.days||[])for(const sentence of day.sentences||[])for(const item of sentence.words||[])add(item,day.date);
 for(const item of data.words||[])add(item);
 return [...words.values()];
}
export function shuffled(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function makeRound(words,{lastId='',reviewIds=null,random=Math.random}={}){
 const candidates=reviewIds?words.filter(w=>reviewIds.includes(w.id)):words;
 if(!candidates.length)return null;
 const different=candidates.filter(w=>w.id!==lastId),target=shuffled(different.length?different:candidates,random)[0];
 // Exclude an alternative with the same meaning so there is one correct answer.
 const alternatives=shuffled(words.filter(w=>w.id!==target.id&&w.zh!==target.zh),random).slice(0,2);
 if(alternatives.length<2)return null;
 return {target,options:shuffled([target,...alternatives],random),wrong:0,done:false};
}
