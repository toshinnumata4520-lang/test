# 映像のスライドに「スライドが始まったら自動で再生」の設定を入れる
import json, re, shutil, subprocess, sys, zipfile, os

src = sys.argv[1]
vids = json.load(open(os.path.join(os.path.dirname(src), 'videos.json')))
vdir = os.path.join(os.path.dirname(src), '..', 'video')

def dur_ms(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(vdir, f)], capture_output=True, text=True).stdout
    return int(float(out) * 1000)

TIMING = ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
  '<p:par><p:cTn id="2" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
  '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
  '<p:par><p:cTn id="4" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
  '<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="5" dur="{dur}" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:cmd>'
  '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
  '<p:video><p:cMediaNode vol="80000"><p:cTn id="6" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn>'
  '<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cMediaNode></p:video>'
  '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')

tmp = src + '.tmp'
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
    targets = {f'ppt/slides/slide{v["index"]}.xml': v['file'] for v in vids}
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename in targets:
            x = data.decode('utf-8')
            m = re.search(r'<p:pic>.*?<p:cNvPr id="(\d+)".*?<a:videoFile', x, re.S)
            if not m:
                sys.exit('映像が見つからない: ' + item.filename)
            t = TIMING.format(dur=dur_ms(targets[item.filename]), spid=m.group(1))
            x = x.replace('</p:clrMapOvr>', '</p:clrMapOvr>' + t, 1) if '</p:clrMapOvr>' in x else x.replace('</p:sld>', t + '</p:sld>')
            data = x.encode('utf-8')
            print('自動再生:', item.filename, targets[item.filename])
        zout.writestr(item, data, compress_type=zipfile.ZIP_STORED if item.filename.endswith('.mp4') else zipfile.ZIP_DEFLATED)
shutil.move(tmp, src)
