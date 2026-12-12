"""Package the editable v16 After Effects project and its linked source media."""

from pathlib import Path
from zipfile import ZIP_STORED, ZipFile


ROOT = Path(r"D:\二十四食")
WORK = ROOT / "全片连续动作_v1_20261201" / "v16竖排题签关键帧"
DELIVERY = ROOT / "二十四食_全片动作修订_v3_交付"
PROJECT = "二十四食_全片动作修订_v16_竖排题签关键帧.aep"
ARCHIVE = ROOT / "二十四食_v16_竖排题签_可编辑AE工程与素材.zip"


def package() -> None:
    report = (WORK / "关键帧验收.txt").read_text(encoding="utf-8-sig").splitlines()
    if not report or not report[-1].startswith("READY "):
        raise ValueError("The native After Effects project has not passed verification")
    media = {
        Path(line).as_posix()
        for line in (WORK / "媒体路径.txt").read_text(encoding="utf-8-sig").splitlines()
        if line
    }
    if len(media) < 100 or any(Path(member).suffix.lower() in {".mp4", ".mov", ".m4v"} for member in media):
        raise ValueError("Unexpected v16 media inventory")
    members = media | {PROJECT}
    for member in members:
        path = (DELIVERY / member).resolve()
        if not path.is_relative_to(DELIVERY) or not path.is_file() or not path.stat().st_size:
            raise FileNotFoundError(path)

    pending = ARCHIVE.with_suffix(".pending.zip")
    instructions = (
        "《二十四食》v16 竖排题签和可编辑关键帧\n\n"
        f"完整解压，再用 After Effects 2024 打开「{PROJECT}」。\n"
        "主合成：二十四食｜v16 完整制作。\n"
        "在主时间线选中「题签 01｜立春」等图层，按 U 展开 6 枚不透明度关键帧；"
        "双击题签图层进入原生文字合成。双击「分镜」图层可查看原具有关节与动作关键帧的分镜。\n"
        "工程包内收录原 AE 与所需分层素材。\n"
    )
    with ZipFile(pending, "w", ZIP_STORED) as archive:
        for member in sorted(members):
            archive.write(DELIVERY / member, member)
        archive.writestr("打开工程.txt", instructions.encode("utf-8"))
        archive.writestr("关键帧验收.txt", ("\n".join(report[:-1]) + "\n").encode("utf-8"))
    with ZipFile(pending) as archive:
        names = members | {"打开工程.txt", "关键帧验收.txt"}
        if set(archive.namelist()) != names or archive.testzip() is not None:
            raise ValueError("The v16 archive did not pass verification")
    pending.replace(ARCHIVE)
    print(f"{len(names)} members, {ARCHIVE.stat().st_size:,} bytes")


if __name__ == "__main__":
    package()
