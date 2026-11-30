import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url))),base='assets/english-coach/oxford/';
const files=['index.html','game.html','verbs.html','oxford.mjs','game.mjs','game-core.mjs','schedule.mjs','verbs.mjs','words.json','reading.json','verbs.json','audio.json','verbs-audio.json','offline.mjs','manifest.webmanifest','oxford.css'].map(file=>base+file);
files.push('assets/rose.svg');
for(const name of ['audio.json','verbs-audio.json']){const manifest=JSON.parse(await fs.readFile(path.join(root,base+name),'utf8'));if(manifest.status!=='ready')throw Error('Oxford audio is incomplete');for(const entry of Object.values(manifest.entries)){if(!/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file))throw Error('Unexpected audio path');const bytes=await fs.readFile(path.join(root,entry.file));if(createHash('sha256').update(bytes).digest('hex')!==entry.sha256)throw Error('Audio hash mismatch');files.push(entry.file);}}
const unique=[...new Set(files)].sort(),hash=createHash('sha256');let bytes=0;for(const file of unique){const b=await fs.readFile(path.join(root,file));hash.update(file).update(b);bytes+=b.length;}const version=hash.digest('hex').slice(0,16);
const urls=unique.map(file=>path.posix.relative(base,file));
const source=`const CACHE='sona-oxford-${version}';
const FILES=${JSON.stringify(urls)};
const ROOT=new URL('./',self.location.href);
function canonical(value){const url=new URL(value,self.location.href);url.search='';url.hash='';if(url.pathname===ROOT.pathname)url.pathname+='index.html';return url.href;}
const KEYS=FILES.map(file=>canonical(new URL(file,ROOT).href)),ALLOWED=new Set(KEYS);
async function announce(data){for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))if(client.url.startsWith(ROOT.href))client.postMessage(data);}
self.addEventListener('install',event=>event.waitUntil((async()=>{try{const cache=await caches.open(CACHE);let next=0,done=0;const outcomes=await Promise.allSettled(Array.from({length:3},async()=>{while(next<KEYS.length){const key=KEYS[next++];const response=await fetch(key,{cache:'reload',signal:AbortSignal.timeout(45000)});if(!response.ok)throw Error('Offline asset unavailable');await cache.put(key,response);done++;if(done%5===0||done===KEYS.length)await announce({type:'OXFORD_OFFLINE_PROGRESS',done,total:KEYS.length});}}));if(outcomes.some(r=>r.status==='rejected'))throw Error('Offline installation incomplete');await self.skipWaiting();}catch(error){await caches.delete(CACHE);await announce({type:'OXFORD_OFFLINE_ERROR'});throw error;}})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('sona-oxford-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();await announce({type:'OXFORD_OFFLINE_READY'});})()));
self.addEventListener('message',event=>{if(event.data?.type==='OXFORD_OFFLINE_STATUS')event.waitUntil((async()=>{const cache=await caches.open(CACHE);const stored=await cache.keys();event.source?.postMessage({type:stored.length===KEYS.length?'OXFORD_OFFLINE_READY':'OXFORD_OFFLINE_ERROR',done:stored.length,total:KEYS.length});})());});
async function rangeResponse(request,response){const range=request.headers.get('range');if(!range)return response;const match=/^bytes=(\\d*)-(\\d*)$/.exec(range);if(!match)return response;const bytes=await response.arrayBuffer(),size=bytes.byteLength;let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2])),end=match[1]?(match[2]?Math.min(Number(match[2]),size-1):size-1):size-1;if(start>=size||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});const headers=new Headers(response.headers);headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);headers.set('Content-Length',String(end-start+1));headers.set('Accept-Ranges','bytes');return new Response(bytes.slice(start,end+1),{status:206,headers});}
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const key=canonical(event.request.url);if(!ALLOWED.has(key))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(key);if(cached)return rangeResponse(event.request,cached);return fetch(event.request);})());});
`;
await fs.writeFile(path.join(root,base+'sw.js'),source);console.log(JSON.stringify({version,files:unique.length,bytes,megabytes:(bytes/1024/1024).toFixed(1)}));
