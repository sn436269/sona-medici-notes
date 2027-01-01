// Lara's one-utterance WebSocket protocol. Signed URLs never leave memory.
export function createLaraSpeech(language){
 let signedUrl=null,urlAt=0,active=null,closed=false;
 async function serviceURL(){
  if(closed)throw Error('Lara speech client closed');
  if(signedUrl&&Date.now()-urlAt<60000)return signedUrl;
  const response=await fetch('https://webapi.laratranslate.com/users/wss',{headers:{'X-Lara-Client':'Webapp','Content-Type':'application/json'},signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Lara speech entry HTTP '+response.status+'; stopped.');
  const data=await response.json();if(typeof data?.content?.url!=='string')throw Error('Lara speech interface changed; stopped.');
  signedUrl=data.content.url;urlAt=Date.now();return signedUrl;
 }
 return {
  async pcm(text){
   if(active)throw Error('Only one Lara utterance at a time');const url=await serviceURL();
   return new Promise((resolve,reject)=>{
    const ws=new WebSocket(url),chunks=[],statuses=[];ws.binaryType='arraybuffer';let done=false;
    const finish=(error,bytes)=>{if(done)return;done=true;clearTimeout(timer);active=null;ws.close();if(error){if(/^Lara speech (?:timeout; received|connection failed;|closed early;)/.test(error.message)){signedUrl=null;urlAt=0;}reject(error);}else resolve(bytes);};
    active=()=>finish(Error('Lara speech cancelled'));
    const timer=setTimeout(()=>{const bytes=chunks.reduce((sum,b)=>sum+b.length,0);finish(Error('Lara speech timeout; received '+bytes+' audio bytes; states '+statuses.join(',')+'; stopped.'));},75000);
    ws.onopen=()=>ws.send(JSON.stringify({type:'tts',text,language,action:'start'}));
    ws.onerror=()=>finish(Error('Lara speech connection failed; stopped.'));
    ws.onclose=()=>{if(!done)finish(Error('Lara speech closed early; stopped.'));};
    ws.onmessage=event=>{
     if(typeof event.data!=='string'){chunks.push(Buffer.from(event.data));return;}
     let m;try{m=JSON.parse(event.data);}catch{return;}
     if(m.error){const detail=(typeof m.error==='string'?m.error:JSON.stringify(m.error)).replace(/https?:\/\/\S+/g,'[URL]').replace(/[A-Za-z0-9_=-]{32,}/g,'[redacted]').replace(/[\w.+-]+@[\w.-]+/g,'[email]').slice(0,500);finish(Error('Lara speech rejected the request; stopped. Detail: '+detail));return;}
     if(statuses.length<8&&/^[a-z_-]{1,24}$/i.test(m.type||'')&&/^[a-z_-]{1,24}$/i.test(m.status||''))statuses.push(m.type+':'+m.status);
     if(m.type==='tts'&&m.status==='completed'){const bytes=Buffer.concat(chunks);finish(bytes.length<3200||bytes.length%2?Error('Lara speech audio incomplete; stopped.'):null,bytes);}
    };
   });
  },
  close(){closed=true;active?.();signedUrl=null;}
 };
}
