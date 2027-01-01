import {encodeLaraAudio} from './encode-lara-audio.mjs';
import {createLaraSpeech} from "./lara-tts.mjs";
/* Cache Lara's original en-GB pronunciation. Signed URLs stay in memory only. */
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';


import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
const language='en-GB',voice='lara-en-GB',profile='lara-gb-v1',provider='Lara Translate';
const out=path.join(root,'audio'),target=path.join(root,'assets/english-coach/google/audio.json');
await fs.mkdir(out,{recursive:true});
let old={entries:{}};try{old=JSON.parse(await fs.readFile(target,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
const manifest={version:1,provider,voice,profile,language,entries:old.entries||{}};
const data=JSON.parse(await fs.readFile(path.join(root,'assets/english-coach/google/data.json'),'utf8'));
const selectedArg=process.argv.indexOf('--texts-file');
let selected=null;
if(selectedArg>=0){const values=JSON.parse(await fs.readFile(process.argv[selectedArg+1],'utf8'));if(!Array.isArray(values)||values.some(v=>typeof v!=='string'||!v.trim()))throw Error('Selected audio texts must be a nonempty-string array');selected=new Set(values.map(norm));}
const texts=new Map([...data.words,...data.sentences].filter(w=>!w.audioBlocked&&w.reviewStatus!=='needs-confirmation'&&(!w.language||w.language==='en')&&(!selected||selected.has(norm(w.audioKey||w.en)))).map(w=>[norm(w.audioKey||w.en),w.audioKey||w.en]));
if(selected&&[...selected].some(key=>!texts.has(key)))throw Error('Selected text is absent from reviewed public English material');
const pending=[];
for(const [key,text]of texts){const e=manifest.entries[key];if(e?.provider===provider&&e.profile===profile&&e.language===language&&typeof e.file==='string'&&/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(e.file)){try{const b=await fs.readFile(path.join(root,e.file));if(createHash('sha256').update(b).digest('hex')===e.sha256)continue;}catch{}}pending.push([key,text]);}
if(!pending.length){console.log(JSON.stringify({provider,generated:0,available:Object.keys(manifest.entries).length,profile}));process.exit(0);}
const concurrencyArg=process.argv.indexOf('--concurrency'),concurrency=concurrencyArg<0?1:Number(process.argv[concurrencyArg+1]);if(!Number.isInteger(concurrency)||concurrency<1||concurrency>2)throw Error('Concurrency must be 1 or 2');
const speechPool=Array.from({length:Math.min(concurrency,pending.length)},()=>createLaraSpeech(language));
async function pcmFor(worker,text){for(let attempt=0;;attempt++){try{return await speechPool[worker].pcm(text);}catch(error){const networkError=/^Lara speech (?:connection failed;|closed early;|timeout; received)/.test(error.message)||['UND_ERR_CONNECT_TIMEOUT','ECONNRESET','ETIMEDOUT','ENETUNREACH','EAI_AGAIN','ENOTFOUND'].includes(error.cause?.code);if(attempt>=2||!networkError)throw error;speechPool[worker].close();speechPool[worker]=createLaraSpeech(language);await new Promise(resolve=>setTimeout(resolve,1500*(attempt+1)));}}}
function wav(data){const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+data.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(16000,24);h.writeUInt32LE(32000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);return Buffer.concat([h,data]);}
let persist=Promise.resolve();function checkpoint(){const snapshot=JSON.stringify(manifest,null,2)+'\n';persist=persist.then(()=>fs.writeFile(target+'.tmp',snapshot)).then(()=>fs.rename(target+'.tmp',target));return persist;}
let index=0,completed=0,halt=false;const temp=await fs.mkdtemp(path.join(os.tmpdir(),'sona-english-lara-'));
try{
 const outcomes=await Promise.allSettled(Array.from({length:speechPool.length},async(_,worker)=>{try{while(!halt&&index<pending.length){const [key,text]=pending[index++];const spokenText=/[.!?][”\"’']?$/.test(text.trim())?text.trim():text.trim()+'.';const raw=await pcmFor(worker,spokenText),hash=createHash('sha256').update('google:'+language+':'+profile+':'+key).digest('hex').slice(0,20),file='en-gb-lara-'+hash+'.m4a',input=path.join(temp,hash+'.wav');await fs.writeFile(input,wav(raw));await encodeLaraAudio(input,path.join(out,file));await fs.unlink(input);const bytes=await fs.readFile(path.join(out,file));manifest.entries[key]={provider,voice,profile,language,file:'audio/'+file,text,spokenText,source:'https://app.laratranslate.com/translate',generatedAt:new Date().toISOString(),seconds:raw.length/32000,sha256:createHash('sha256').update(bytes).digest('hex')};completed++;await checkpoint();if(completed%10===0)console.log(JSON.stringify({generated:completed,total:pending.length}));}}catch(e){halt=true;throw e;}}));
 const failed=outcomes.find(x=>x.status==='rejected');if(failed)throw failed.reason;
}finally{
 for(const speech of speechPool)speech.close();
 if(selected)manifest.lastSync={scope:'selected',texts:selected.size,status:completed===pending.length?'ready':'partial'};else manifest.status=completed===pending.length?'ready':'partial';manifest.updatedAt=new Date().toISOString();const file=target+'.tmp';await fs.writeFile(file,JSON.stringify(manifest,null,2)+'\n');await fs.rename(file,target);await fs.rm(temp,{recursive:true,force:true});
}
console.log(JSON.stringify({provider,generated:completed,available:Object.keys(manifest.entries).length,profile,status:manifest.status}));
