"""Collect the linked AE footage for the v15 release."""

from pathlib import Path
from zipfile import ZIP_STORED, ZipFile


ROOT = Path(r"D:\二十四食")
WORK = ROOT / "全片连续动作_v1_20261201" / "v15节气短标题"
DELIVERY = ROOT / "二十四食_全片动作修订_v3_交付"
PROJECT = "二十四食_全片动作修订_v15_节气短标题_最终.aep"
ARCHIVE = ROOT / "二十四食_v15_节气短标题_可编辑工程与素材.zip"
LATEST_PSD = "补画源文件/v14立春脸型/立春_稳定脸型与小口进食_分层.psd"


def package() -> None:
    inventory = (WORK / "媒体路径.txt").read_text(encoding="utf-8-sig").splitlines()
    media = {Path(line).as_posix() for line in inventory if line}
    if len(media) < 100 or LATEST_PSD not in media:
        raise ValueError("The v15 media inventory is incomplete")
    names = media | {PROJECT}
    for member in names:
        path = (DELIVERY / member).resolve()
        if not path.is_relative_to(DELIVERY) or not path.is_file() or not path.stat().st_size:
            raise FileNotFoundError(path)

    pending = ARCHIVE.with_suffix(".pending.zip")
    instructions = (
        "《二十四食》v15 节气短标题\n\n"
        f"完整解压，再用 After Effects 2024 打开「{PROJECT}」。\n"
        "主合成：二十四食｜v15 完整审片。片长 3 分 06.60 秒。\n"
        "各个节气合成内都有可编辑的入场标题，统一约 2 秒淡出。\n"
        "素材与补画源文件按 AE 中的链接目录存放。\n"
    )
    with ZipFile(pending, "w", ZIP_STORED) as archive:
        for member in sorted(names):
            archive.write(DELIVERY / member, member)
        archive.writestr("打开工程.txt", instructions.encode("utf-8"))
    with ZipFile(pending) as archive:
        if set(archive.namelist()) != names | {"打开工程.txt"} or archive.testzip():
            raise ValueError("The v15 archive did not pass verification")
    pending.replace(ARCHIVE)
    print(f"{len(names) + 1} members, {ARCHIVE.stat().st_size:,} bytes")


if __name__ == "__main__":
    package()
