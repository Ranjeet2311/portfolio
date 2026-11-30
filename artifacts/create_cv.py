"""Generate the updated CV without replacing the website's existing CV."""
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(os.environ['TEMP']) / 'codex-cv-pdf-tools'))
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether

OUT = Path(__file__).resolve().parent
PDF = OUT / 'Ranjeet-Kumar-CV-Updated.pdf'
INK = colors.HexColor('#172638')
ACCENT = colors.HexColor('#2458A6')
MUTED = colors.HexColor('#526174')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=27, leading=31, textColor=INK, spaceAfter=5),
    'title': ParagraphStyle('title', fontName='Helvetica-Bold', fontSize=11.5, leading=16, textColor=ACCENT, spaceAfter=9),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9.5, leading=14, textColor=MUTED, spaceAfter=3),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=ACCENT, spaceBefore=17, spaceAfter=8),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10.5, leading=15, textColor=INK, spaceAfter=7),
    'skill': ParagraphStyle('skill', fontName='Helvetica', fontSize=10, leading=14, textColor=INK, spaceAfter=4),
    'role': ParagraphStyle('role', fontName='Helvetica-Bold', fontSize=11.5, leading=16, textColor=INK, spaceAfter=3),
    'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=9.5, leading=14, textColor=MUTED, spaceAfter=8),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=10.5, leading=14.5, textColor=INK, leftIndent=11, firstLineIndent=0, bulletIndent=0, spaceAfter=6),
}
story = []
def p(text, style='body'):
    story.append(Paragraph(text, styles[style]))
def section(text):
    p(text.upper(), 'section')
def role(title, organization, dates):
    story.append(KeepTogether([Paragraph(title, styles['role']), Paragraph(f'{organization} | {dates}', styles['meta'])]))
def bullet(text):
    story.append(Paragraph(text, styles['bullet'], bulletText='\u2022'))

p('RANJEET KUMAR', 'name')
p('SENIOR FULL-STACK ENGINEER', 'title')
p('Ljubljana, Slovenia | <link href="mailto:ranjeetkumar2311@gmail.com" color="#2458A6">ranjeetkumar2311@gmail.com</link>', 'contact')
p('<link href="https://www.linkedin.com/in/ranjeet-dev/" color="#2458A6">linkedin.com/in/ranjeet-dev</link> &nbsp; | &nbsp; <link href="https://github.com/ranjeet2311" color="#2458A6">github.com/ranjeet2311</link>', 'contact')

section('Profile')
p('Full-stack engineer with 10+ years of experience building websites and web applications. Turns complex requirements into maintainable software, combining architecture decisions with hands-on development and production ownership. Experience includes multi-tenant applications, secure authentication, and delivery across interfaces, APIs, and data models. Based in Ljubljana and open to senior engineering roles across Europe.')

section('Technical skills')
for text in [
    '<b>Languages:</b> TypeScript, JavaScript, SQL, HTML, CSS/SCSS',
    '<b>Application development:</b> React, Next.js, Angular, Vue, Node.js, Express',
    '<b>Architecture &amp; security:</b> Multi-tenancy, REST APIs, OAuth 2.0/OIDC, PKCE, RBAC',
    '<b>Data:</b> PostgreSQL, MySQL, MongoDB, Cloudflare D1, Kysely',
    '<b>Delivery:</b> Git, GitLab CI/CD, Docker, Cloudflare Workers',
    '<b>Quality:</b> Vitest, accessibility, performance optimisation, code reviews',
]:
    p(text, 'skill')

section('Professional experience')
role('Lead Frontend Engineer', 'Gospodar zdravja d.o.o. / Soamed, Ljubljana', 'May 2025 - Present')
for text in [
    'Own frontend architecture for a multi-tenant SaaS platform, including organization switching, organization-specific roles, and subscription-based features.',
    'Designed Backend-for-Frontend authentication using OIDC and PKCE. Keep tokens server-side in Durable Objects while the browser holds an HttpOnly session cookie.',
    'Built a full-stack patient recovery application covering care guidance, questionnaires, SQL schema and migrations, and Excel exports for staff.',
    'Delivered the complete frontend for an appointment-booking application serving four clinics from one deployment, with held-slot countdowns and field-level validation.',
    'Built an 11-page product help centre in Slovenian, English, and Croatian, using typed content blocks and a shared navigation model.',
]:
    bullet(text)

story.append(PageBreak())
section('Professional experience / continued')
role('Freelance Web Developer', 'Independent, Ljubljana', 'Dec 2023 - Present')
for text in [
    'Work directly with clients to clarify requirements, define scope, and choose an approach suited to the problem and budget.',
    'Build web applications and business websites, deliver features and bug fixes, and support deployment and maintenance.',
]:
    bullet(text)
story.append(Spacer(1, 9))
role('Frontend Developer', 'XLAB d.o.o., Slovenia', 'Jun 2022 - Nov 2023')
for text in [
    'Built React, Vue, and Angular interfaces for enterprise applications and national and European projects, working in a team of three engineers.',
    'Collaborated with designers and backend developers to implement responsive interfaces, integrate APIs, and develop reusable components.',
    'Improved application performance through code splitting and lazy loading; worked with QA on defect resolution, testing, and code reviews.',
    'Migrated a company website from WordPress to Hugo, contributed to a Django backend, and deployed approved releases through GitLab CI/CD.',
]:
    bullet(text)
story.append(Spacer(1, 9))
role('Web Developer', 'Soft Smart Services, India', 'Aug 2015 - Dec 2021')
for text in [
    'Built websites, online stores, and web applications for clients in India and the USA using JavaScript, React, PHP, SQL, HTML, and CSS.',
    'Worked directly with clients from requirements and design through launch, including hosting, search engine optimisation, and analytics.',
]:
    bullet(text)
story.append(Spacer(1, 9))
role('Software Support', 'IN Technologies, India', 'Apr 2013 - 2014')
bullet('Provided software troubleshooting support for clients in the USA, Canada, and the UK.')

section('Education')
p('<b>BA Programme</b> | Delhi University | 2014')
section('Languages')
p('English, Hindi, Punjabi; Slovenian (A1).')

def footer(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setStrokeColor(colors.HexColor('#DCE3ED'))
    canvas.line(43, 40, width - 43, 40)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(43, 27, 'Ranjeet Kumar | Senior Full-Stack Engineer')
    canvas.drawRightString(width - 43, 27, str(doc.page))
    canvas.restoreState()

doc = SimpleDocTemplate(str(PDF), pagesize=A4, rightMargin=43, leftMargin=43, topMargin=38, bottomMargin=54,
                        title='Ranjeet Kumar - Senior Full-Stack Engineer', author='Ranjeet Kumar')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(PDF)

from pypdf import PdfReader
reader = PdfReader(str(PDF))
assert len(reader.pages) == 2, f'Unexpected page count: {len(reader.pages)}'
text = '\n'.join(page.extract_text() for page in reader.pages)
for required in ['TECHNICAL SKILLS', 'Soamed', 'XLAB', 'Software Support', 'Languages'.upper()]:
    assert required in text, required
assert len(text) > 3000
print(f'Validated: {len(reader.pages)} pages, {len(text)} extracted characters')

import pymupdf
preview = pymupdf.open(str(PDF))
for index, page in enumerate(preview):
    page.get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2)).save(str(OUT / f'cv-preview-{index + 1}.png'))
print('Page previews created')
