import {latestDueDate} from './publication-cadence.mjs';
const textKeys=['sv','en','zh','ipa'];
export function validateSwedishQueue(queue){
 if(queue.version!==1||queue.language!=='sv-SE'||queue.intervalDays!==2||!Array.isArray(queue.days)||!queue.days.length)throw Error('Invalid Swedish prepared queue');
 const dates=new Set(),sentences=new Set();
 for(const day of queue.days){if(!/^\d{4}-\d{2}-\d{2}$/.test(day.date)||latestDueDate(day.date)!==day.date||dates.has(day.date)||!day.title||day.sentences?.length!==1)throw Error('Invalid scheduled Swedish date '+day.date);dates.add(day.date);for(const sentence of day.sentences){if(!textKeys.every(k=>typeof sentence[k]==='string'&&sentence[k].trim())||sentence.words?.length!==5||!sentence.words.every(w=>textKeys.every(k=>typeof w[k]==='string'&&w[k].trim()))||sentences.has(sentence.sv))throw Error('Incomplete or repeated Swedish lesson');sentences.add(sentence.sv);}}
 if(queue.preparedThrough!==[...dates].sort().at(-1))throw Error('Swedish preparedThrough mismatch');return queue;
}
export function applyPreparedSwedish(current,queue,date){
 validateSwedishQueue(queue);const due=latestDueDate(date);if(due>queue.preparedThrough)throw Error('Swedish prepared lessons exhausted; refill the buffer');
 if(!Array.isArray(current.days)||!Array.isArray(current.words))throw Error('Invalid current Swedish material');
 const data=structuredClone(current),added=[];
 for(const prepared of queue.days.filter(day=>day.date<=due).sort((a,b)=>a.date.localeCompare(b.date))){let day=data.days.find(day=>day.date===prepared.date);if(!day){const {prepared:flag,...lesson}=prepared;day=structuredClone(lesson);data.days.push(day);added.push(day.date);}else{for(const sentence of prepared.sentences)if(!day.sentences.some(s=>s.sv===sentence.sv)){day.sentences.push(structuredClone(sentence));added.push(day.date);}}}
 if(added.length){data.days.sort((a,b)=>b.date.localeCompare(a.date));data.syncedThrough=data.days.map(day=>day.date).sort().at(-1);data.updatedAt=new Date().toISOString();}
 return {data,added:[...new Set(added)],dueDate:due};
}
