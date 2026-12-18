from PIL import Image
import numpy as np, os
rdir=r"D:\二十四食\二十四食_BUG修复_v25\ae\render"
pdir=r"D:\二十四食\二十四食_BUG修复_v25\patched"
master=r"D:\二十四食\全片连续动作_v1_20261201\v24立秋分件\qc\complete\master_%05d.tif"
for k in range(4530,4665):
    im=Image.open(os.path.join(rdir,f"end_fix_{k:05d}.tif"))
    mode=im.mode
    rgb=im.convert("RGB")
    rgb.save(os.path.join(pdir,f"master_{k:05d}.tif"),compression="tiff_lzw")
    if k==4530: print("mode",mode,"size",rgb.size)
# compare with master 4529 (last untouched) and check 4530 diff small
a=np.asarray(Image.open(os.path.join(pdir,"master_04530.tif")).convert("RGB"),dtype=int)
m=np.asarray(Image.open(master%4529).convert("RGB"),dtype=int)
print("4529 vs new4530 mean diff",round(float(np.abs(a-m).mean()),2))
b=np.asarray(Image.open(master%4580).convert("RGB"),dtype=int)
n=np.asarray(Image.open(os.path.join(pdir,"master_04580.tif")).convert("RGB"),dtype=int)
print("old4580 vs new4580 mean diff",round(float(np.abs(b-n).mean()),2))
g=np.asarray(Image.open(os.path.join(pdir,"master_04580.tif")).convert("L"))
ink=g<150; rows=np.where(ink.sum(1)>0)[0]
grp=[]; s=rows[0]; p=rows[0]
for r in rows[1:]:
    if r-p>6: grp.append((s,p)); s=r
    p=r
grp.append((s,p))
for x,y in grp:
    cols=np.where(ink[x:y+1].sum(0)>0)[0]; print("ink rows",x,y,"cols",cols[0],cols[-1],"cX",round((cols[0]+cols[-1])/2,1))
print("block center", (grp[0][0]+grp[-1][1])/2)
