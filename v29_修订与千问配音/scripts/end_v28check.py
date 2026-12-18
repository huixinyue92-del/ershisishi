import cv2, numpy as np, os
out=r"C:\Users\Lenovo\AppData\Local\Temp\ssend"
p28=r"D:\二十四食\二十四食_定稿与配音\二十四食_最终版_1080p_无声_修订v28.mp4"
p27=r"D:\二十四食\二十四食_定稿与配音\二十四食_最终版_1080p_无声_修订v27.mp4"
c28=cv2.VideoCapture(p28); c27=cv2.VideoCapture(p27)
def g(c,k):
    c.set(cv2.CAP_PROP_POS_FRAMES,k); ok,f=c.read(); return f
def lab(img,t):
    img=img.copy(); cv2.putText(img,t,(14,40),cv2.FONT_HERSHEY_SIMPLEX,1.0,(0,0,255),2,cv2.LINE_AA); return img
a27=g(c27,4580); a28=g(c28,4580)
print("diff 4580 v27 vs v28",round(float(np.abs(a27.astype(int)-a28.astype(int)).mean()),2))
print("diff 4460 v27 vs v28",round(float(np.abs(g(c27,4460).astype(int)-g(c28,4460).astype(int)).mean()),2))
# side by side before/after at 4580 scaled
s27=cv2.resize(a27,(960,540)); s28=cv2.resize(a28,(960,540))
cv2.imwrite(os.path.join(out,"end_before_after.jpg"),np.hstack([lab(s27,"v27 before (f4580)"),lab(s28,"v28 after (f4580)")]),[cv2.IMWRITE_JPEG_QUALITY,92])
# final check strip 4530,4545,4580,4664
ims=[cv2.resize(g(c28,k),(640,360)) for k in [4470,4530,4545,4580,4620,4664]]
ims=[lab(i,f"v28 f{k}") for i,k in zip(ims,[4470,4530,4545,4580,4620,4664])]
cv2.imwrite(os.path.join(out,"end_v28_strip.jpg"),np.vstack([np.hstack(ims[:3]),np.hstack(ims[3:])]),[cv2.IMWRITE_JPEG_QUALITY,90])
# full-res middle crop
cv2.imwrite(os.path.join(out,"end_v28_full4580.jpg"),a28,[cv2.IMWRITE_JPEG_QUALITY,92])
print("ok")
