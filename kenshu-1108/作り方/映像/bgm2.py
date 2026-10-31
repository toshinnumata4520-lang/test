import numpy as np, wave, sys
SR=44100; S=1.4; MODE=sys.argv[1]; OUTF=sys.argv[3]
def mf(m): return 440*2**((m-69)/12)
def pluck(m,dur=1.2,vol=.18,dec=3.5):
    n=int(SR*dur); x=np.arange(n)/SR; f=mf(m)
    s=sum(a*np.sin(2*np.pi*f*k*x) for k,a in [(1,1),(2,.35),(3,.12),(4,.05)]); return vol*s*np.minimum(x/0.005,1)*np.exp(-dec*x)
def pad(ms,dur,vol=.05,att=.8,rel=1.0):
    n=int(SR*dur); x=np.arange(n)/SR
    s=sum(np.sin(2*np.pi*mf(m)*x)+np.sin(2*np.pi*mf(m)*1.003*x) for m in ms)/len(ms); return vol*s*np.minimum(x/att,1)*np.minimum((dur-x)/rel,1).clip(0,1)
def tick(vol=.05):
    n=int(SR*.03); x=np.arange(n)/SR; s=np.random.default_rng(1).standard_normal(n); s=np.convolve(s,np.ones(6)/6,'same'); return vol*s*np.exp(-x*180)
C={'C':[48,52,55,60,64],'G':[43,47,50,55,59],'Am':[45,48,52,57,60],'F':[41,45,48,53,57]}
if MODE=='before':
    TOTAL=28.3*S
else:
    AE=float(sys.argv[2]); E=(3+(AE-28))*S; TOTAL=(3+(AE-28)+4.5)*S
out=np.zeros(int(SR*(TOTAL+3)))
def add(sig,t):
    i=int(t*SR); j=min(len(out),i+len(sig)); out[i:j]+=sig[:j-i]
if MODE=='before':
    add(pad([60,64,67,71],7.2,vol=.05,att=2.5,rel=2),0)
    t0,t1=5*S,24.2*S; beat=60/78; prog=['Am','F','C','G']; t=t0; b=0
    while t<t1:
        ch=C[prog[(b//4)%4]]
        if b%4==0: add(pad([m+12 for m in ch[1:4]],beat*4+.5,vol=.035,att=.6,rel=.6),t)
        if b%2==0: add(pluck(ch[0],1.0,.16,5),t); add(pluck(ch[2]+12,.8,.07,6),t)
        add(tick(.06 if b%2==0 else .035),t); t+=beat; b+=1
    tr0,tr1=24.2*S,28*S; n=int(SR*(tr1-tr0)); f=np.linspace(200,900,n); ph=2*np.pi*np.cumsum(f)/SR
    add(.05*np.sin(ph)*np.linspace(0,1,n)**2,tr0)
    for k,m in enumerate([60,64,67,72,76,79]): add(pluck(m,1.4,.1,2.5),tr0+1.2+k*.35)
    add(pad([60,64,67,72],2.5,vol=.06,att=.2,rel=1.5),28*S-1.2)
else:
    for k,m in enumerate([67,72,76]): add(pluck(m,1.6,.11,2.5),.3+k*.25)
    a0=3*S-0.4; beat=60/100; prog=['C','G','Am','F']; t=a0; b=0; pat=[0,2,3,4,3,2,1,2]
    while t<E:
        ch=C[prog[(b//8)%4]]
        if b%8==0: add(pad([m+12 for m in ch[1:4]],beat*4+.6,vol=.04,att=.4,rel=.6),t); add(pluck(ch[0],1.6,.17,2.5),t)
        if b%8==4: add(pluck(ch[0],1.2,.12,3),t)
        add(pluck(ch[pat[b%8]]+12,.9,.075,4.5),t); t+=beat/2; b+=1
    add(pad([60,64,67,72,76],TOTAL-E+.5,vol=.06,att=1.0,rel=3),E)
    for k,m in enumerate([72,76,79,84]): add(pluck(m,3,.1,1.2),E+.6+k*.25)
out=out[:int(SR*TOTAL)]; out/=np.max(np.abs(out))+1e-9; out*=.5
fade=int(SR*1.5); out[-fade:]*=np.linspace(1,0,fade)
w=wave.open(OUTF,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
