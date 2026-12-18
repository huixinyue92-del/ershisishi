import requests, os, time, json, subprocess, wave
key=os.environ.get("DASHSCOPE_API_KEY") or open(r"D:\二十四食\.qwen_key.txt").read().strip()
H={"Authorization":"Bearer "+key,"Content-Type":"application/json"}
URL="https://dashscope.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer"
BASE=r"D:\二十四食\千问配音"; DLG=BASE+r"\分句"; CLEAN=BASE+r"\分句_清洗"
jobs=[(2,"奶奶","今天立春，咱们吃春饼。","longyingtao_v3.1",1.23,0.82,"用慈祥、缓慢的老年奶奶口吻说，声音略带沙哑苍老，带着笑意。"),
      (50,"奶奶","对，把春天吃进这一餐。","longyingtao_v3.1",1.05,0.82,"用慈祥、缓慢的老年奶奶口吻说，声音略带沙哑苍老，带着笑意。"),
      (49,"小时","所以今天，我们吃春饼！","longanlingxi_v3.1",1.22,1.1,"用天真、清脆、活泼的小女孩语气说。")]
af="silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse"
for i,role,text,voice,rate,pitch,inst in jobs:
    body={"model":"qwen-audio-3.1-tts-flash","input":{"text":text,"voice":voice,"format":"wav","sample_rate":44100,"rate":rate,"pitch":pitch,"instruction":inst}}
    for a in range(4):
        r=requests.post(URL,headers=H,json=body,timeout=60)
        if r.status_code==200: break
        print(i,"retry",r.status_code,r.text[:120]); time.sleep(3)
    u=r.json()["output"]["audio"]["url"]; c=requests.get(u,timeout=60).content
    raw=os.path.join(DLG,f"{i:02d}_{role}.wav"); open(raw,"wb").write(c)
    cln=os.path.join(CLEAN,f"{i:02d}_{role}.wav")
    subprocess.run(["ffmpeg","-y","-v","error","-i",raw,"-af",af,"-ac","1","-ar","44100","-c:a","pcm_s16le",cln],check=True)
    w=wave.open(cln); dur=w.getnframes()/w.getframerate(); w.close()
    print(i,role,"new dur",round(dur,2),"rate",rate,"len",len(c))
    json.dump({"rate":rate,"dur":dur},open(os.path.join(DLG,f"{i:02d}_meta.json"),"w"))
