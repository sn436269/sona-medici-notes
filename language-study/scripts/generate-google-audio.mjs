/* Cache Lara's original en-GB pronunciation. Signed URLs stay in memory only. */
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
const language='en-GB',voice='lara-en-GB',profile='lara-gb-v1',provider='Lara Translate';
const out=path.join(root,'audio'),target=path.join(root,'assets/english-coach/google/audio.json');
await fs.mkdir(out,{recursive:true});
let old={entries:{}};try{old=JSON.parse(await fs.readFile(target,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
const manifest={version:1,provider,voice,profile,language,entries:old.entries||{}};
const data=JSON.parse(await fs.readFile(path.join(root,'assets/english-coach/google/data.json'),'utf8'));
const texts=new Map([...data.words,...data.sentences].filter(w=>!w.audioBlocked&&!w.audioKey&&(!w.language||w.language==='en')).map(w=>[norm(w.en),w.en]));
const pending=[];
for(const [key,text]of texts){const e=manifest.entries[key];if(e?.provider===provider&&e.profile===profile&&e.language===language&&typeof e.file==='string'&&/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(e.file)){try{const b=await fs.readFile(path.join(root,e.file));if(createHash('sha256').update(b).digest('hex')===e.sha256)continue;}catch{}}pending.push([key,text]);}
if(!pending.length){console.log(JSON.stringify({provider,generated:0,available:Object.keys(manifest.entries).length,profile}));process.exit(0);}
let signedUrl=null,urlAt=0,urlPromise=null;
async function serviceUrl(){
 if(signedUrl&&Date.now()-urlAt<600000)return signedUrl;
 if(!urlPromise)urlPromise=(async()=>{const r=await fetch('https://webapi.laratranslate.com/users/wss',{headers:{'X-Lara-Client':'Webapp','Content-Type':'application/json'},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('Lara English entry HTTP '+r.status+'; stopped without bypassing restrictions.');const d=await r.json();if(typeof d?.content?.url!=='string')throw Error('Lara speech interface changed');signedUrl=d.content.url;urlAt=Date.now();return signedUrl;})();
 try{return await urlPromise;}finally{urlPromise=null;}
}
async function pcm(text){const url=await serviceUrl();return new Promise((resolve,reject)=>{
 const ws=new WebSocket(url),chunks=[];ws.binaryType='arraybuffer';let done=false;
 const finish=(e)=>{if(done)return;done=true;clearTimeout(timer);ws.close();if(e)reject(e);else{const b=Buffer.concat(chunks);if(b.length<3200||b.length%2)reject(Error('Lara returned incomplete English audio'));else resolve(b);}};
 const timer=setTimeout(()=>finish(Error('Lara English speech timeout')),75000);
 ws.onopen=()=>ws.send(JSON.stringify({type:'tts',text,language,action:'start'}));
 ws.onerror=()=>finish(Error('Lara English speech connection failed'));
 ws.onmessage=e=>{if(typeof e.data!=='string'){chunks.push(Buffer.from(e.data));return;}let m;try{m=JSON.parse(e.data);}catch{return;}if(m.error){finish(Error('Lara English speech rejected the request; stopped.'));return;}if(m.type==='tts'&&m.status==='completed')finish();};
 ws.onclose=()=>{if(!done)finish(Error('Lara English speech closed early'));};
 });}
function wav(data){const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+data.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(16000,24);h.writeUInt32LE(32000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);return Buffer.concat([h,data]);}
let persist=Promise.resolve();function checkpoint(){const snapshot=JSON.stringify(manifest,null,2)+'\n';persist=persist.then(()=>fs.writeFile(target+'.tmp',snapshot)).then(()=>fs.rename(target+'.tmp',target));return persist;}
let index=0,completed=0,halt=false;const temp=await fs.mkdtemp(path.join(os.tmpdir(),'sona-english-lara-'));
try{
 const outcomes=await Promise.allSettled(Array.from({length:Math.min(4,pending.length)},async()=>{try{while(!halt&&index<pending.length){const [key,text]=pending[index++];const spokenText=/[.!?][”\"’']?$/.test(text.trim())?text.trim():text.trim()+'.';const raw=await pcm(spokenText),hash=createHash('sha256').update('google:'+language+':'+profile+':'+key).digest('hex').slice(0,20),file='en-gb-lara-'+hash+'.m4a',input=path.join(temp,hash+'.wav');await fs.writeFile(input,wav(raw));await promisify(execFile)('/usr/bin/afconvert',[input,path.join(out,file),'-f','m4af','-d','aac','-b','48000']);await fs.unlink(input);const bytes=await fs.readFile(path.join(out,file));manifest.entries[key]={provider,voice,profile,language,file:'audio/'+file,text,spokenText,source:'https://app.laratranslate.com/translate',generatedAt:new Date().toISOString(),seconds:raw.length/32000,sha256:createHash('sha256').update(bytes).digest('hex')};completed++;await checkpoint();if(completed%25===0)console.log(JSON.stringify({generated:completed,total:pending.length}));}}catch(e){halt=true;throw e;}}));
 const failed=outcomes.find(x=>x.status==='rejected');if(failed)throw failed.reason;
}finally{
 manifest.status=completed===pending.length?'ready':'partial';manifest.updatedAt=new Date().toISOString();const file=target+'.tmp';await fs.writeFile(file,JSON.stringify(manifest,null,2)+'\n');await fs.rename(file,target);await fs.rm(temp,{recursive:true,force:true});
}
console.log(JSON.stringify({provider,generated:completed,available:Object.keys(manifest.entries).length,profile,status:manifest.status}));
