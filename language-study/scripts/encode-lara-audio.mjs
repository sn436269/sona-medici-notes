// Encode newly received Lara PCM only. Existing audio and backup archives are never re-encoded.
import fs from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {randomUUID} from 'node:crypto';

export function encoderCommand(input, output, platform=process.platform) {
  if (platform==='darwin') return {file:'/usr/bin/afconvert', args:[input,output,'-f','m4af','-d','aac','-b','48000']};
  if (platform==='linux') return {file:'ffmpeg', args:['-nostdin','-v','error','-n','-i',input,'-map','0:a:0','-c:a','aac','-b:a','48000','-ar','16000','-ac','1','-movflags','+faststart','-f','ipod',output]};
  throw Error('Unsupported audio encoder platform: '+platform);
}

export async function encodeLaraAudio(input, output) {
  const temporary=output+'.'+randomUUID()+'.m4a';
  const command=encoderCommand(input,temporary);
  try {
    await promisify(execFile)(command.file,command.args,{timeout:60000,maxBuffer:1024*1024});
    if ((await fs.stat(temporary)).size<100) throw Error('Lara audio encoding produced an incomplete file');
    await fs.rename(temporary,output);
  } catch(error) {
    if (error.code==='ENOENT') throw Error('Audio encoder unavailable. macOS needs afconvert; Linux needs ffmpeg. Retain existing Lara audio.',{cause:error});
    throw error;
  } finally { await fs.rm(temporary,{force:true}); }
}
