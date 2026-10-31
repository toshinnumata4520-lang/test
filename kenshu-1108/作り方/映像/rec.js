const {chromium}=require('playwright');const {spawn}=require('child_process');const SC=Number(process.env.SC||1);const OUT=process.env.OUT||'teacher_day.mp4';
(async()=>{const FPS=24;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'anim.html?rec'));await p.evaluate(()=>window.ready);
const dur=await p.evaluate(()=>window.DURATION);
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-preset','medium','-movflags','+faststart',OUT],{stdio:['pipe','inherit','inherit']});
const N=Math.round(dur*SC*FPS);
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS/SC);const buf=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',N);})();
