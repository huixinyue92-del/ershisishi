import os, re, json, wave, subprocess, numpy as np
BASE=r"D:\二十四食\千问配音"; CLEAN=BASE+r"\分句_清洗"; ALN=BASE+r"\分句_对齐"; os.makedirs(ALN,exist_ok=True)
SR=44100; TOTAL=186.6; N=int(round(TOTAL*SR))
def parse_srt(p):
    txt=open(p,encoding="utf-8-sig").read().replace("\r","")
    out=[]
    for blk in re.split(r"\n\s*\n",txt.strip()):
        ls=[x for x in blk.split("\n") if x.strip()!=""]
        if len(ls)<3: continue
        idx=int(ls[0]); m=re.match(r"(\d\d):(\d\d):(\d\d),(\d\d\d) --> (\d\d):(\d\d):(\d\d),(\d\d\d)",ls[1])
        g=list(map(int,m.groups()))
        st=g[0]*3600+g[1]*60+g[2]+g[3]/1000; en=g[4]*3600+g[5]*60+g[6]+g[7]/1000
        line="".join(ls[2:]); role,sep,text=line.partition("　")
        if not sep: role,text="旁白",line
        out.append({"i":idx,"role":role.strip(),"text":text.strip(),"start":st,"end":en})
    return out
items=parse_srt(BASE+r"\..\二十四食_定稿与配音\二十四食_分角色提词.srt")
def read_wav(p):
    w=wave.open(p); n=w.getnframes(); d=np.frombuffer(w.readframes(n),dtype="<i2").astype(np.float32)/32768.0; w.close(); return d
voice=np.zeros(N,dtype=np.float32)
report=[]; prev_end=0
for it in items:
    i=it["i"]; role=it["role"]; src=os.path.join(CLEAN,f"{i:02d}_{role}.wav"); dst=os.path.join(ALN,f"{i:02d}_{role}.wav")
    d=read_wav(src); dur=len(d)/SR; win=it["end"]-it["start"]; tgt=win-0.04
    tempo=1.0
    if dur>tgt:
        tempo=dur/tgt
        subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-af",f"atempo={tempo:.4f}","-ac","1","-ar",str(SR),"-c:a","pcm_s16le",dst],check=True)
    else:
        subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-ac","1","-ar",str(SR),"-c:a","pcm_s16le",dst],check=True)
    a=read_wav(dst); dur2=len(a)/SR
    # gain: speech RMS -> -19 dBFS
    rms=np.sqrt(np.mean(a**2))+1e-9; g=10**(-19/20)/rms
    peak=np.max(np.abs(a))*g
    if peak>0.85: g*=0.85/peak
    a=a*g
    s0=int(round(it["start"]*SR)); s1=s0+len(a)
    assert s1<=N, (i,"beyond end")
    voice[s0:s1]+=a
    report.append((i,role,it["start"],it["end"],round(dur,2),round(dur2,2),round(tempo,3),round(dur2+it["start"],2)))
    it["dur_aligned"]=dur2; it["tempo"]=tempo; it["gain"]=g
overlaps=[(r[0],r[7]) for r in report if r[7]>r[3]+0.02]
print("placed",len(report),"over-run subtitles end:",overlaps)
for r in report: print(f"{r[0]:02d} {r[1]} {r[2]:7.2f}-{r[3]:7.2f} raw={r[4]:.2f} fit={r[5]:.2f} tempo={r[6]:.2f} end={r[7]:.2f} {'' if r[7]<=r[3]+0.02 else 'LATE'}")
# BGM decode
raw=subprocess.run(["ffmpeg","-v","error","-i",r"D:\二十四食\二十四食_全片动作修订_v3_交付\素材\3740_新BGM.wav","-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
bgm=np.frombuffer(raw,dtype="<f4").reshape(-1,2)[:N].copy()
if len(bgm)<N: bgm=np.vstack([bgm,np.zeros((N-len(bgm),2),dtype="<f4")])
# voice envelope for ducking
env=np.abs(voice); 
# smooth with 10ms moving average then attack/release
k=int(0.02*SR); ker=np.ones(k)/k; env=np.convolve(env,ker,mode="same")
env_db=np.clip(-5.0*env/0.12,0,5.0)  # up to -5 dB duck
duck=10**(-env_db/20)
bg=bgm*duck[:,None]*1.0
# fades
fi=int(0.3*SR); bg[:fi]*=np.linspace(0,1,fi)[:,None]
fo=int(1.5*SR); bg[-fo:]*=np.linspace(1,0,fo)[:,None]
mix=bg+voice[:,None]*1.0
peak=np.max(np.abs(mix)); print("mix peak dBFS", round(20*np.log10(peak),2), "voice rms dB", round(20*np.log10(np.sqrt(np.mean(voice[np.abs(voice)>1e-4]**2))+1e-9),2))
if peak>0.94: mix*=0.94/peak
out=os.path.join(BASE,"人声混音_千问v29.wav")
w=wave.open(out,"wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix,-1,1)*32767).astype("<i2").tobytes()); w.close()
json.dump(items,open(os.path.join(BASE,"分句对齐清单.json"),"w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("saved",out,os.path.getsize(out))
