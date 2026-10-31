# 映像に読み上げを重ねる（BGMは少し小さくする）。読み上げがまだない字幕はとばす
import json, hashlib, os, subprocess, sys
V = '../video/'
FILES = {'common': 'final_00_common', 'leo': 'final_03_leo', 'agate': 'final_02_agate', 'toshin': 'final_04_toshin',
         'genesis': 'final_01_genesis', 'red': 'final_05_red', 'future': 'final_06_future', 'future2': 'final_07_future5'}
caps = json.load(open('caps.json'))
def clip(c):
    f = c.get('f')
    if f and os.path.exists(f): return f
    f = 'clip_' + hashlib.md5(c['t'].encode()).hexdigest()[:10] + '.wav'
    return f if os.path.exists(f) else None
for vid in sys.argv[1:]:
    src = V + FILES[vid] + '.mp4'; out = V + FILES[vid] + '_n.mp4'
    L = [(c, clip(c)) for c in caps[vid]]; L = [(c, f) for c, f in L if f]
    args = ['ffmpeg', '-loglevel', 'error', '-y', '-i', src] + sum([['-i', f] for _, f in L], [])
    fl = '[0:a]volume=0.4[b];'
    for i, (c, f) in enumerate(L):
        ms = int((c['s'] + 0.2) * 1000)
        fl += f'[{i+1}:a]aresample=44100,aformat=channel_layouts=mono,volume=1.1,adelay={ms}[n{i}];'
    fl += '[b]' + ''.join(f'[n{i}]' for i in range(len(L))) + f'amix=inputs={len(L)+1}:duration=first:normalize=0,alimiter=limit=0.7,volume=0.9[a]'
    subprocess.run(args + ['-filter_complex', fl, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
    print(vid, '読み上げ', len(L), '/', len(caps[vid]))
