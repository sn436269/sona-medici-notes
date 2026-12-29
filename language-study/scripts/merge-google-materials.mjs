// Input must contain only reviewed, anonymised learning material, never raw cells.
import fs from 'node:fs/promises';import path from 'node:path';import {createHash} from 'node:crypto';
const arg=name=>{const i=process.argv.indexOf(name);if(i<0||!process.argv[i+1])throw Error('Required '+name);return process.argv[i+1];};
const dataPath=arg('--data'),reviewedPath=arg('--reviewed'),reportPath=arg('--report');
if([dataPath,reviewedPath,reportPath].map(p=>path.resolve(p)).some((p,i,a)=>a.indexOf(p)!==i))throw Error('Input/output paths must differ');
const data=JSON.parse(await fs.readFile(dataPath,'utf8')),input=JSON.parse(await fs.readFile(reviewedPath,'utf8'));
if(input.reviewed!==true||!Array.isArray(input.updates)||!Array.isArray(data.words)||!Array.isArray(data.sentences))throw Error('Reviewed input and existing Google material required');
const normal=s=>s.trim().toLowerCase().normalize('NFC');let added=0,changed=0;const mapping=[],audioTexts=new Set();
for(const u of input.updates){
 if(!['word','sentence'].includes(u.kind)||![u.en,u.zh,u.source?.sheet,u.source?.cell].every(v=>typeof v==='string'&&v.trim())||u.language&&u.language!=='en')throw Error('Expected reviewed bilingual English learning item');
 if(u.kind==='word'&&!(typeof u.kk==='string'&&u.kk.trim()))throw Error('New English vocabulary requires KK');
 if(!/^[A-Z]+[1-9]\d*$/.test(u.source.cell)||u.en.length>8000||u.zh.length>8000)throw Error('Invalid source location or oversized text');
 const all=[...data.words,...data.sentences];let existing=u.existingId?all.find(w=>w.id===u.existingId):all.find(w=>(!w.language||w.language==='en')&&normal(w.en)===normal(u.en)&&normal(w.zh)===normal(u.zh));
 if(u.existingId&&!existing)throw Error('Existing item changed concurrently or ID not found');
 if(existing&&!u.existingId){mapping.push({source:u.source,id:existing.id,status:'reused'});continue;}
 const id=existing?.id||createHash('sha256').update(JSON.stringify([u.kind,u.source.sheet,u.source.cell,u.en,u.zh])).digest('hex').slice(0,16);
 const item={...existing,id,sheet:u.source.sheet,en:u.en.trim(),zh:u.zh.trim(),type:u.kind};if(u.kind==='word')item.kk=u.kk.trim();if(u.pos)item.pos=u.pos;
 // A changed English spelling must resolve its own audio rather than a stale alias.
 if(existing&&existing.en!==item.en){delete item.audioKey;delete item.audioBlocked;}
 const bucket=u.kind==='word'?'words':'sentences';
 if(existing){const oldBucket=data.words.includes(existing)?'words':'sentences';const before=JSON.stringify(existing);if(oldBucket===bucket)data[bucket][data[bucket].indexOf(existing)]=item;else{data[oldBucket]=data[oldBucket].filter(w=>w.id!==id);data[bucket].push(item);}if(before!==JSON.stringify(item)||oldBucket!==bucket){changed++;if(!item.audioKey&&!item.audioBlocked)audioTexts.add(item.en);}}
 else{if(all.some(w=>w.id===id))throw Error('New item ID collision');data[bucket].push(item);added++;audioTexts.add(item.en);}
 mapping.push({source:u.source,id,status:existing?'updated':'added'});
}
if(added||changed){data.updatedAt=new Date().toISOString();const temp=dataPath+'.sync-tmp';await fs.writeFile(temp,JSON.stringify(data,null,2)+'\n');await fs.rename(temp,dataPath);}
const report={added,changed,mapping,audioTexts:[...audioTexts]};await fs.writeFile(reportPath,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({added,changed,audioTexts:audioTexts.size}));
