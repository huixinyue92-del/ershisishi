import cv2, numpy as np
a=cv2.imdecode(np.fromfile(r"D:\二十四食\二十四食_BUG修复_v25\ae\render\ds_fix_02080.tif",dtype=np.uint8),cv2.IMREAD_UNCHANGED)
print("alpha min/max",a[...,3].min(),a[...,3].max())
m=cv2.imdecode(np.fromfile(r"D:\二十四食\全片连续动作_v1_20261201\v24立秋分件\qc\complete\master_02080.tif",dtype=np.uint8),cv2.IMREAD_UNCHANGED)
print("master",m.shape,m.dtype)
d=np.abs(a[...,:3].astype(int)-m[...,:3].astype(int))
print("diff mean",d.mean(),"max",d.max())
