"""Package the verified v18 AE project, linked media and opening instructions."""

from collections import Counter
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_STORED, ZipFile


WORK = Path(__file__).resolve().parent
ROOT = WORK.parent.parent
DELIVERY = ROOT / "二十四食_全片动作修订_v3_交付"
PROJECT = "二十四食_全片动作修订_v18_片头分件.aep"
ARCHIVE = ROOT / "二十四食_v18_片头分件_可编辑AE工程与素材.zip"


def package() -> None:
    manifest = WORK / "媒体路径.txt"
    media = {
        Path(line.strip())
        for line in manifest.read_text(encoding="utf-8-sig").splitlines()
        if line.strip()
    }
    # v17 linked 14 PSDs, 256 stills and 60 audio files. v18 adds the opening PSD.
    counts = Counter(path.suffix.lower() for path in media)
    if counts != {".psd": 15, ".png": 256, ".wav": 60}:
        raise ValueError(f"Unexpected media inventory in {manifest}: {counts}")

    delivery = DELIVERY.resolve()
    members = {}
    for relative in sorted(media | {Path(PROJECT), Path("片头_祖孙对话_独立绑定_v18.aep")}):
        if relative.anchor or ".." in relative.parts:
            raise ValueError(f"Invalid relative path: {relative}")
        path = (delivery / relative).resolve(strict=True)
        if not path.is_relative_to(delivery):
            raise ValueError(f"Media outside the delivery folder: {relative}")
        if not path.is_file() or not path.stat().st_size:
            raise FileNotFoundError(path)
        members[relative.as_posix()] = path

    receipt = WORK / "关键帧验收.txt"
    report = receipt.read_text(encoding="utf-8-sig").strip().splitlines()
    if not report or not report[-1].startswith("READY "):
        raise ValueError(f"AE verification incomplete: {receipt}")
    verified = Path(report[-1][6:].strip())
    if not verified.is_absolute() or verified.resolve() != members[PROJECT]:
        raise ValueError(f"The AE verification report does not confirm {PROJECT}")
    if receipt.stat().st_mtime_ns < members[PROJECT].stat().st_mtime_ns:
        raise ValueError("The project was changed after AE verification")

    guide = WORK / "打开工程.txt"
    instructions = guide.read_text(encoding="utf-8-sig")
    if not instructions.strip():
        raise ValueError(f"Empty instructions: {guide}")
    documents = {
        guide.name: instructions.encode("utf-8-sig"),
        # Omit the workstation's absolute READY path from the distributed report.
        receipt.name: ("\n".join(report[:-1]) + "\n").encode("utf-8-sig"),
    }

    for document in ["定位动作关键帧.jsx", "动作关键帧索引.txt"]:
        documents[document] = (WORK / document).read_bytes()

    with NamedTemporaryFile(dir=ARCHIVE.parent, suffix=".pending.zip", delete=False) as handle:
        pending = Path(handle.name)
    try:
        with ZipFile(pending, "w", ZIP_STORED) as archive:
            for name, path in members.items():
                archive.write(path, name)
            for name, contents in documents.items():
                archive.writestr(name, contents)

        expected = members.keys() | documents.keys()
        with ZipFile(pending) as archive:
            names = archive.namelist()
            if len(names) != len(expected) or set(names) != expected:
                raise ValueError("The v18 archive has an incorrect file inventory")
            corrupt = archive.testzip()
            if corrupt is not None:
                raise ValueError(f"CRC check failed for {corrupt}")

        pending.replace(ARCHIVE)
        print(f"{len(expected)} members, {ARCHIVE.stat().st_size:,} bytes")
    finally:
        pending.unlink(missing_ok=True)


if __name__ == "__main__":
    package()
