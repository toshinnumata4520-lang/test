import numpy as np, wave
SR=44100; T=14; out=np.zeros(SR*(T+2))
def mf(m): return 440*2**((m-69)/12)
def add(s,t): i=int(t*SR); out[i:i+len(s)]+=s[:len(out)-i]
def tone(m,d,v,dec,h=[(1,1),(2,.3),(3,.1)]):
    n=int(SR*d); x=np.arange(n)/SR; return v*sum(a*np.sin(2*np.pi*mf(m)*k*x) for k,a in h)*np.minimum(x/.004,1)*np.exp(-dec*x)
def pad(ms,d,v,att,rel):
    n=int(SR*d); x=np.arange(n)/SR; s=sum(np.sin(2*np.pi*mf(m)*x)+np.sin(2*np.pi*mf(m)*1.004*x) for m in ms)/len(ms); return v*s*np.minimum(x/att,1)*np.clip((d-x)/rel,0,1)
add(pad([45,52,57,64],9.2,.07,3,1.5),0)               # 低い持続音
for i in range(36): add(tone([69,72,76,79][i%4]+(12 if i>=20 else 0),.4,.05+.002*i,7),.6+i*.23)  # 進んでいく音
for a in [3.0,4.6,6.4]: add(tone(84,.3,.12,12),a+1.1); add(tone(91,.3,.08,12),a+1.18)  # チェックの音
n=int(SR*.9); x=np.arange(n)/SR; f=np.linspace(300,1400,n); add(.06*np.sin(2*np.pi*np.cumsum(f)/SR)*np.linspace(0,1,n)**2,8.3)
add(pad([48,55,60,64,67,72],4.8,.16,.05,2.5),9.2)       # 決めの和音
for k,m in enumerate([72,76,79,84,88]): add(tone(m,3,.09,1),9.2+k*.08)
out=out[:SR*T]; out/=np.max(np.abs(out)); out*=.55; f=int(SR*1); out[-f:]*=np.linspace(1,0,f)
w=wave.open('bgm_open.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
