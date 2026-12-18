import subprocess, numpy as np
out=r"D:\二十四食\二十四食_定稿与配音\二十四食_最终版_1080p_千问配音_v29.mp4"
raw=subprocess.run(["ffmpeg","-v","error","-i",out,"-vn","-ac","1","-ar","44100","-f","f32le","-"],capture_output=True,check=True).stdout
a=np.frombuffer(raw,dtype="<f4"); sr=44100
print("dur",round(len(a)/sr,2),"peak dBFS",round(20*np.log10(np.abs(a).max()),2),"clipped samples",int((np.abs(a)>0.999).sum()))
for t0,t1,tag in [(0.3,1.8,"L1"),(2.9,5.8,"L2"),(8.5,9.7,"L3"),(170.4,173.3,"L50"),(175.2,180.7,"L51"),(181.2,184,"BGM尾")]:
    s=a[int(t0*sr):int(t1*sr)]; print(tag,round(20*np.log10(np.sqrt(np.mean(s**2))+1e-9),1),"dBFS")
subprocess.run(["ffmpeg","-y","-v","error","-i",out,"-ss","0","-t","40","-vn","-c:a","libmp3lame","-b:a","160k",r"D:\二十四食\千问配音\试听\v29_前40秒试听.mp3"],check=True)
subprocess.run(["ffmpeg","-y","-v","error","-i",out,"-ss","120","-t","62","-vn","-c:a","libmp3lame","-b:a","160k",r"D:\二十四食\千问配音\试听\v29_120至182秒试听.mp3"],check=True)
