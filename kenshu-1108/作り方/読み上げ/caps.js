// 各映像の字幕と、映像の中で出る時刻（秒）を書き出す
const V='../video/configs/';
const S=1.4, out={};
function load(d){delete global.window;global.window={};delete require.cache[require.resolve(V+d+'.js')];require(V+d+'.js');return window.CFG}
{const C=load('common');out.common=C.caps.map(([a,b,t])=>({s:a*S,e:b*S,t}))}
for(const d of ['leo','agate','toshin','genesis','red','future','future2']){
  const C=load(d);let tt=28;const L=[];
  C.beats.forEach(b=>{const t0=tt;tt+=b.d;if(!b.cap)return;const a=t0+(b.capAt!=null?b.capAt:(b.say?2.3:.3));L.push({s:(3+a-28)*S,e:(3+t0+b.d-28)*S,t:b.cap})});
  out[d]=L}
require('fs').writeFileSync('caps.json',JSON.stringify(out,null,1));
let n=0;for(const k in out){n+=out[k].length;console.log(k,out[k].length)}console.log('合計',n);
