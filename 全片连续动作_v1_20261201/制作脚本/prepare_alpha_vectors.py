from pathlib import Path
from PIL import Image,ImageFilter
import numpy as np,json
r=Path(r'D:\二十四食\全片连续动作_v1_20261201');a=Path(r'D:\二十四食\.codex-review\handoff-20261201\二十四食\素材');ss=json.loads((r/'制作脚本/mesh_specs_v3.jsx').read_text().split('=',1)[1].strip().rstrip(';'));out={}
for s in ss:
 if s['term'] not in ['白露按壳','谷雨翻炒','寒露递栗','清明揉团']:continue
 im=Image.open(a/s['sprites']['运动层']['file']).convert('RGBA');ar=np.asarray(im);rr,gg,bb,aa=[ar[:,:,i].astype(int) for i in range(4)];near=np.asarray(im.getchannel('A').filter(ImageFilter.MaxFilter(13)))>128;skin=(rr>225)&(gg>95)&(gg<225)&(bb>55)&(bb<180)&(rr-gg>30);ns=np.asarray(Image.fromarray((skin*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0;dark=(rr<145)&(gg<105)&(bb<80)&ns;fill=(skin|dark)&(aa<254)&near
 rects=[];active={}
 for y,row in enumerate(fill):
  padded=np.r_[False,row,False].astype(int);delta=np.diff(padded);runs=set(zip(np.flatnonzero(delta==1).tolist(),np.flatnonzero(delta==-1).tolist()))
  for run,start in list(active.items()):
   if run not in runs:rects.append([run[0],start,run[1],y]);del active[run]
  for run in runs:
   if run not in active:active[run]=y
 for run,start in active.items():rects.append([run[0],start,run[1],fill.shape[0]])
 out[s['term']]=rects
(r/'制作脚本/alpha_fill_geometry.jsx').write_text('var ALPHA_FILL_GEOMETRY='+json.dumps(out,ensure_ascii=True)+';',encoding='ascii')
print('Editable alpha rectangle counts:',[len(x) for x in out.values()])