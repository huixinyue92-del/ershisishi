import wave, glob, os
for p in sorted(glob.glob(r"D:\二十四食\千问配音\试听\*.wav")):
    w=wave.open(p); n=w.getnframes(); sr=w.getframerate(); ch=w.getnchannels(); sw=w.getsampwidth()
    print(os.path.basename(p), f"{n/sr:.2f}s", sr, ch, sw*8, "bit")
    w.close()
