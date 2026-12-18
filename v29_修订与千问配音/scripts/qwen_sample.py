import requests, os, time, json
key=os.environ.get("DASHSCOPE_API_KEY") or open(r"D:\二十四食\.qwen_key.txt").read().strip()
H={"Authorization":"Bearer "+key,"Content-Type":"application/json"}
URL="https://dashscope.aliyuncs.com/api/v1/services/audio/tts/SpeechSynthesizer"
OUT=r"D:\二十四食\千问配音\试听"
jobs=[
 # file, text, voice, rate, pitch, instruction
 ("nar1_谢舒柔","碗里盛起新米，秋天就这样，有了分量。","xieshurou_v3.1",1.0,1.0,"请用温柔、舒缓、有画面感的纪录片旁白语气朗读，语速从容。"),
 ("nar2_顾云舒","碗里盛起新米，秋天就这样，有了分量。","guyunshu_v3.1",1.0,1.0,"请用成熟稳重、温暖自然的纪录片旁白语气朗读。"),
 ("nar3_叶清禾","碗里盛起新米，秋天就这样，有了分量。","yeqinghe_v3.1",1.0,1.0,"请用亲切温柔、娓娓道来的纪录片旁白语气朗读。"),
 ("gm1_叶清禾","今天立春，咱们吃春饼。","yeqinghe_v3.1",0.85,0.85,"用慈祥、缓慢、略带苍老的老年奶奶口吻说，带着笑意。"),
 ("gm2_龙应桃","今天立春，咱们吃春饼。","longyingtao_v3.1",0.85,0.82,"用慈祥、缓慢的老年奶奶口吻说，声音略带沙哑苍老，带着笑意。"),
 ("xs1_龙安灵希","奶奶，今天吃什么？","longanlingxi_v3.1",1.05,1.1,"用天真、清脆、活泼的小女孩语气说。"),
 ("xs2_乔小娇","奶奶，今天吃什么？","qiaoxiaojiao_v3.1",1.05,1.08,"用天真、俏皮、可爱的小女孩语气说。"),
]
for fn,text,voice,rate,pitch,inst in jobs:
    body={"model":"qwen-audio-3.1-tts-flash","input":{"text":text,"voice":voice,"format":"wav","sample_rate":44100,"rate":rate,"pitch":pitch,"instruction":inst}}
    for attempt in range(3):
        try:
            r=requests.post(URL,headers=H,json=body,timeout=60)
            j=r.json()
            if r.status_code!=200:
                print(fn,"FAIL",r.status_code,r.text[:200]); break
            u=j["output"]["audio"]["url"]
            a=requests.get(u,timeout=60)
            p=os.path.join(OUT,fn+".wav"); open(p,"wb").write(a.content)
            print(fn,"OK",len(a.content),j.get("usage"))
            break
        except Exception as e:
            print(fn,"ERR",repr(e)[:120]); time.sleep(2)
    time.sleep(0.5)
