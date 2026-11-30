import fs from 'node:fs/promises';
import vm from 'node:vm';
const dateIndex=process.argv.indexOf('--date');
const today=dateIndex<0?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()):process.argv[dateIndex+1];
if(!/^\d{4}-\d{2}-\d{2}$/.test(today)||new Date(today+'T00:00:00Z').toISOString().slice(0,10)!==today)throw Error('Invalid preparation date');
const context={window:{}};vm.runInNewContext(await fs.readFile('lessons.js','utf8'),context);
const kk=JSON.parse(await fs.readFile('sentence-kk.json','utf8'));
const queue=JSON.parse(await fs.readFile('scripts/prepared-week.json','utf8'));
const dates=new Map(queue.days.map(day=>[day.date,day]));
const start=Date.parse('2026-10-27T00:00:00Z');
for(let offset=0;offset<=7;offset++){
 const date=new Date(Date.parse(today+'T00:00:00Z')+offset*86400000).toISOString().slice(0,10);
 const id=Math.round((Date.parse(date+'T00:00:00Z')-start)/86400000)+1;
 const lesson=context.window.LESSONS.find(day=>day.id===id);
 if(!lesson||!kk[id-1]||lesson.words.length!==5||!lesson.words.every(word=>['it','en','zh','ipa','kk','pos','note'].every(field=>typeof word[field]==='string'&&word[field])))throw Error('Write a complete new lesson and KK before preparing '+date);
 if(!dates.has(date))dates.set(date,{...lesson,date,kk:kk[id-1]});
}
queue.days=[...dates.values()].sort((a,b)=>a.date.localeCompare(b.date));
queue.preparedThrough=queue.days.at(-1).date;
const output=JSON.stringify(queue,null,2)+'\n';
if(await fs.readFile('scripts/prepared-week.json','utf8')!==output)await fs.writeFile('scripts/prepared-week.json',output);
console.log(JSON.stringify({preparedFrom:today,preparedThrough:queue.preparedThrough,days:queue.days.length}));
