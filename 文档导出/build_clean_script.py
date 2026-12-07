from pathlib import Path
import json
import re
from docx import Document
from docx.shared import Pt
from docx.oxml.ns import qn

root = Path(__file__).resolve().parents[1]
shots = json.loads((root / '完整版_v3_统一字色与声音' / 'shots.json').read_text(encoding='utf-8-sig'))
doc = Document(root / '二十四食_最新成片分镜脚本_6分24秒.docx')
body = doc._element.body
for child in list(body):
    if child.tag != qn('w:sectPr'):
        body.remove(child)
for style in doc.styles:
    for border in list(style.element.xpath('.//w:pBdr')):
        border.getparent().remove(border)
    if style.name in ('Title','Subtitle'):
        style.font.italic = False
doc.add_paragraph('二十四食 分镜头脚本', style='Title')
p = doc.add_paragraph('总时长 06:24    共56镜')
p.paragraph_format.space_after = Pt(10)

def timecode(value):
    minute = int(value//60)
    second = value - minute*60
    return f'{minute:02d}:{second:05.2f}'.rstrip('0').rstrip('.') if second % 1 else f'{minute:02d}:{int(second):02d}'

for s in shots:
    p = doc.add_paragraph(f"{s['id']}   {timecode(s['start'])}—{timecode(s['end'])}", style='Heading 3')
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)
    for i,(key,label) in enumerate([('composition','景别／构图'),('action','画面／动作'),('sound','台词／声音')]):
        p = doc.add_paragraph()
        p.add_run(label+'：').bold = True
        p.add_run(s[key].replace('<br>','\n'))
        p.paragraph_format.keep_with_next = i < 2
        p.paragraph_format.keep_together = True
        p.paragraph_format.space_after = Pt(4)

doc.core_properties.title = '二十四食 分镜头脚本'
doc.core_properties.subject = '6分24秒 56镜'
out = root / '二十四食_分镜头脚本.docx'
doc.save(out)
visible = ''.join(p.text for p in doc.paragraphs)
norm = lambda s: re.sub(r'\s+','',s.replace('<br>',''))
assert all(norm(s[key]) in norm(visible) for s in shots for key in ('id','composition','action','sound'))
print(f'OK: {len(shots)} shots; {out.stat().st_size} bytes')
