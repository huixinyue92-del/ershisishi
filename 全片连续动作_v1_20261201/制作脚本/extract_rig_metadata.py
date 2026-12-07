from pathlib import Path
import struct, re, json
from PIL import Image

BASE=Path(r'D:\二十四食\.codex-review\handoff-20261201\二十四食')
OUT=Path(r'D:\二十四食\全片连续动作_v1_20261201')
b=(BASE/'二十四食_保留版_素材已整理.aep').read_bytes()
def chunks(s,e):
    p=s
    while p+8<=e:
        n=struct.unpack_from('>I',b,p+4)[0]
        if p+8+n>e: break
        yield p,b[p:p+4],n
        p+=8+n+(n%2)
def rec(s,e):
    for p,t,n in chunks(s,e):
        yield p,t,n
        if t==b'LIST': yield from rec(p+12,p+8+n)
def text(p,n): return b[p+8:p+8+n].split(b'\0')[0].decode('utf8','replace')
def properties(layer):
    p,n=layer
    flat=list(rec(p+12,p+8+n)); out={}
    for idx,(q,t,k) in enumerate(flat):
        if t!=b'tdmn':continue
        name=text(q,k)
        if name not in ('ADBE Anchor Point','ADBE Position','ADBE Rotate Z') or name in out:continue
        d=q+8+k+(k%2)
        if b[d:d+4]!=b'LIST':continue
        dn=struct.unpack_from('>I',b,d+4)[0]
        for a,tag,size in rec(d+12,d+8+dn):
            if tag==b'cdat' and size>=24:
                out[name]={'value':list(struct.unpack_from('>3d',b,a+8))}
            if tag==b'ldat' and size>=128 and size%128==0:
                out[name]={'keys':[{'frame':struct.unpack_from('>I',b,a+8+j)[0]/4,'value':list(struct.unpack_from('>3d',b,a+8+j+56))} for j in range(0,size,128)]}
    return out

data=[]
for m in re.finditer(b'LIST....Item',b,re.S):
    p=m.start();n=struct.unpack_from('>I',b,p+4)[0]
    if p+8+n>len(b):continue
    children=list(chunks(p+12,p+8+n))
    names=[text(q,k) for q,t,k in children if t==b'Utf8']
    if not names or not names[0].startswith('DUIK3_'):continue
    term=names[0].removeprefix('DUIK3_').removesuffix('_原画骨骼')
    layers={}
    for q,t,k in children:
        if t==b'LIST' and b[q+8:q+12]==b'Layr':
            ns=[text(a,z) for a,tag,z in chunks(q+12,q+8+k) if tag==b'Utf8']
            if ns:layers[ns[0]]=properties((q,k))
    sprites={}
    for kind in ['运动层','补底','上臂','前臂手']:
        matches=list((BASE/'素材').glob('*_'+term+'_'+kind+'.png'))
        if not matches:continue
        im=Image.open(matches[0]);sprites[kind]={'file':matches[0].name,'size':list(im.size),'bbox':list(im.getchannel('A').getbbox()) if im.mode=='RGBA' else None}
    if not all(k in sprites for k in ('运动层','补底','上臂','前臂手')):continue
    W,H=sprites['运动层']['size']
    def anchor(suffix):
        for name,pr in layers.items():
            if name.endswith('_'+suffix) and 'ADBE Anchor Point' in pr:
                a=pr['ADBE Anchor Point']['value'];return [round(a[0]*W,3),round(a[1]*H,3)]
    keys=[]
    for name,pr in layers.items():
        if name.startswith('S01_CTL_') and 'ADBE Position' in pr:
            keys=pr['ADBE Position'].get('keys',[])
    if not keys:continue
    data.append({'term':term,'S':anchor('上臂'),'E':anchor('前臂手'),'keys':keys,'sprites':sprites})
(OUT/'检查/朋友原有骨骼与关键姿势.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
(OUT/'制作脚本/rig_metadata.jsx').write_text('var EXISTING_RIG_METADATA='+json.dumps(data,ensure_ascii=True)+';\n',encoding='ascii')
print('EXTRACTED',len(data))
for x in data:print(x['term'],x['S'],x['E'],len(x['keys']),x['keys'][0]['value'][:2])
