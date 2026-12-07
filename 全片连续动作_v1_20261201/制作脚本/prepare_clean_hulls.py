from pathlib import Path
from PIL import Image
import numpy as np,json
r=Path(r'D:\二十四食\全片连续动作_v1_20261201');a=Path(r'D:\二十四食\.codex-review\handoff-20261201\二十四食\素材');s=json.loads((r/'制作脚本/mesh_specs_v3.jsx').read_text().split('=',1)[1].strip().rstrip(';'));out={}
def hull(ps):
 ps=sorted(set(ps))
 def cross(o,a,b):return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
 lo=[]
 for p in ps:
  while len(lo)>=2 and cross(lo[-2],lo[-1],p)<=0:lo.pop()
  lo.append(p)
 hi=[]
 for p in reversed(ps):
  while len(hi)>=2 and cross(hi[-2],hi[-1],p)<=0:hi.pop()
  hi.append(p)
 return lo[:-1]+hi[:-1]
for x in s:
 if x['term'] not in ['立冬送饺','大寒送糕','大雪吹勺','小雪尝糍粑']:continue
 ar=np.asarray(Image.open(a/x['sprites']['运动层']['file']).getchannel('A'));pts=[]
 for y in range(ar.shape[0]):
  xx=np.flatnonzero(ar[y]>2)
  if len(xx):pts.extend([(int(xx[0])-3,y-3),(int(xx[-1])+3,y+3)])
 out[x['term']]=hull(pts)
(r/'制作脚本/clean_plate_hulls.jsx').write_text('var CLEAN_PLATE_HULLS='+json.dumps(out,ensure_ascii=True)+';',encoding='ascii')