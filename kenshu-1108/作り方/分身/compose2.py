# 5年後の映像を右に、分身の竹澤さん（2本）を左に並べ、話の区切りを場面の始まりに合わせる
import subprocess, sys
BG = '../video/final_07_future5.mp4'; OUT = sys.argv[1] if len(sys.argv) > 1 else 'future5_with_avatar.mp4'
TOTAL = 91.7
# (入力, 切り出し 始め, 終わり, 5年後の映像で流し始める時刻)  入力 1=1本目、2=2本目（字幕をぼかした版）
SEG = [(1, 0.0, 3.9, 0.5), (1, 3.9, 11.35, 4.4), (1, 11.35, 19.1, 15.6), (1, 19.1, 24.75, 25.4), (1, 24.75, 29.06, 35.4),
       (2, 0.0, 5.3, 48.0), (2, 5.3, 8.7, 59.2), (2, 8.7, 13.3, 67.6), (2, 13.3, 17.92, 77.4)]
fl = '[2:v]split=4[s2a][s2b][s2c][s2d];[2:a]asplit=4[t2a][t2b][t2c][t2d];'
fl += '[1:v]split=5[s1a][s1b][s1c][s1d][s1e];[1:a]asplit=5[t1a][t1b][t1c][t1d][t1e];'
vin = {1: iter(['s1a', 's1b', 's1c', 's1d', 's1e']), 2: iter(['s2a', 's2b', 's2c', 's2d'])}
ain = {1: iter(['t1a', 't1b', 't1c', 't1d', 't1e']), 2: iter(['t2a', 't2b', 't2c', 't2d'])}
names = []
for i, (src, s, e, at) in enumerate(SEG):
    nxt = SEG[i + 1][3] if i + 1 < len(SEG) else TOTAL
    gap = round(nxt - (at + (e - s)), 3)
    lead = f'tpad=start_mode=clone:start_duration={at},' if i == 0 else ''
    alead = f'adelay={int(at*1000)},' if i == 0 else ''
    fl += f'[{next(vin[src])}]trim={s}:{e},setpts=PTS-STARTPTS,fps=24,{lead}tpad=stop_mode=clone:stop_duration={gap}[v{i}];'
    fl += f'[{next(ain[src])}]atrim={s}:{e},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,{alead}apad=pad_dur={gap}[a{i}];'
    names.append(f'[v{i}][a{i}]')
font = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
fl += (''.join(names) + f'concat=n={len(SEG)}:v=1:a=1[av][aa];'
       '[av]crop=640:1280:40:0,scale=360:720,setsar=1[avs];[0:v]scale=1480:833[bgs];'
       f'color=c=0x18242c:s=1920x1080:r=24:d={TOTAL}[canvas];[canvas][bgs]overlay=420:124[c1];[c1][avs]overlay=30:180:shortest=0[c2];'
       f"[c2]drawbox=x=28:y=178:w=364:h=724:color=0x7fe0cf@1:t=3,drawtext=fontfile={font}:text='竹澤の分身（AI）':fontcolor=0x7fe0cf:fontsize=34:x=30+(360-text_w)/2:y=925[v];"
       '[0:a]volume=0.35[b];[aa]volume=1.3[n];[b][n]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.7,volume=0.9[a]')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', BG, '-i', 'avatar1.mp4', '-i', 'avatar2.mp4', '-filter_complex', fl, '-map', '[v]', '-map', '[a]', '-t', str(TOTAL),
                '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT], check=True)
print('done', OUT)
