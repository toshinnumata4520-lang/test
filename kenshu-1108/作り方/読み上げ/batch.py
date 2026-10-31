# 映像1本ぶんの字幕をまとめて読み上げ、無音の所で1文ずつに切り分ける
import base64, json, re, subprocess, sys, urllib.request, wave
MODEL = 'gemini-2.5-flash-preview-tts'
def tts_lines(lines, out):
    prompt = '次の文を、上から順番に、落ち着いた聞き取りやすいナレーションの声で読んでください。番号は読まないでください。文と文の間は、必ず2秒あけてください。\n' + '\n'.join(lines)
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Kore"}}}}}
    req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
    r = json.load(urllib.request.urlopen(req, timeout=300))
    pcm = base64.b64decode(r['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
def split(path, n):
    """無音（0.9秒以上）の区切りで n 個に分ける。分けた時刻の一覧を返す"""
    log = subprocess.run(['ffmpeg', '-i', path, '-af', 'silencedetect=noise=-38dB:d=0.9', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    dur = float(re.findall(r'Duration: (\d+):(\d+):([\d.]+)', log)[0][2]) + 60 * int(re.findall(r'Duration: (\d+):(\d+):', log)[0][1])
    gaps = [(s, e) for s, e in zip(st, en) if s > 0.2]
    gaps = sorted(gaps, key=lambda g: g[1] - g[0], reverse=True)[:n - 1]; gaps.sort()
    cuts, prev = [], 0.0
    for s, e in gaps: cuts.append((prev, s + 0.1)); prev = max(e - 0.1, 0)
    cuts.append((prev, dur)); return cuts if len(cuts) == n else None
caps = json.load(open('caps.json'))
for vid in sys.argv[1:]:
    L = caps[vid]; raw = f'batch_{vid}.wav'
    tts_lines([c['t'] for c in L], raw)
    cuts = split(raw, len(L))
    if not cuts: print('分けられない', vid); continue
    for i, ((a, b), c) in enumerate(zip(cuts, L)):
        f = f'v_{vid}_{i}.wav'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-ss', str(a), '-to', str(b), '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', f], check=True)
        w = wave.open(f); d = w.getnframes() / w.getframerate(); w.close(); c['f'] = f; c['d'] = round(d, 2)
        if d > c['e'] - c['s'] - 0.3: print('長すぎ', vid, i, round(d, 1), round(c['e'] - c['s'], 1))
    print(vid, '完了', [c['d'] for c in L])
json.dump(caps, open('caps.json', 'w'), ensure_ascii=False, indent=1)
