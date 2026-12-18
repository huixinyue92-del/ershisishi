import os, sys, subprocess, time
import numpy as np
from PIL import Image
import vlib

PATCHED = r"D:\二十四食\二十四食_BUG修复_v25\patched"
OUTMP4 = r"D:\二十四食\二十四食_定稿与配音\二十四食_最终版_1080p_无声_修订v28.mp4"
N = 4665

def get_frame(i):
    p = os.path.join(PATCHED, f"master_{i:05d}.tif")
    if os.path.exists(p):
        return np.array(Image.open(p).convert("RGB"))
    return vlib.frame_i(i)

def main():
    cmd = ["ffmpeg", "-y", "-v", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", "25", "-i", "-",
           "-vf", "scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=bicubic,format=yuv420p,setsar=1",
           "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-profile:v", "high", "-level", "4.2",
           "-g", "50", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
           "-movflags", "+faststart", "-an", OUTMP4]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    for i in range(N):
        a = get_frame(i)
        p.stdin.write(a.tobytes())
        if i % 500 == 0:
            print(i, round(time.time() - t0, 1), "s", flush=True)
    p.stdin.close()
    rc = p.wait()
    print("ffmpeg rc", rc, "elapsed", round(time.time() - t0, 1), "s")

if __name__ == "__main__":
    main()

