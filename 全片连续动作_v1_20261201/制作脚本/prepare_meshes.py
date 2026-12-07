from pathlib import Path
import json
from PIL import Image
import numpy as np
root=Path(r'D:\二十四食\全片连续动作_v1_20261201')
assets=Path(r'D:\二十四食\.codex-review\handoff-20261201\二十四食\素材')
data=json.loads((root/'检查/朋友原有骨骼与关键姿势.json').read_text(encoding='utf8'))
targets={'处暑举藕':14645,'清明放团':13809,'清明揉团':13688,'小寒持勺':15725,'小暑扶瓜':14338,'小满采菜':14089,'夏至推磨':14249,'小雪尝糍粑':15476,'霜降放柿':15147,'大寒送糕':15860,'大暑压刀':16222,'大雪吹勺':15598,'谷雨翻炒':13980,'白露按壳':14757,'寒露递栗':14956,'立夏放豆':14034,'立冬送饺':15282,'立秋浇汁':14531,'芒种扶麦':14175}
output=[]
for x in data:
 if x['term'] not in targets:continue
 x['target']=targets[x['term']]
 a=np.asarray(Image.open(assets/x['sprites']['运动层']['file']).getchannel('A'))
 x0,y0,x1,y1=x['sprites']['运动层']['bbox'];grid=24;tris=[]
 for y in range(y0//grid*grid,y1,grid):
  for xx in range(x0//grid*grid,x1,grid):
   if not np.any(a[y:min(y+grid,a.shape[0]),xx:min(xx+grid,a.shape[1])]>1):continue
   tris.extend([[[xx,y],[xx+grid,y],[xx+grid,y+grid]],[[xx,y],[xx+grid,y+grid],[xx,y+grid]]])
 x['triangles']=tris
 # Keep the hand at the receiving surface on the final frame of placements.
 if x['term'] in ['清明放团','霜降放柿']:
  k=x['keys'];i=1 if x['term']=='清明放团' else max(1,len(k)-2)
  x['keys']=k[:i+1]+[{'frame':k[-1]['frame'],'value':k[i]['value']}]
 # Conservative range preserves the available reveal painting.
 x['amplitude']=.55
 if x['term'] in ['夏至推磨','立夏放豆','白露按壳']:x['amplitude']=.35
 output.append(x)
(root/'制作脚本/mesh_specs.jsx').write_text('var ACTION_MESH_SPECS='+json.dumps(output,ensure_ascii=True)+';\n',encoding='ascii')
print('Prepared',len(output),'rigs;',sum(len(x['triangles']) for x in output),'triangles')
