import argparse, json, pathlib, subprocess, hashlib, tempfile
import numpy as np
import soundfile as sf
import onnxruntime as ort
from kokoro_onnx import Kokoro
# Usage: uv run --with kokoro-onnx==0.6.1 --with soundfile python scripts/render-ielts-listening.py --model /path/to/kokoro-v1.0.onnx --voices /path/to/voices-v1.0.bin
# Official model / voice assets from kokoro-onnx releases model-files-v1.1; Apache-2.0 Kokoro model.
parser=argparse.ArgumentParser()
parser.add_argument('--model',type=pathlib.Path,required=True)
parser.add_argument('--voices',type=pathlib.Path,required=True)
args=parser.parse_args()
repo=pathlib.Path(__file__).resolve().parent.parent
root=pathlib.Path(tempfile.mkdtemp(prefix='elofocus-listening-'))
cues=subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e', 'import {IELTS_LISTENING_DRILLS as d} from "./src/data/ieltsPractice.ts"; console.log(JSON.stringify(d.map(({id,part,transcriptCues})=>({id,part,transcriptCues}))))'],cwd=repo,text=True)
opts=ort.SessionOptions()
opts.intra_op_num_threads=2
opts.inter_op_num_threads=1
sess=ort.InferenceSession(str(args.model.resolve()),sess_options=opts,providers=['CPUExecutionProvider'])
k=Kokoro.from_session(sess,str(args.voices.resolve()))
voices={'Coordinator':('bf_emma','en-gb',.99),'Caller':('bm_george','en-gb',1.02),'Park Guide':('bf_isabella','en-gb',.98),'Maya':('af_heart','en-us',1.02),'Ken':('bm_george','en-gb',1.0),'Lecturer':('am_michael','en-us',.96)}
out=repo/'public'/'ielts-listening';out.mkdir(parents=True,exist_ok=True)
manifest=[]
for drill in json.loads(cues):
    parts=[np.zeros(6000,dtype=np.float32)]
    cueinfo=[]
    for cue in drill['transcriptCues']:
        speaker=cue['speaker']
        voice,lang,speed=voices[speaker]
        t=cue['line'].replace('£65','sixty-five pounds').replace('£52','fifty-two pounds').replace('£58','fifty-eight pounds').replace('200','two hundred').replace('15 deeper','fifteen deeper').replace('Dr. Patel','Doctor Patel')
        # Punctuation shapes natural phrasing; spoken words and answers preserved.
        samples,sr=k.create(t,voice=voice,lang=lang,speed=speed)
        assert sr==24000 and len(samples)>sr and np.isfinite(samples).all()
        peak=np.max(np.abs(samples)); samples=(samples/max(peak,1e-5))*.80
        n=min(240,len(samples)//4)
        samples[:n]*=np.linspace(0,1,n); samples[-n:]*=np.linspace(1,0,n)
        start=sum(len(p) for p in parts)/sr
        cueinfo.append({'speaker':speaker,'voice':voice,'accent':lang,'text':cue['line'],'spokenText':t,'start':round(start,3),'end':round(start+len(samples)/sr,3)})
        parts.extend([samples,np.zeros(int(sr*(.44 if drill['part'] in (1,3) else .34)),dtype=np.float32)])
        print(drill['id'],speaker,round(len(samples)/sr,2),flush=True)
    audio=np.concatenate(parts)
    wav=root/(drill['id']+'.wav');sf.write(wav,audio,24000)
    mp3=out/(drill['id']+'-v1.mp3')
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),'-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-ac','1','-codec:a','libmp3lame','-b:a','64k',str(mp3)],check=True)
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-i',str(mp3),'-f','null','-'],check=True)
    manifest.append({'id':drill['id'],'file':mp3.name,'durationSeconds':round(len(audio)/sr,2),'sha256':hashlib.sha256(mp3.read_bytes()).hexdigest(),'cues':cueinfo})
    print('Finished',mp3,mp3.stat().st_size,flush=True)
(repo/'docs'/'ielts-listening-recordings.json').write_text(json.dumps({'model':'Kokoro-82M v1.0 via kokoro-onnx','recordings':manifest},ensure_ascii=False,indent=2)+'\n')
