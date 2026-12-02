"""Build the one-page public portfolio CV. Requires reportlab."""
from pathlib import Path

import reportlab
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Mohammad-Shaikh-Ibrahim-CV.pdf"

INK = HexColor("#101621")
TEXT = HexColor("#424f62")
ACCENT = HexColor("#1645a2")

# Embed ReportLab’s bundled, freely licensed fonts for consistent rendering.
FONT_DIR = Path(reportlab.__file__).resolve().parent / "fonts"
pdfmetrics.registerFont(TTFont("ResumeSans", FONT_DIR / "Vera.ttf"))
pdfmetrics.registerFont(TTFont("ResumeSansBold", FONT_DIR / "VeraBd.ttf"))
pdfmetrics.registerFontFamily("ResumeSans", normal="ResumeSans", bold="ResumeSansBold")

def style(name, size, leading, *, color=TEXT, bold=False, **options):
    return ParagraphStyle(
        name, fontName="ResumeSansBold" if bold else "ResumeSans",
        fontSize=size, leading=leading, textColor=color, alignment=TA_LEFT,
        **options,
    )

STYLES = {
    "name": style("name", 30, 34, bold=True, color=INK, spaceAfter=3),
    "role": style("role", 13, 17, color=ACCENT, bold=True, spaceAfter=8),
    "contact": style("contact", 9, 13, spaceAfter=3),
    "section": style("section", 10.5, 15, color=ACCENT, bold=True,
                     spaceBefore=8, spaceAfter=6, keepWithNext=True),
    "entry": style("entry", 10.5, 14, bold=True, color=INK, spaceAfter=1),
    "date": style("date", 9, 12, spaceAfter=2),
    "body": style("body", 10.5, 15, spaceAfter=2),
    "bullet": style("bullet", 10.5, 14.25, leftIndent=10, bulletIndent=0,
                    spaceAfter=2),
}

def paragraph(text, kind="body"):
    return Paragraph(text, STYLES[kind])

def bullet(text):
    return Paragraph(text, STYLES["bullet"], bulletText="•")

def role(title, dates, *points):
    return KeepTogether([
        paragraph(title, "entry"),
        paragraph(dates, "date"),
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
        paragraph(f'Jenin, Palestine &nbsp; | &nbsp; <link href="mailto:{email}" color="#1645a2">{email}</link>', "contact"),
        paragraph(f'<link href="https://{github}" color="#1645a2">{github}</link> &nbsp; | &nbsp; <link href="https://{portfolio}" color="#1645a2">{portfolio}</link>', "contact"),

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

        paragraph("SELECTED PROJECT", "section"),
        paragraph('<b>SAKINAH | Clinic workflow demo.</b> Built a responsive Arabic/English React frontend for appointment scheduling and patient management, with RTL layouts and fictional data. <link href="https://mohammad-shaikh-ibrahim.github.io/SAKINAH/" color="#1645a2"><u>Live demo</u></link>'),

        paragraph("EDUCATION", "section"),
        paragraph("Computer Systems Engineering | Arab American University - Palestine", "entry"),
        paragraph("Nov 2020 - Mar 2025", "date"),
        paragraph("<b>Capstone:</b> Prototyped an infant-monitoring system that combined camera, audio, and temperature inputs with a Flask backend and caregiver notifications."),

        paragraph("LANGUAGES", "section"),
        paragraph("Arabic and English"),
    ]
    doc.build(story)

if __name__ == "__main__":
    main()
