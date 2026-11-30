"""Create a one-page, two-column variant retaining the updated CV content."""
import os
import sys
from pathlib import Path
from copy import deepcopy

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(Path(os.environ['TEMP']) / 'codex-cv-pdf-tools'))
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import Paragraph, Spacer, KeepTogether, PageBreak
from pypdf import PdfReader
import pymupdf

# Reuse the complete content of the two-page version, without rebuilding it.
source = (ROOT / 'create_cv.py').read_text(encoding='utf-8').split('def footer(')[0]
namespace = {'__file__': str(ROOT / 'create_cv.py')}
exec(compile(source, str(ROOT / 'create_cv.py'), 'exec'), namespace)
header, sidebar, experience = [], [], []
target = header
for flow in namespace['story']:
    if isinstance(flow, PageBreak):
        continue
    if isinstance(flow, Paragraph) and flow.style.name == 'section':
        heading = flow.getPlainText()
        if 'CONTINUED' in heading:
            continue
        target = experience if heading == 'PROFESSIONAL EXPERIENCE' else sidebar
    target.append(flow)

def restyle(items, size):
    result = []
    for flow in items:
        if isinstance(flow, KeepTogether):
            result.extend(restyle(flow._content, size))
        elif isinstance(flow, Spacer):
            result.append(Spacer(1, 5))
        else:
            style = deepcopy(flow.style)
            style.fontSize = size
            style.leading = size * 1.26
            style.spaceAfter = 4
            style.spaceBefore = 0
            if style.name == 'section':
                style.fontSize = 9.1
                style.leading = 12
                style.spaceBefore = 11
                style.spaceAfter = 7
            elif style.name == 'role':
                style.fontSize = size + 0.7
                style.leading = size * 1.3
                style.spaceAfter = 2
            elif style.name == 'meta':
                style.fontSize = size - 0.6
                style.leading = size * 1.2
                style.spaceAfter = 5
            elif style.name == 'skill':
                style.spaceAfter = 8
            result.append(Paragraph(flow.text, style, bulletText=flow.bulletText))
    return result

def height(items, width):
    return sum(f.getSpaceBefore() + f.wrap(width, 1000)[1] + f.getSpaceAfter() for f in items)

W, H = A4
margin, side_width, gutter = 27, 160, 23
main_x = margin + side_width + gutter
main_width = W - margin - main_x
top = H - 124
available = top - 30
for size in [10.5, 10.25, 10, 9.75, 9.5]:
    left = restyle(sidebar, size)
    right = restyle(experience, size)
    if max(height(left, side_width), height(right, main_width)) <= available:
        break
else:
    raise RuntimeError('Content does not fit at the minimum readable font size')

output = ROOT / 'Ranjeet-Kumar-CV-One-Page.pdf'
c = canvas.Canvas(str(output), pagesize=A4)
c.setTitle('Ranjeet Kumar - Senior Full-Stack Engineer')
c.setAuthor('Ranjeet Kumar')

def draw(items, x, y, width):
    for flow in items:
        y -= flow.getSpaceBefore()
        _, h = flow.wrap(width, 1000)
        flow.drawOn(c, x, y - h)
        y -= h + flow.getSpaceAfter()
    return y

draw(header, margin, H - 24, W - 2 * margin)
c.setStrokeColor(colors.HexColor('#DCE3ED'))
c.line(margin, H - 116, W - margin, H - 116)
c.line(main_x - gutter / 2, top - 4, main_x - gutter / 2, 30)
left_bottom = draw(left, margin, top, side_width)
right_bottom = draw(right, main_x, top, main_width)
assert min(left_bottom, right_bottom) >= 30
c.save()

r = PdfReader(str(output))
assert len(r.pages) == 1
text = r.pages[0].extract_text()
expected = [f.getPlainText() for group in [header, left, right] for f in group if isinstance(f, Paragraph)]
normalise = lambda value: ' '.join(value.split())
for paragraph in expected:
    assert normalise(paragraph) in normalise(text), paragraph
links = r.pages[0].get('/Annots', [])
assert len(links) >= 3
doc = pymupdf.open(str(output))
doc[0].get_pixmap(matrix=pymupdf.Matrix(1.5, 1.5)).save(str(ROOT / 'cv-one-page-preview.png'))
print(f'Created {output}\nValidated: one page, all {len(expected)} text blocks retained, {len(links)} links, {size}pt body text.')
