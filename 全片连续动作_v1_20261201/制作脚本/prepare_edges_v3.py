from pathlib import Path
from PIL import Image,ImageFilter
import json,numpy as np
r=Path(r'D:\二十四食\全片连续动作_v1_20261201');a=Path(r'D:\二十四食\.codex-review\handoff-20261201\二十四食\素材')
s=json.loads((r/'制作脚本/mesh_specs.jsx').read_text().split('=',1)[1].strip().rstrip(';'))
for x in s:
 im=Image.open(a/x['sprites']['运动层']['file']).getchannel('A').filter(ImageFilter.MaxFilter(7));ar=np.asarray(im);box=im.getbbox();tris=[]
 for yy in range(box[1]//24*24,box[3],24):
  for xx in range(box[0]//24*24,box[2],24):
   if not np.any(ar[yy:min(yy+24,ar.shape[0]),xx:min(xx+24,ar.shape[1])]>1):continue
   tris.extend([[[xx,yy],[xx+24,yy],[xx+24,yy+24]],[[xx,yy],[xx+24,yy+24],[xx,yy+24]]])
 x['triangles']=tris
 if x['term']=='清明放团':x['amplitude']=.15;x['mapMode']='wrist_roots'
 if x['term']=='小寒持勺':x['amplitude']=.1;x['mapMode']='shoulder_root'
 if x['term']=='夏至推磨':x['amplitude']=.06
 if x['term']=='芒种扶麦':x['amplitude']=.04
 if x['term']=='大暑压刀':x['amplitude']=.25
 if x['term']=='立夏放豆':x['amplitude']=0
(r/'制作脚本/mesh_specs_v3.jsx').write_text('var ACTION_MESH_SPECS='+json.dumps(s,ensure_ascii=True)+';',encoding='ascii')
print('Prepared restored-edge meshes',len(s))