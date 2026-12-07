from pathlib import Path
from pdf2image import convert_from_path, pdfinfo_from_path
from PIL import Image, ImageOps, ImageDraw
import json

ROOT = Path(__file__).resolve().parent
POPPLER = r'C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1112-737-0_26.1112.737.0_x64__3k8sg7r9htsxt\dependencies\native\poppler\Library\bin'
for folder in [ROOT / '最新成片_排版检查', ROOT / '原始分镜_排版检查']:
    pdf = folder / 'preview.pdf'
    info = pdfinfo_from_path(str(pdf), poppler_path=POPPLER)
    pages = convert_from_path(str(pdf), dpi=110, output_folder=str(folder), fmt='png',
                              output_file='page', paths_only=True, poppler_path=POPPLER,
                              thread_count=2)
    for i, path in enumerate(pages, 1):
        Path(path).replace(folder / f'page-{i:02d}.png')
    files = sorted(folder.glob('page-*.png'))
    for batch_start in range(0, len(files), 9):
        canvas = Image.new('RGB', (1050, 1446), '#b9b9b9')
        d = ImageDraw.Draw(canvas)
        for j, file in enumerate(files[batch_start:batch_start+9]):
            im = Image.open(file).convert('RGB')
            im.thumbnail((330, 432))
            x, y = 10 + (j % 3)*350, 30 + (j//3)*482
            canvas.paste(im, (x, y))
            d.text((x, y-20), file.stem, fill='black')
        canvas.save(folder / f'contact-{batch_start//9+1:02d}.jpg')
    print(json.dumps({'folder': str(folder), 'pages': info['Pages'], 'images': len(pages)}, ensure_ascii=True))
