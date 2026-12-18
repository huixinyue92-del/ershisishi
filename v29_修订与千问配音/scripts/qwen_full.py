import requests, os, time, re, json, subprocess, wave, struct
key=os.environ.get("DASHSCOPE_API_KEY") or open(r"D:\二十四食\.qwen_key.txt").read().strip()
H={"Authorization":"Bearer "+key,"Content-Type":"application/json"}
URL="https://dashscope.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer"
BASE=r"D:\二十四食\千问配音"
SAMPLE=BASE+r"\试听"
DLG=BASE+r"\分句"
CLEAN=BASE+r"\分句_清洗"
os.makedirs(DLG,exist_ok=True); os.makedirs(CLEAN,exist_ok=True)
ROLES={
 "旁白":{"voice":"guyunshu_v3.1","rate":1.0,"pitch":1.0,"instruction":"请用成熟稳重、温暖自然的纪录片旁白语气朗读。"},
 "奶奶":{"voice":"longyingtao_v3.1","rate":0.85,"pitch":0.82,"instruction":"用慈祥、缓慢的老年奶奶口吻说，声音略带沙哑苍老，带着笑意。"},
 "小时":{"voice":"longanlingxi_v3.1","rate":1.05,"pitch":1.1,"instruction":"用天真、清脆、活泼的小女孩语气说。"},
}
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
print("items",len(items))
meta=[]
for it in items:
    i=it["i"]; role=it["role"]; text=it["text"]
    raw=os.path.join(DLG,f"{i:02d}_{role}.wav"); cln=os.path.join(CLEAN,f"{i:02d}_{role}.wav")
    ok=False
    if os.path.exists(raw) and os.path.getsize(raw)>20000: ok=True
    else:
        body={"model":"qwen-audio-3.1-tts-flash","input":{"text":text,"voice":ROLES[role]["voice"],"format":"wav","sample_rate":44100,"rate":ROLES[role]["rate"],"pitch":ROLES[role]["pitch"],"instruction":ROLES[role]["instruction"]}}
        for attempt in range(4):
            try:
                r=requests.post(URL,headers=H,json=body,timeout=60)
                if r.status_code!=200:
                    print(i,"HTTP",r.status_code,r.text[:160]); time.sleep(2+attempt*2); continue
                u=r.json()["output"]["audio"]["url"]
                a=requests.get(u,timeout=60)
                open(raw,"wb").write(a.content); ok=True; break
            except Exception as e:
                print(i,"ERR",repr(e)[:120]); time.sleep(2+attempt*2)
    if not ok:
        print(i,"FAILED"); continue
    # clean: decode, trim silence, 44.1k mono s16
    af="silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse"
    subprocess.run(["ffmpeg","-y","-v","error","-i",raw,"-af",af,"-ac","1","-ar","44100","-c:a","pcm_s16le",cln],check=True)
    w=wave.open(cln); dur=w.getnframes()/w.getframerate(); w.close()
    it["dur"]=dur; meta.append(it)
    print(f'{i:02d} {role} raw={dur:.2f}s win={it["end"]-it["start"]:.2f}s {"OVER" if dur>it["end"]-it["start"] else ""} | {text}')
    time.sleep(0.25)
json.dump(meta,open(BASE+r"\分句清单.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
print("DONE",len(meta))
