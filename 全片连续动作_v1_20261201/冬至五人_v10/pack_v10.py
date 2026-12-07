"""Package the reviewed After Effects project and layered artwork for v10."""

import csv
import json
import os
import subprocess
import struct
import tempfile
from fractions import Fraction
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile


DELIVERY_ROOT = Path(r"D:\二十四食\二十四食_全片动作修订_v3_交付")
ARCHIVE_NAME = "二十四食_v10_冬至五人Duik工程与分层PSD.zip"
PROJECT_NAME = "二十四食_全片动作修订_v10_冬至五人Duik_最终.aep"
PREVIEW_NAME = "冬至_五人错峰舀汤圆_Duik_v10.mp4"
ART_FILES = ("左侧/冬至_奶奶爷爷_分层_v10.psd", "中间/冬至_爸爸妈妈_分层_v10.psd", "女孩/冬至_女孩_分层_v10.psd")
README_NAME = "打开工程.txt"


def preview_size(preview):
    report = subprocess.run(
        [
            "ffprobe", "-v", "error", "-select_streams", "v:0",
            "-count_frames", "-show_entries",
            "stream=width,height,avg_frame_rate,nb_read_frames",
            "-of", "json", str(preview),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    streams = json.loads(report.stdout)["streams"]
    if len(streams) != 1:
        raise ValueError(f"Expected a video stream in {preview}")
    video = streams[0]
    if int(video["nb_read_frames"]) != 250 or Fraction(video["avg_frame_rate"]) != 25:
        raise ValueError(f"Preview must be 250 frames at 25 fps: {video}")
    return f"{video['width']}×{video['height']}"


def packaging_entries(root):
    project = root / PROJECT_NAME
    preview = root / "预览" / PREVIEW_NAME
    manifest = root / "素材清单.tsv"
    artworks = [root / "补画源文件" / "冬至五人_v10" / name for name in ART_FILES]
    files = [project, preview, manifest]
    for folder_name in ("素材", "补画源文件"):
        folder = root / folder_name
        if not folder.is_dir():
            raise FileNotFoundError(folder)
        files.extend(sorted(path for path in folder.rglob("*") if path.is_file()))
    entries = {path.relative_to(root).as_posix(): path for path in files}
    if len(entries) != len(files):
        raise ValueError("Duplicate archive member path")
    for path in [*files, *artworks]:
        if not path.is_file() or path.stat().st_size == 0:
            raise FileNotFoundError(f"Missing or empty delivery file: {path}")
    for artwork in artworks:
        with artwork.open("rb") as handle:
            if handle.read(4) != b"8BPS" or struct.unpack(">H", handle.read(2))[0] != 1:
                raise ValueError(f"Invalid PSD header: {artwork}")
            handle.seek(12)
            _, height, width, _, _ = struct.unpack(">HIIHH", handle.read(14))
            for _ in range(2):
                handle.seek(struct.unpack(">I", handle.read(4))[0], 1)
            _, layer_size, layer_count = struct.unpack(">IIh", handle.read(10))
            if (width, height) != (832, 467) or not layer_size or abs(layer_count) < 4:
                raise ValueError(f"Expected full-size layered artwork in {artwork}")
    with manifest.open(encoding="utf-8-sig", newline="") as handle:
        media = [row["包内路径"].replace("\\", "/") for row in csv.DictReader(handle, delimiter="\t")]
    missing = sorted(set(media) - entries.keys())
    if missing:
        raise ValueError(f"Missing archive assets: {missing}")
    return entries, len(media), preview_size(preview)


def pack(root):
    entries, media_count, resolution = packaging_entries(root)
    readme = f"""《二十四食》v10 冬至五人错峰舀汤圆

请完整解压到同一文件夹，然后用 After Effects 2024 打开 {PROJECT_NAME}。保留「素材」和「补画源文件」的目录结构，便于 AE 找到链接素材。

冬至五人舀汤圆的动作在全片 02:21.60 至 02:31.60。片段共 250 帧，25 帧/秒。主工程的「V10 冬至｜五人错峰舀汤圆」文件夹里有五位角色的勺口路径、手腕 Duik 控制和入碗时间标记。

「补画源文件/冬至五人_v10」中的三份 PSD 保留五位角色的手臂、手、瓷勺、汤圆、碗沿和露出区补画。「预览」中的 {resolution} MP4 可单独检查这段动作。"""
    archive = root.with_name(ARCHIVE_NAME)
    fd, name = tempfile.mkstemp(prefix=f"{archive.stem}_", suffix=".zip.partial", dir=archive.parent)
    os.close(fd)
    temporary = Path(name)
    try:
        with ZipFile(temporary, "w", ZIP_STORED, allowZip64=True) as zipped:
            for entry, path in entries.items():
                zipped.write(path, entry)
            zipped.writestr(README_NAME, readme.encode("utf-8-sig"))
        with ZipFile(temporary) as zipped:
            actual = zipped.namelist()
            expected = entries.keys() | {README_NAME}
            if len(actual) != len(expected) or set(actual) != expected:
                raise ValueError("Archive content differs from input files")
            bad = zipped.testzip()
            if bad is not None:
                raise ValueError(f"CRC check failed for {bad}")
            for entry, path in entries.items():
                if zipped.getinfo(entry).file_size != path.stat().st_size:
                    raise ValueError(f"Archive member size differs: {entry}")
        temporary.replace(archive)
    finally:
        temporary.unlink(missing_ok=True)
    print(f"Verified {len(entries) + 1} archive entries, {media_count} manifest records, {archive.stat().st_size:,} bytes.")
    print(archive)
    return archive


if __name__ == "__main__":
    pack(DELIVERY_ROOT)


