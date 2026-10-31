"""挙手アンケート：カメラに写った人の挙手をAIで数え、ブラウザに棒グラフで出す。

使い方（Windows の発表用パソコンで）:
  pip install mediapipe opencv-python pygrabber pillow
  python hand_vote.py                  # iPad（Camo などのアプリ、Wi-Fi 接続）のカメラを自動で選ぶ
  python hand_vote.py --list           # つながっているカメラの一覧を出す
  python hand_vote.py --camera 1       # カメラを番号で選ぶ
  python hand_vote.py --check          # リハーサル用：AIが見つけた人と挙がった手に印を付けて映す
  python hand_vote.py --demo           # カメラなしで画面だけ試す
ブラウザで http://localhost:8765/?q=1 を全画面で開く。
グリフィーの窓：http://localhost:8765/grippy を小さな窓で開き、常に手前に表示する。
画面で 1〜4 キー：その番号を数える ／ ↑↓：直前の数を手で直す ／ R：やり直し

映像は保存しない。解析はこのパソコンの中だけで行う。
"""
import argparse, json, os, random, statistics, threading, time, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task'
MODEL = os.path.join(HERE, 'pose_landmarker_lite.task')
COUNT_SECONDS = 3.0  # 1つの番号を数える時間

state = {'live': 0, 'people': 0, 'counting': None, 'until': 0, 'samples': []}
results = {}            # アンケートの番号 → [1番の人数, 2番, 3番, 4番]
grippy = {'id': 0, 'text': ''}  # 司令塔からグリフィーに言わせる言葉
CONF = {'print_cmd': '', 'forward_url': '', 'port': 8765}
FONT_PATHS = ['C:/Windows/Fonts/meiryo.ttc', 'C:/Windows/Fonts/YuGothB.ttc', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc']


def font(size):
    from PIL import ImageFont
    for f in FONT_PATHS:
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def result_image(q):
    """アンケート結果を、印刷用の1枚（A4横）の画像にする"""
    from PIL import Image, ImageDraw
    qs = json.load(open(os.path.join(HERE, 'questions.json'), encoding='utf-8'))
    title, opts = qs[q]['title'], qs[q]['options']
    counts = results.get(q, [0, 0, 0, 0])
    W, H = 3508, 2480
    im = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(im)
    d.text((200, 180), title, font=font(110), fill=(24, 36, 44))
    d.text((200, 340), time.strftime('%Y年%m月%d日　講師研修　（AIがカメラで集計）'), font=font(60), fill=(93, 107, 117))
    mx = max(1, max(counts)); total = sum(counts)
    for i, (o, c) in enumerate(zip(opts, counts)):
        y = 620 + i * 420
        d.ellipse((200, y, 400, y + 200), fill=(31, 138, 122)); d.text((300, y + 100), str(i + 1), font=font(110), fill='white', anchor='mm')
        d.text((470, y + 100), o, font=font(90), fill=(24, 36, 44), anchor='lm')
        d.rounded_rectangle((1500, y + 30, 3000, y + 170), 30, fill=(232, 236, 238))
        if c:
            d.rounded_rectangle((1500, y + 30, 1500 + int(1500 * c / mx), y + 170), 30, fill=(31, 138, 122))
        d.text((3300, y + 100), f'{c}人', font=font(110), fill=(24, 36, 44), anchor='rm')
    d.text((200, H - 160), f'合計 {total}人', font=font(70), fill=(93, 107, 117))
    path = os.path.join(HERE, f'アンケート結果_{q}.png'); im.save(path)
    return path


def switch_window(to):
    """Windows で、PowerPoint か集計画面を前に出す"""
    import subprocess
    if os.name != 'nt':
        raise RuntimeError('画面の切り替えは Windows でだけ使えます')
    title = 'PowerPoint' if to == 'slides' else '挙手アンケート'
    ps = f"$w=New-Object -ComObject WScript.Shell; if(-not $w.AppActivate('{title}')){{ exit 1 }}"
    r = subprocess.run(['powershell', '-NoProfile', '-Command', ps], capture_output=True)
    if r.returncode != 0 and to == 'vote':
        # 集計画面がまだ開いていなければ、全画面で開く
        subprocess.Popen(['cmd', '/c', 'start', 'msedge', '--kiosk', f'http://localhost:{CONF["port"]}/?q=1', '--edge-kiosk-type=fullscreen'])
    elif r.returncode != 0:
        raise RuntimeError('PowerPoint の画面が見つかりません')


def print_file(path):
    """印刷する。--print-cmd があればそれを使い（{file} がファイルの場所）、なければ Windows の標準の印刷"""
    import subprocess
    if CONF['print_cmd']:
        subprocess.run(CONF['print_cmd'].replace('{file}', path), shell=True, check=True)
        return '指定した方法で印刷'
    if os.name == 'nt':
        os.startfile(path, 'print')
        return 'いつものプリンター'
    raise RuntimeError('印刷の方法が設定されていません（--print-cmd）')
lock = threading.Lock()


def raised_hands(landmarks_list):
    """手首が肩より十分上にある人を数える"""
    n = 0
    for lm in landmarks_list:
        ls, rs, lw, rw = lm[11], lm[12], lm[15], lm[16]
        width = abs(ls.x - rs.x) or 0.05
        up = lambda w, s: w.visibility > 0.4 and w.y < s.y - 0.6 * width
        if up(lw, ls) or up(rw, rs):
            n += 1
    return n


IPAD_WORDS = ('camo', 'ipad', 'droidcam', 'epoccam', 'iriun', 'reincubate')


def camera_names():
    """Windows のカメラの名前を、番号の順に返す（取れなければ空）"""
    try:
        from pygrabber.dshow_graph import FilterGraph
        return FilterGraph().get_input_devices()
    except Exception:
        return []


def choose_camera(src, names):
    """'auto' のとき、名前に iPad 用アプリの名前を含むカメラを選ぶ。なければ外付け（1番）、それもなければ0番"""
    if src != 'auto':
        return int(src) if str(src).isdigit() else src
    for i, n in enumerate(names):
        if any(w in n.lower() for w in IPAD_WORDS):
            return i
    return 1 if len(names) > 1 else 0


def open_camera(cv2, cam):
    if isinstance(cam, int) and os.name == 'nt':
        return cv2.VideoCapture(cam, cv2.CAP_DSHOW)
    return cv2.VideoCapture(cam)


def draw_check(cv2, frame, landmarks_list, raised, people):
    """リハーサル用の印：見つけた人は水色、手が挙がっている人は黄色"""
    h, w = frame.shape[:2]
    for lm in landmarks_list:
        ls, rs, lw, rw = lm[11], lm[12], lm[15], lm[16]
        width = abs(ls.x - rs.x) or 0.05
        up = (lw.visibility > 0.4 and lw.y < ls.y - 0.6 * width) or (rw.visibility > 0.4 and rw.y < rs.y - 0.6 * width)
        color = (0, 200, 255) if up else (200, 220, 120)
        xs = [p.x for p in lm if p.visibility > 0.3] or [ls.x]
        ys = [p.y for p in lm if p.visibility > 0.3] or [ls.y]
        cv2.rectangle(frame, (int(min(xs) * w), int(min(ys) * h)), (int(max(xs) * w), int(max(ys) * h)), color, 3)
        for p in (lw, rw):
            if p.visibility > 0.4:
                cv2.circle(frame, (int(p.x * w), int(p.y * h)), 9, color, -1)
    label = f'写っている人：{people}人　手を挙げている人：{raised}人　（Escキーで終了）'
    try:
        from PIL import Image, ImageDraw, ImageFont
        import numpy as np
        font = ImageFont.truetype('C:/Windows/Fonts/meiryo.ttc', 28)
        im = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        d = ImageDraw.Draw(im)
        d.rectangle((0, 0, w, 50), fill=(24, 36, 44))
        d.text((16, 8), label, font=font, fill=(255, 255, 255))
        return cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
    except Exception:
        cv2.putText(frame, f'{people} / {raised}', (16, 40), cv2.FONT_HERSHEY_SIMPLEX, 1.2, (255, 255, 255), 3)
        return frame


def camera_loop(src, check=False):
    import cv2
    import mediapipe as mp
    if not os.path.exists(MODEL):
        print('姿勢を読み取るAIのモデルを取得しています…')
        urllib.request.urlretrieve(MODEL_URL, MODEL)
    opts = mp.tasks.vision.PoseLandmarkerOptions(
        base_options=mp.tasks.BaseOptions(model_asset_path=MODEL),
        running_mode=mp.tasks.vision.RunningMode.VIDEO, num_poses=40,
        min_pose_detection_confidence=0.4, min_pose_presence_confidence=0.4)
    det = mp.tasks.vision.PoseLandmarker.create_from_options(opts)
    names = camera_names()
    cam = choose_camera(src, names)
    print('使うカメラ：', f'{cam}番 {names[cam]}' if isinstance(cam, int) and cam < len(names) else cam)
    cap = open_camera(cv2, cam)
    t0 = time.time()
    while True:
        ok, frame = cap.read()
        if not ok:
            time.sleep(0.5); cap.release(); cap = open_camera(cv2, cam); continue
        img = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        res = det.detect_for_video(img, int((time.time() - t0) * 1000))
        n, people = raised_hands(res.pose_landmarks), len(res.pose_landmarks)
        update(n, people)
        if check:
            cv2.imshow('挙手アンケート リハーサル', draw_check(cv2, frame, res.pose_landmarks, n, people))
            if cv2.waitKey(1) == 27:
                os._exit(0)


def demo_loop():
    while True:
        with lock:
            target = {1: 9, 2: 5, 3: 12, 4: 4}.get(state['counting'], 0)
        update(max(0, target + random.choice([-1, 0, 0, 1])), 24)
        time.sleep(0.1)


def update(n, people):
    with lock:
        state['live'], state['people'] = n, people
        if state['counting'] and time.time() < state['until']:
            state['samples'].append(n)


class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def send(self, body, ctype='application/json'):
        b = body.encode('utf-8') if isinstance(body, str) else body
        self.send_response(200); self.send_header('Content-Type', ctype + '; charset=utf-8'); self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(b)

    def do_GET(self):
        p = self.path.split('?')[0]
        if p in ('/', '/index.html'):
            return self.send(open(os.path.join(HERE, 'vote.html'), encoding='utf-8').read(), 'text/html')
        if p == '/grippy':
            return self.send(open(os.path.join(HERE, 'grippy.html'), encoding='utf-8').read(), 'text/html')
        if p == '/grippy/state':
            return self.send(json.dumps(grippy))
        if p == '/switch':
            try:
                switch_window('slides' if 'to=slides' in self.path else 'vote')
                return self.send('{"ok": true}')
            except Exception as e:
                return self.send(json.dumps({'ok': False, 'error': str(e)}))
        if p in ('/say', '/save', '/print', '/result.png', '/forward'):
            from urllib.parse import parse_qs
            qs = {k: v[0] for k, v in parse_qs(self.path.split('?', 1)[1] if '?' in self.path else '').items()}
            if p == '/say':  # 司令塔がグリフィーに言わせる： /say?text=…
                grippy.update(id=grippy['id'] + 1, text=qs.get('text', ''))
                return self.send('{"ok": true}')
            if p == '/save':  # 集計画面から結果を受け取る： /save?q=1&c=9,5,12,4
                results[qs.get('q', '1')] = [int(x) for x in qs.get('c', '0,0,0,0').split(',')]
                results['last'] = qs.get('q', '1')
                return self.send('{"ok": true}')
            q = qs.get('q') or results.get('last', '1')
            if p == '/result.png':
                return self.send(open(result_image(q), 'rb').read(), 'image/png')
            if p == '/print':
                try:
                    how = print_file(result_image(q))
                    return self.send(json.dumps({'ok': True, 'printer': how}))
                except Exception as e:
                    return self.send(json.dumps({'ok': False, 'error': str(e)}))
            if p == '/forward':  # 司令塔の受け口へ渡す
                if not CONF['forward_url']:
                    return self.send(json.dumps({'ok': False, 'error': '司令塔の受け口が設定されていません（--forward-url）'}))
                try:
                    body = json.dumps({'text': qs.get('text', ''), 'from': 'グリフィー'}).encode('utf-8')
                    req = urllib.request.Request(CONF['forward_url'], data=body, headers={'Content-Type': 'application/json'})
                    urllib.request.urlopen(req, timeout=10).read()
                    return self.send('{"ok": true}')
                except Exception as e:
                    return self.send(json.dumps({'ok': False, 'error': str(e)}))
        if p == '/questions.json':
            return self.send(open(os.path.join(HERE, 'questions.json'), encoding='utf-8').read())
        if p.startswith('/start/'):
            k = int(p.rsplit('/', 1)[1])
            with lock:
                state.update(counting=k, until=time.time() + COUNT_SECONDS, samples=[])
            return self.send('{}')
        if p == '/state':
            with lock:
                done = state['counting'] and time.time() >= state['until']
                result = round(statistics.median(state['samples'])) if done and state['samples'] else None
                out = {'live': state['live'], 'people': state['people'], 'counting': state['counting'],
                       'left': max(0, state['until'] - time.time()), 'result': result}
            return self.send(json.dumps(out))
        self.send_response(404); self.end_headers()


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--camera', default='auto')
    ap.add_argument('--list', action='store_true')
    ap.add_argument('--check', action='store_true')
    ap.add_argument('--demo', action='store_true')
    ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--print-cmd', default='', help='印刷の方法。{file} が画像の場所に置きかわる')
    ap.add_argument('--forward-url', default='', help='グリフィーが司令塔に指示を渡す受け口のURL')
    a = ap.parse_args()
    CONF.update(print_cmd=a.print_cmd, forward_url=a.forward_url, port=a.port)
    if a.list:
        names = camera_names()
        print('\n'.join(f'{i}番：{n}' for i, n in enumerate(names)) or 'カメラの名前を取得できませんでした（pip install pygrabber）')
        raise SystemExit
    server = ThreadingHTTPServer(('127.0.0.1', a.port), H)
    print(f'http://localhost:{a.port}/?q=1 をブラウザで開いてください')
    if a.check and not a.demo:
        # 確認画面のウィンドウは、画面を扱う都合でメインの流れで動かす
        threading.Thread(target=server.serve_forever, daemon=True).start()
        camera_loop(a.camera, True)
    else:
        threading.Thread(target=demo_loop if a.demo else camera_loop, args=() if a.demo else (a.camera,), daemon=True).start()
        server.serve_forever()
