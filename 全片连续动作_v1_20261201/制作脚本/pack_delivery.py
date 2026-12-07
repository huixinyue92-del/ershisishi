from pathlib import Path
import csv,os,sys,zipfile

root=Path(r'D:\二十四食\二十四食_全片动作修订_v3_交付')
archive=root.with_name('二十四食_全片动作修订_v3_工程与补画.zip')
temp=archive.with_suffix('.zip.partial')
notes=root/'打开与编辑说明.txt'
s=notes.read_text(encoding='utf-8-sig')
s=s.replace('预览目录里有全片预览、逐镜预览和独立的雨水 8 秒验收片。逐镜预览用于查看改动镜头的手部与道具细节。','工程包中的预览目录包含雨水 8 秒验收片。全片与逐镜预览可分别查看。')
notes.write_text(s,encoding='utf-8-sig')
files=[root/'二十四食_全片动作修订_v3.aep',notes,root/'素材清单.tsv',root/'预览'/'雨水女孩_8秒脸颊修订.mp4']
for name in ('素材','补画源文件','检查帧'):
    files.extend(sorted(p for p in (root/name).rglob('*') if p.is_file()))
with (root/'素材清单.tsv').open(encoding='utf-8-sig',newline='') as f:
    entries=list(csv.DictReader(f,delimiter='\t'))
expected={root / row['包内路径'] for row in entries}
assert all(p.is_file() and p.stat().st_size > 0 for p in expected)
assert expected.issubset(set(files))
with zipfile.ZipFile(temp,'w',zipfile.ZIP_STORED,allowZip64=True) as z:
    for p in files:
        z.write(p,arcname=p.relative_to(root).as_posix())
with zipfile.ZipFile(temp) as z:
    assert len(z.filelist)==len(files)
    assert z.testzip() is None
os.replace(temp,archive)
print(f'verified {len(entries)} links, {len(expected)} physical sources, {len(files)} ZIP entries, {archive.stat().st_size} bytes')