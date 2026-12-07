from pathlib import Path
import json
import re
import build_storyboard as base
from docx import Document
from docx.shared import Pt

ROOT = Path(__file__).resolve().parents[1]
VERSION = ROOT / '完整版_v3_统一字色与声音'
shots = json.loads((VERSION / 'shots.json').read_text(encoding='utf-8-sig'))
timeline = json.loads((VERSION / 'timeline.json').read_text(encoding='utf-8-sig'))
OUTPUT = ROOT / '二十四食_最新成片分镜脚本_6分24秒.docx'

# Reuse the same typography and page settings for both versions.
base.doc = Document(base.OUTPUT)
body = base.doc._element.body
for child in list(body):
    if child.tag != base.qn('w:sectPr'):
        body.remove(child)
doc = base.doc
doc.add_paragraph('二十四食 最新成片分镜脚本', style='Title')
doc.add_paragraph('6分24秒 统一字色与声音版', style='Subtitle')
base.body_p('本脚本对应《二十四食》统一字色与声音版，按成片时间线整理56个主镜头，涵盖开场、二十四节气、结尾及文化说明。每镜列出构图、画面动作、AE操作与素材、台词声音及转场安排。')
doc.add_paragraph('1 全片设置', style='Heading 1')
base.add_table([
    ['项目', '内容'],
    ['时长与镜头', '06:24，共384秒，56个主镜头'],
    ['画幅与帧率', '1920×1080，16:9，25fps，共9600帧'],
    ['字体与字色', '片名、节气、食物、字幕、文化说明及音乐署名统一为华文新魏与棕色（#65452F），正文字幕没有背景条。'],
    ['片头与片尾', '暖米色，片名只保留“二十四食”。'],
    ['配音', '使用中文神经网络配音；奶奶语速稍慢，小时语气轻快，旁白保持温和。'],
    ['音乐', 'Kevin MacLeod 的 Easy Lemon 器乐录音，使用 CC BY 4.0 许可并保留署名。'],
])
base.body_p('现有主体素材仍为完整场景的关键姿态图。镜间衔接和镜内叠化不等同于补齐了手指、肩肘腕和咀嚼的连续动作；本预览主要供确认配色、字体、声音和全片节奏。')

doc.add_paragraph('2 段落时间索引', style='Heading 1')
terms = ['立春','雨水','惊蛰','春分','清明','谷雨','立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至','小寒','大寒']

def stamp(value):
    minutes = int(value // 60)
    seconds = value - minutes * 60
    if abs(seconds - round(seconds)) < .00001:
        return f'{minutes:02d}:{int(round(seconds)):02d}'
    return f'{minutes:02d}:{seconds:05.2f}'.rstrip('0').rstrip('.')

def group(shot):
    if shot['id'].startswith('OP'):
        return '开场'
    if shot['id'].startswith('JQ'):
        n = int(shot['id'][2:4])
        return f'{n:02d} {terms[n-1]}'
    return '结尾与文化说明'

groups = []
for shot in shots:
    label = group(shot)
    if not groups or groups[-1][0] != label:
        groups.append((label, []))
    groups[-1][1].append(shot)
rows = [['段落', '全片时间', '时长', '镜头']]
for label, items in groups:
    duration = items[-1]['end'] - items[0]['start']
    rows.append([label, stamp(items[0]['start']) + '—' + stamp(items[-1]['end']),
                 f'{duration:g}秒', '、'.join(x['id'] for x in items)])
base.add_table(rows)

p = doc.add_paragraph('3 逐镜分镜', style='Heading 1')
p.paragraph_format.page_break_before = True
for label, items in groups:
    doc.add_paragraph(label, style='Heading 2')
    for shot in items:
        time = stamp(shot['start']) + '—' + stamp(shot['end'])
        base.shot_record([shot['id'], time, shot['composition'], shot['action'],
                          shot['ae'], shot['sound'], shot['transition']])

doc.add_paragraph('4 音乐署名', style='Heading 1')
p = base.body_p('“Easy Lemon” Kevin MacLeod (incompetech.com)\nLicensed under Creative Commons: By Attribution 4.0 License\n[Creative Commons BY 4.0 许可](https://creativecommons.org/licenses/by/4.0/)\nEdited for 《二十四食》 — excerpted, looped, crossfaded, level adjusted and faded.\n[音乐来源](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1200076)\n发布时请将上述完整署名加入视频简介。')
p.paragraph_format.line_spacing = 1.0
for run in p.runs:
    run.font.size = Pt(9.5)

doc.core_properties.title = '二十四食 最新成片分镜脚本 6分24秒'
doc.core_properties.subject = '统一字色与声音版 56镜'
doc.save(OUTPUT)

from zipfile import ZipFile
from lxml import etree
with ZipFile(OUTPUT) as z:
    xml = etree.fromstring(z.read('word/document.xml'))
full = ''.join(xml.xpath('//w:t/text()', namespaces={'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}))
normalize = lambda s: re.sub(r'\s+', '', s.replace('<br>', ''))
full = normalize(full)
missing = []
for shot in shots:
    for key in ['id','composition','action','ae','sound','transition']:
        if normalize(shot[key]) not in full:
            missing.append((shot['id'], key))
assert not missing, missing
assert len(shots) == len(timeline['shots']) == 56
assert shots[0]['start'] == 0 and shots[-1]['end'] == timeline['duration'] == 384
assert all(a['end'] == b['start'] for a,b in zip(shots, shots[1:]))
assert all(s['start'] == t['start'] and abs(s['end']-s['start']-t['duration']) < .0001 for s,t in zip(shots,timeline['shots']))
report = {'source': str(VERSION / 'shots.json'), 'output': str(OUTPUT), 'shots': len(shots),
          'timeline_duration': timeline['duration'], 'fields_verified': len(shots)*6,
          'missing_fields': missing, 'bytes': OUTPUT.stat().st_size}
(Path(__file__).parent / 'latest_content_check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False))
