"""Stage 22 approved full IELTS videos without modifying GMAT release data.
Source of truth: verified delivery CSV and its SHA-256 for each original MP4.
Run before npm build; copy the generated chunk folder into dist/video after build.
"""
import argparse, csv, hashlib, json, math, re
from pathlib import Path
ap=argparse.ArgumentParser()
ap.add_argument('delivery_csv', type=Path)
ap.add_argument('media_dir', type=Path)
ap.add_argument('out_dir', type=Path)
ap.add_argument('--origin',default='')
args=ap.parse_args()
rows=list(csv.DictReader(args.delivery_csv.open()))
assert len(rows)==22 and all(row['verdict']=='PASS' for row in rows)
manifest=Path('shared/video-release.json')
release=json.loads(manifest.read_text())
gmat={k:v for k,v in release['videos'].items() if not k.startswith('ielts-')}
assert len(gmat)==22
entries={}
chunk=8*1024*1024
for row in rows:
    name=row['video']; assert re.fullmatch(r'ielts-[a-z0-9-]+-(en|th)\.full\.mp4',name)
    key=name.removesuffix('.full.mp4')
    assert key not in entries
    expected=row['sha256']; assert re.fullmatch(r'[0-9a-f]{64}',expected)
    source=args.media_dir/name; size=source.stat().st_size; count=math.ceil(size/chunk)
    out=args.out_dir/expected[:20]; out.mkdir(parents=True,exist_ok=True)
    digest=hashlib.sha256()
    with source.open('rb') as f:
        for i in range(count):
            data=f.read(min(chunk,size-i*chunk)); assert len(data)==min(chunk,size-i*chunk)
            digest.update(data); path=out/f'{i}.bin'; path.write_bytes(data)
        assert not f.read(1)
    assert digest.hexdigest()==expected, f'Hash mismatch for {name}'
    entries[key]={'sha':expected,'bytes':size,'chunks':count,'duration':float(row['duration'])}
    if args.origin: entries[key]['origin']=args.origin
    print(f'PASS {key}: {size} bytes, {count} chunks, {expected}',flush=True)
assert len(entries)==22
release['videos']={**gmat,**entries}
manifest.write_text(json.dumps(release,indent=2)+'\n')
print(f'Staged {len(entries)} tracks; GMAT {len(gmat)} unchanged.')
