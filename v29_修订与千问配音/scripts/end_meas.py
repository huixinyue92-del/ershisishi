import cv2, numpy as np, os
out=r"C:\Users\Lenovo\AppData\Local\Temp\ssend"
cap=cv2.VideoCapture(r"D:\二十四食\二十四食_定稿与配音\二十四食_最终版_1080p_无声_修订v27.mp4")
cap.set(cv2.CAP_PROP_POS_FRAMES,4580); ok,f=cap.read()
g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
ink=(g<150)
rows=np.where(ink.sum(1)>0)[0]
# find contiguous row groups
grp=[]; s=rows[0]; p=rows[0]
for r in rows[1:]:
    if r-p>6: grp.append((s,p)); s=r
    p=r
grp.append((s,p))
for a,b in grp:
    cols=np.where(ink[a:b+1].sum(0)>0)[0]
    print("rows",a,b,"h",b-a+1,"cols",cols[0],cols[-1],"centerX",round((cols[0]+cols[-1])/2,1))
bg=f[5,5].tolist(); print("bg",bg, "text sample", f[250,960].tolist())
cv2.imwrite(os.path.join(out,"f4580_full.jpg"),f,[cv2.IMWRITE_JPEG_QUALITY,92])
