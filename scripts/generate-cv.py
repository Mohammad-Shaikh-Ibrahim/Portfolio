"""Build the one-page public portfolio CV. Requires reportlab."""
from pathlib import Path

import reportlab
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer, HRFlowable, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Mohammad-Shaikh-Ibrahim-CV.pdf"

INK = HexColor("#111111")
TEXT = HexColor("#242424")
ACCENT = HexColor("#171717")

# Embed ReportLab’s bundled, freely licensed fonts for consistent rendering.
FONT_DIR = Path(reportlab.__file__).resolve().parent / "fonts"
pdfmetrics.registerFont(TTFont("ResumeSans", FONT_DIR / "Vera.ttf"))
pdfmetrics.registerFont(TTFont("ResumeSansBold", FONT_DIR / "VeraBd.ttf"))
pdfmetrics.registerFontFamily("ResumeSans", normal="ResumeSans", bold="ResumeSansBold")

def style(name, size, leading, *, color=TEXT, bold=False, **options):
    return ParagraphStyle(
        name, fontName="ResumeSansBold" if bold else "ResumeSans",
        fontSize=size, leading=leading, textColor=color, alignment=options.pop("alignment", TA_LEFT),
        **options,
    )

STYLES = {
    "name": style("name", 30, 34, alignment=TA_CENTER, bold=True, color=INK, spaceAfter=3),
    "role": style("role", 13, 17, alignment=TA_CENTER, color=ACCENT, bold=True, spaceAfter=8),
    "contact": style("contact", 9, 13, alignment=TA_CENTER, spaceAfter=2),
    "section": style("section", 10.5, 15, color=ACCENT, bold=True,
                     spaceBefore=6, spaceAfter=4, keepWithNext=True),
    "entry": style("entry", 10.5, 14, bold=True, color=INK, spaceAfter=1),
    "date": style("date", 9, 12, alignment=TA_RIGHT, spaceAfter=2),
    "body": style("body", 10.5, 15, spaceAfter=2),
    "bullet": style("bullet", 10.5, 14.25, leftIndent=10, bulletIndent=0,
                    spaceAfter=2),
}

def paragraph(text, kind="body"):
    item = Paragraph(text, STYLES[kind])
    if kind == "section":
        return KeepTogether([item, HRFlowable(width="100%", thickness=0.7, color=INK, spaceAfter=4)])
    return item

def bullet(text):
    return Paragraph(text, STYLES["bullet"], bulletText="•")

def dated_entry(title, dates):
    row = Table([[paragraph(title, "entry"), paragraph(dates, "date")]], colWidths=["72%", "28%"])
    row.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP")] + [
        (side + "PADDING", (0, 0), (-1, -1), 0) for side in ("TOP", "BOTTOM", "LEFT", "RIGHT")
    ]))
    return row

def role(title, dates, *points):
    return KeepTogether([
        dated_entry(title, dates),
        *(bullet(point) for point in points),
        Spacer(1, 3),
    ])

def main():
    email = "mohammadshaikhibrahim2002@gmail.com"
    github = "github.com/Mohammad-Shaikh-Ibrahim"
    portfolio = "mohammad-shaikh-ibrahim.github.io/Portfolio/"
    doc = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4, leftMargin=45, rightMargin=45,
        topMargin=38, bottomMargin=34,
        title="Mohammad Shaikh Ibrahim | Software Engineer",
        author="Mohammad Shaikh Ibrahim",
        subject="Public resume: web, mobile, and backend engineering",
        invariant=True,
    )
    story = [
        paragraph("Mohammad Shaikh Ibrahim", "name"),
        paragraph("Software Engineer | Web, Mobile &amp; APIs", "role"),
        paragraph(f'Jenin, Palestine &nbsp; | &nbsp; <link href="mailto:{email}" color="#171717">{email}</link>', "contact"),
        paragraph(f'<link href="https://{github}" color="#171717">{github}</link> &nbsp; | &nbsp; <link href="https://{portfolio}" color="#171717">{portfolio}</link>', "contact"),

        paragraph("PROFILE", "section"),
        paragraph("Software engineer with about two years of hands-on experience, including internships. Frontend is my strongest area. I build React dashboards and React Native mobile experiences, connect them to Python APIs, and take features from design through testing and release preparation."),

        paragraph("PROFESSIONAL EXPERIENCE", "section"),
        role("Software Engineer | Alpha Omega Engineering", "Jul 2025 - Present",
             "Deliver features for a digital health product across mobile, web dashboards, and backend APIs.",
             "Translate designs into responsive React and TypeScript interfaces, and integrate React Native flows with backend services.",
             "Improved a mobile daily check-in so users can save updates and edit past entries."),
        role("Front-End Intern | Alpha Omega", "Apr 2025 - Jun 2025",
             "Built responsive interfaces and reusable components using React, TypeScript, Material UI, and React Hook Form."),
        role("Front-End Intern | ASAL Technology", "Jul 2024 - Oct 2024",
             "Built responsive React interfaces and integrated APIs to fetch and display dynamic content."),

        paragraph("TECHNICAL SKILLS", "section"),
        paragraph("<b>Web:</b> React, TypeScript, JavaScript, Material UI, Redux Toolkit"),
        paragraph("<b>Data &amp; forms:</b> TanStack Query, React Hook Form"),
        paragraph("<b>Mobile:</b> React Native &nbsp; | &nbsp; <b>Backend:</b> Python, FastAPI, PostgreSQL"),
        paragraph("<b>Tools:</b> Git, GitHub, Figma-to-UI, monday.com"),

        paragraph("SELECTED PROJECTS", "section"),
        paragraph('<b>SAKINAH | Clinic workflow demo.</b> Built a bilingual React demo for scheduling and patient records with RTL layouts and fictional data. <link href="https://mohammad-shaikh-ibrahim.github.io/SAKINAH/" color="#171717"><u>Live demo</u></link>'),

        paragraph('<b>Khutwa Board.</b> Local-first React and TypeScript board with drag-and-drop, checklists and light/dark themes. <link href="https://mohammad-shaikh-ibrahim.github.io/KhutwaBoard/" color="#171717"><u>Live demo</u></link>'),
        paragraph("EDUCATION", "section"),
        dated_entry("Computer Systems Engineering | Arab American University - Palestine", "Nov 2020 - Mar 2025"),
        paragraph("<b>Capstone:</b> Prototyped an infant-monitoring system that combined camera, audio, and temperature inputs with a Flask backend and caregiver notifications."),

        paragraph("LANGUAGES", "section"),
        paragraph("Arabic and English"),
    ]
    doc.build(story)

if __name__ == "__main__":
    main()
