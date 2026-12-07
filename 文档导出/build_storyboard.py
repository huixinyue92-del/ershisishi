from pathlib import Path
import re
import json
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / '二十四食_AE逐镜分镜_v3_完整人物动作.md'
OUTPUT = ROOT / '二十四食_分镜脚本_v3_完整人物动作.docx'
source = SOURCE.read_text(encoding='utf-8-sig')
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
sec.top_margin = sec.bottom_margin = Inches(.65)
sec.left_margin = sec.right_margin = Inches(.72)
sec.footer_distance = Inches(.28)

def font_settings(style, size, bold=False, font='Microsoft YaHei'):
    style.font.name = font
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.italic = False
    style.font.color.rgb = RGBColor(0, 0, 0)
    rpr = style.element.get_or_add_rPr()
    rf = rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts')
        rpr.insert(0, rf)
    for key in ('ascii', 'hAnsi', 'eastAsia', 'cs'):
        rf.set(qn('w:' + key), font)
    lang = OxmlElement('w:lang')
    lang.set(qn('w:eastAsia'), 'zh-CN')
    rpr.append(lang)

for name, size, bold in [('Normal', 11, False), ('Title', 24, True),
                         ('Subtitle', 12, False), ('Heading 1', 16, True),
                         ('Heading 2', 13, True), ('Heading 3', 11, True)]:
    font_settings(doc.styles[name], size, bold)
    f = doc.styles[name].paragraph_format
    f.space_after = Pt(5)
    f.line_spacing = 1.12
    if name.startswith('Heading'):
        f.space_before = Pt(12)
        f.keep_with_next = True

normal = doc.styles['Normal'].paragraph_format
normal.widow_control = True
normal.space_after = Pt(5)

# The bundled default Word template carries a blue paragraph border in Title.
# Remove inherited decorative rules so typography alone defines the title block.
for style in doc.styles:
    for border in list(style.element.xpath('.//w:pBdr')):
        border.getparent().remove(border)

# A quiet page number makes this long working script easy to reference.
fp = sec.footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
fr = fp.add_run()
fr.font.size = Pt(9)
fr.font.color.rgb = RGBColor(100, 100, 100)
field = OxmlElement('w:fldSimple')
field.set(qn('w:instr'), 'PAGE')
fr._r.addnext(field)

source_units = []
shot_ids = []

def add_link(p, label, url):
    link = OxmlElement('w:hyperlink')
    link.set(qn('r:id'), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    r = OxmlElement('w:r')
    props = OxmlElement('w:rPr')
    fonts = OxmlElement('w:rFonts')
    fonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    props.append(fonts)
    color = OxmlElement('w:color')
    color.set(qn('w:val'), '000000')
    props.append(color)
    r.append(props)
    t = OxmlElement('w:t')
    t.text = label
    r.append(t)
    link.append(r)
    p._p.append(link)

def put_text(p, value):
    value = value.replace('<br>', '\n')
    parts = re.split(r'(\[[^\]]+\]\(https?://[^)]+\))', value)
    for part in parts:
        m = re.fullmatch(r'\[([^\]]+)\]\((https?://[^)]+)\)', part)
        if m:
            add_link(p, m[1], m[2])
        else:
            p.add_run(part)

def body_p(text, label=None, keep=False):
    p = doc.add_paragraph()
    if label:
        p.add_run(label + '：').bold = True
    put_text(p, text)
    p.paragraph_format.keep_with_next = keep
    p.paragraph_format.keep_together = True
    return p

def shot_record(row):
    shot_ids.append(row[0])
    p = doc.add_paragraph(style='Heading 3')
    p.add_run(row[0] + '   ' + row[1])
    p.paragraph_format.space_before = Pt(11)
    p.paragraph_format.space_after = Pt(5)
    labels = ['景别／构图', '可见画面与动作', 'AE操作与拆层', '台词／声音', '切换与转场']
    for i, (label, value) in enumerate(zip(labels, row[2:])):
        body_p(value, label, keep=(i < 4))

def add_table(rows):
    count = len(rows[0])
    table = doc.add_table(rows=0, cols=count)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    widths = ([1.66, 1.26, .81, 3.33] if count == 4 else [1.35, 5.71])
    for col, width in zip(table.columns, widths):
        col.width = Inches(width)
    props = table._tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        b = OxmlElement('w:' + side)
        b.set(qn('w:val'), 'single')
        b.set(qn('w:sz'), '4')
        b.set(qn('w:color'), 'D9D9D9')
        borders.append(b)
    props.append(borders)
    margins = OxmlElement('w:tblCellMar')
    for side, val in [('top','85'), ('bottom','85'), ('left','100'), ('right','100')]:
        e = OxmlElement('w:' + side)
        e.set(qn('w:w'), val)
        e.set(qn('w:type'), 'dxa')
        margins.append(e)
    props.append(margins)
    for idx, values in enumerate(rows):
        row = table.add_row()
        rpr = row._tr.get_or_add_trPr()
        cant = OxmlElement('w:cantSplit')
        rpr.append(cant)
        if idx == 0:
            repeat = OxmlElement('w:tblHeader')
            rpr.append(repeat)
        for col_i, (cell, value) in enumerate(zip(row.cells, values)):
            cell.width = Inches(widths[col_i])
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            shd = OxmlElement('w:shd')
            shd.set(qn('w:fill'), 'E5EAF0' if idx == 0 else ('F7F8FA' if idx % 2 else 'FFFFFF'))
            cell._tc.get_or_add_tcPr().append(shd)
            p = cell.paragraphs[0]
            p.paragraph_format.line_spacing = 1.08
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.keep_together = True
            put_text(p, value)
            for run in p.runs:
                run.font.size = Pt(10.5)
                run.bold = idx == 0
            if count == 4 and col_i in (1, 2):
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    doc.add_paragraph().paragraph_format.space_after = Pt(0)

lines = source.splitlines()
i = 0
while i < len(lines):
    s = lines[i].strip()
    if not s:
        i += 1
        continue
    if s.startswith('|'):
        rows = []
        while i < len(lines) and lines[i].strip().startswith('|'):
            cells = [x.strip() for x in lines[i].strip().strip('|').split('|')]
            if not all(re.fullmatch(r':?-+:?', x) for x in cells):
                rows.append(cells)
            i += 1
        if rows[0][0] == '镜号':
            for row in rows[1:]:
                assert len(row) == 7, row
                source_units.extend(row)
                shot_record(row)
        else:
            source_units.extend(x for row in rows for x in row)
            add_table(rows)
        continue
    if s.startswith('# '):
        doc.add_paragraph('二十四食 AE逐镜分镜', style='Title')
        doc.add_paragraph('v3 完整人物动作', style='Subtitle')
    elif s.startswith('## '):
        heading = re.sub(r'^(\d+)\.\s*', r'\1 ', s[3:])
        p = doc.add_paragraph(heading, style='Heading 1')
        if heading.startswith(('3 ', '4 ')):
            p.paragraph_format.page_break_before = True
    elif s.startswith('### '):
        text = s[4:]
        # Use words and numbers in headings; preserve exact timing in a following line.
        m = re.match(r'(.+?)\s+(\d\d:\d\d—\d\d:\d\d)$', text)
        if m:
            label = m[1].replace('—', '至')
            doc.add_paragraph(label, style='Heading 2')
            p = body_p(m[2], keep=True)
            p.paragraph_format.space_after = Pt(4)
        else:
            doc.add_paragraph(text, style='Heading 2')
    elif s.startswith('- '):
        source_units.append(s[2:])
        p = body_p(s[2:])
        p.paragraph_format.left_indent = Inches(.13)
        p.paragraph_format.first_line_indent = Inches(-.13)
        p.runs[0].text = '• ' + p.runs[0].text
    else:
        source_units.append(s)
        body_p(s)
    i += 1

doc.core_properties.title = '二十四食 AE逐镜分镜 v3 完整人物动作'
doc.core_properties.subject = '56镜 4分钟 动画分镜脚本'
doc.core_properties.author = ''
doc.core_properties.keywords = '二十四食, 分镜脚本, AE, v3'
doc.save(OUTPUT)

# Every source paragraph and every table cell must survive conversion verbatim.
from zipfile import ZipFile
from lxml import etree
with ZipFile(OUTPUT) as z:
    xml = etree.fromstring(z.read('word/document.xml'))
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
rendered_text = ''.join(xml.xpath('//w:t/text()', namespaces=ns))
normalize = lambda x: re.sub(r'\s+', '', re.sub(r'\[([^\]]+)\]\(https?://[^)]+\)', r'\1', x).replace('<br>', ''))
rendered_n = normalize(rendered_text)
missing = [v for v in source_units if normalize(v) not in rendered_n]
assert not missing, missing
assert len(shot_ids) == 56 and len(set(shot_ids)) == 56
report = {'source': str(SOURCE), 'output': str(OUTPUT), 'shots': len(shot_ids),
          'source_units_verified': len(source_units), 'missing_units': len(missing),
          'bytes': OUTPUT.stat().st_size}
(Path(__file__).parent / 'content_check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False))
