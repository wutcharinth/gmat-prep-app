import argparse, json, pathlib, hashlib, subprocess, numpy as np
# Usage: python scripts/assemble-ielts-elevenlabs.py --takes /path/to/takes-dir
# takes-dir includes the approved per-turn MP3s and selections.json (key, voice, prompt, id, duration).
parser=argparse.ArgumentParser()
parser.add_argument('--takes',type=pathlib.Path,required=True)
args=parser.parse_args()
repo=pathlib.Path(__file__).resolve().parent.parent
takes=args.takes.resolve()
cues=subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e','import {IELTS_LISTENING_DRILLS as d} from "./src/data/ieltsPractice.ts"; console.log(JSON.stringify(d.map(({id,part,transcriptCues})=>({id,part,transcriptCues}))))'],cwd=repo,text=True)
items={x['key']:x for x in json.loads((takes/'selections.json').read_text())}
drills=json.loads(cues)
dest=repo/'public/ielts-listening'
voices={'Coordinator':('Alice','UK'),'Caller':('George','UK'),'Park Guide':('Daniel','UK'),'Maya':('Sarah','US'),'Ken':('Charlie','AU'),'Lecturer':('Bella','US')}
records=[]
for drill in drills:
    num=drill['part']
    keys=[f'p{num}-{i}' for i in range(3)] if num in (1,3) else [f'p{num}-0']
    sr=24000
    audio=[np.zeros(int(.25*sr),dtype=np.float32)]
    segments=[]
    for key in keys:
        data=items[key]
        p=takes/f'{key}.mp3'
        raw=subprocess.check_output(['ffmpeg','-hide_banner','-loglevel','error','-i',str(p),'-ar','24000','-ac','1','-f','f32le','pipe:1'])
        y=np.frombuffer(raw,dtype='<f4').copy()
        assert len(y)>sr and np.isfinite(y).all()
        # Avoid surprising loudness variation while keeping natural intonation.
        rms=np.sqrt(np.mean(y*y)); peak=np.max(np.abs(y)); y*=min(.12/max(rms,1e-6),.88/max(peak,1e-6))
        n=240;y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n)
        start=sum(len(a) for a in audio)/sr
        segments.append({'generationId':data['id'],'spokenText':data['prompt'],'start':round(start,3),'end':round(start+len(y)/sr,3),'voiceId':data['voice']})
        audio.extend([y,np.zeros(int(sr*.30),dtype=np.float32)])
    combined=np.concatenate(audio)
    file=dest/(drill['id']+'-v1.mp3')
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','f32le','-ar','24000','-ac','1','-i','pipe:0','-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-ac','1','-codec:a','libmp3lame','-b:a','80k',str(file)],input=combined.astype('<f4').tobytes(),check=True)
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-i',str(file),'-f','null','-'],check=True)
    cues=[]
    for idx,cue in enumerate(drill['transcriptCues']):
        name,accent=voices[cue['speaker']]
        seg=segments[idx if num in (1,3) else 0]
        cues.append({'speaker':cue['speaker'],'voice':name,'accent':accent,'text':cue['line'],'generationId':seg['generationId']})
    records.append({'id':drill['id'],'file':file.name,'durationSeconds':round(len(combined)/sr,2),'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'cues':cues,'segments':segments})
    print(file.name,file.stat().st_size,round(len(combined)/sr,2),flush=True)
(repo/'docs/ielts-listening-recordings.json').write_text(json.dumps({'model':'ElevenLabs Eleven v4','attribution':'elevenlabs.io','recordings':records},ensure_ascii=False,indent=2)+'\n')
