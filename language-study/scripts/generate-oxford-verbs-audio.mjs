/* Cache Lara's original en-GB pronunciation. Signed URLs stay in memory only. */
import fs from 'node:fs/promises';
import {createLaraSpeech} from './lara-tts.mjs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
const language='en-GB',voice='lara-en-GB',profile='lara-gb-v1',provider='Lara Translate';
const out=path.join(root,'audio'),target=path.join(root,'assets/english-coach/oxford/verbs-audio.json');
await fs.mkdir(out,{recursive:true});
let old={entries:{}};try{old=JSON.parse(await fs.readFile(target,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
const manifest={version:1,provider,voice,profile,language,entries:old.entries||{}};
const data=JSON.parse(await fs.readFile(path.join(root,'assets/english-coach/oxford/verbs.json'),'utf8'));
const vocabulary={entries:data.entries.map(word=>({en:word.audioText}))};
const reading={vocabulary:[],phrases:[],paragraphs:[]};
const speechText=text=>text.replace(/\s*\((?:UK|US)\)/g,'').replace(/\s*\/\s*/g,'. ');
const texts=new Map([...vocabulary.entries,...reading.vocabulary,...reading.phrases,...reading.paragraphs].map(w=>{const text=speechText(w.en);return[norm(text),text];}));
const pending=[];
for(const [key,text]of texts){const e=manifest.entries[key];if(e?.provider===provider&&e.profile===profile&&e.language===language&&typeof e.file==='string'&&/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(e.file)){try{const b=await fs.readFile(path.join(root,e.file));if(createHash('sha256').update(b).digest('hex')===e.sha256)continue;}catch{}}pending.push([key,text]);}
if(!pending.length){console.log(JSON.stringify({provider,generated:0,available:Object.keys(manifest.entries).length,profile}));process.exit(0);}
const speech=createLaraSpeech(language);
async function pcm(text){for(let attempt=0;attempt<3;attempt++){try{return await speech.pcm(text);}catch(e){const transient=/^Lara speech (?:timeout; received|connection failed;|closed early;)/.test(e.message)||['TimeoutError','AbortError'].includes(e.name);if(!transient||attempt===2)throw e;await new Promise(resolve=>setTimeout(resolve,(attempt+1)*2000));}}}
function wav(data){const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+data.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(16000,24);h.writeUInt32LE(32000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);return Buffer.concat([h,data]);}
let index=0,completed=0,halt=false;const temp=await fs.mkdtemp(path.join(os.tmpdir(),'sona-english-lara-'));
try{
 const outcomes=await Promise.allSettled(Array.from({length:Math.min(1,pending.length)},async()=>{try{while(!halt&&index<pending.length){const [key,text]=pending[index++];const spokenText=/[.!?][”\"’']?$/.test(text.trim())?text.trim():text.trim()+'.';const raw=await pcm(spokenText),hash=createHash('sha256').update(language+':'+profile+':'+key).digest('hex').slice(0,20),file='en-gb-lara-'+hash+'.m4a',input=path.join(temp,hash+'.wav');await fs.writeFile(input,wav(raw));await promisify(execFile)('/usr/bin/afconvert',[input,path.join(out,file),'-f','m4af','-d','aac','-b','48000']);await fs.unlink(input);const bytes=await fs.readFile(path.join(out,file));manifest.entries[key]={provider,voice,profile,language,file:'audio/'+file,text,spokenText,source:'https://app.laratranslate.com/translate',generatedAt:new Date().toISOString(),seconds:raw.length/32000,sha256:createHash('sha256').update(bytes).digest('hex')};completed++;manifest.status='partial';await fs.writeFile(target+'.tmp',JSON.stringify(manifest,null,2)+'\n');await fs.rename(target+'.tmp',target);if(completed%10===0)console.log(JSON.stringify({generated:completed,total:pending.length}));}}catch(e){halt=true;throw e;}}));
 const failed=outcomes.find(x=>x.status==='rejected');if(failed)throw failed.reason;
}finally{
 speech.close();
 manifest.status=completed===pending.length?'ready':'partial';manifest.updatedAt=new Date().toISOString();const file=target+'.tmp';await fs.writeFile(file,JSON.stringify(manifest,null,2)+'\n');await fs.rename(file,target);await fs.rm(temp,{recursive:true,force:true});
}
console.log(JSON.stringify({provider,generated:completed,available:Object.keys(manifest.entries).length,profile,status:manifest.status}));
