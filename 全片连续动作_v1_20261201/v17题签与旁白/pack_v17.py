"""Package the editable v17 After Effects project and its linked source media."""

from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_STORED, ZipFile


ROOT = Path(r"D:\二十四食")
WORK = ROOT / "全片连续动作_v1_20261201" / "v17题签与旁白"
DELIVERY = ROOT / "二十四食_全片动作修订_v3_交付"
PROJECT = "二十四食_全片动作修订_v17_竖题与旁白.aep"
ARCHIVE = ROOT / "二十四食_v17_竖题与旁白_可编辑AE工程与素材.zip"


def package() -> None:
    manifest = WORK / "媒体路径.txt"
    media = {
        Path(line.strip()).as_posix()
        for line in manifest.read_text(encoding="utf-8-sig").splitlines()
        if line.strip()
    }
    if len(media) != 330 or any(Path(member).suffix.lower() not in {".psd", ".png", ".wav"} for member in media):
        raise ValueError(f"Unexpected media inventory in {manifest}")

    delivery = DELIVERY.resolve()
    members = {}
    for member in sorted(media | {PROJECT}):
        relative_path = Path(member)
        path = (delivery / relative_path).resolve()
        if relative_path.anchor or ".." in relative_path.parts or not path.is_relative_to(delivery):
            raise ValueError(f"Media path is outside the delivery folder: {member}")
        if not path.is_file() or not path.stat().st_size:
            raise FileNotFoundError(path)
        members[member] = path

    instructions = (
        "《二十四食》v17 竖排题签与旁白\n\n"
        f"完整解压，再用 After Effects 2024 打开「{PROJECT}」。\n"
        "进入主合成「二十四食｜v17 完整制作」。全片 25 帧/秒，时长 3 分 06.60 秒。\n\n"
        "在 0:02:19:23（2 分 19 秒 23 帧）选中「题签 22｜冬至」，按 U 查看位置和不透明度关键帧。\n"
        "双击题签可编辑节气和菜名，双击分镜可进入人物动作合成。\n"
        "查看人物动作请先读「动作关键帧索引.txt」。用 AE 的「文件 > 脚本 > 运行脚本文件」打开「定位动作关键帧.jsx」可以直接选中指定图层。\n"
        "主时间线的 64 条单行字幕可直接编辑，按图层名里的录音编号找到对应人声。\n"
        "片尾转到浅色片名页时，字幕颜色随画面切换。\n"
        "请保留素材和补画源文件的相对位置。题签使用华文新魏和楷体，旁白使用微软雅黑。\n"
    )
    documents = {"打开工程.txt": instructions.encode("utf-8")}
    for guide in ("动作关键帧索引.txt", "定位动作关键帧.jsx"):
        documents[guide] = (WORK / guide).read_text(encoding="utf-8-sig").encode("utf-8-sig")
    receipt = WORK / "关键帧验收.txt"
    report = receipt.read_text(encoding="utf-8-sig").strip().splitlines()
    if not report or not report[-1].startswith("READY ") or Path(report[-1][6:]).resolve() != members[PROJECT]:
        raise ValueError(f"The AE verification report does not confirm {PROJECT}")
    if receipt.stat().st_mtime < members[PROJECT].stat().st_mtime:
        raise ValueError("The project was changed after AE verification")
    documents[receipt.name] = ("\n".join(report[:-1]) + "\n").encode("utf-8")

    with NamedTemporaryFile(dir=ARCHIVE.parent, suffix=".pending.zip", delete=False) as handle:
        pending = Path(handle.name)
    try:
        with ZipFile(pending, "w", ZIP_STORED) as archive:
            for member, path in members.items():
                archive.write(path, member)
            for name, contents in documents.items():
                archive.writestr(name, contents)

        names = members.keys() | documents.keys()
        with ZipFile(pending) as archive:
            if set(archive.namelist()) != names or archive.testzip() is not None:
                raise ValueError("The v17 archive did not pass verification")

        pending.replace(ARCHIVE)
        print(f"{len(names)} members, {ARCHIVE.stat().st_size:,} bytes")
    finally:
        pending.unlink(missing_ok=True)


if __name__ == "__main__":
    package()
