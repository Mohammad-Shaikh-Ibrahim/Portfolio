"""Generate the one-page public portfolio CV. Requires ReportLab."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import sys
import os
import reportlab

# Use Noto Sans when available; bundled Vera is the portable fallback.
font_root = Path(os.getenv("CV_FONT_DIR", "/usr/share/fonts/truetype/noto"))
fallback_root = Path(reportlab.__file__).resolve().parent / "fonts"
for name, suffix, fallback in [
    ("Regular", "Regular", "Vera.ttf"),
    ("Bold", "Bold", "VeraBd.ttf"),
    ("Italic", "Italic", "VeraIt.ttf"),
]:
    font = font_root / f"NotoSans-{suffix}.ttf"
    pdfmetrics.registerFont(TTFont(name, str(font if font.exists() else fallback_root / fallback)))

default_output = Path(__file__).resolve().parents[1] / "public" / "Mohammad-Shaikh-Ibrahim-CV.pdf"
out = sys.argv[1] if len(sys.argv) > 1 else str(default_output)
c=canvas.Canvas(out,pagesize=A4,pageCompression=1)
c.setAuthor('Mohammad Shaikh Ibrahim')
c.setTitle('Mohammad Shaikh Ibrahim | Software Engineer')
W,H=A4
L,R=29,W-29
ink=HexColor('#131313')
c.setFillColor(ink); c.setStrokeColor(ink)
def measure(s,font='Regular',size=11): return pdfmetrics.stringWidth(s,font,size)
def write(s,x,y,font='Regular',size=11):
    assert x+measure(s,font,size)<=R+.5,(s,x)
    c.setFont(font,size); c.drawString(x,y,s)
def center(s,y,font='Regular',size=11): write(s,(W-measure(s,font,size))/2,y,font,size)
def contact(y,items):
    size=10.2; gap=18
    x=(W-sum(13+measure(s,'Regular',size) for s,_,_ in items)-gap*(len(items)-1))/2
    for s,url,kind in items:
        c.saveState();c.translate(x,y+0.5);c.setLineWidth(.85)
        if kind=='mail':
            c.rect(0,0,9,6);c.lines([(0,6,4.5,2.5),(4.5,2.5,9,6)])
        elif kind=='pin':
            c.circle(4.5,4,2.8);c.circle(4.5,4,.75,fill=1);c.line(4.5,1.2,4.5,-1)
        elif kind=='code':
            c.lines([(3,6,0,3),(0,3,3,0),(6,6,9,3),(9,3,6,0),(5.3,7,3.7,-1)])
        else:
            c.lines([(1,1,7,7),(4,7,7,7),(7,7,7,4)])
            c.rect(0,0,8,8)
        c.restoreState()
        write(s,x+13,y,'Regular',size)
        if url: c.linkURL(url,(x,y-2,x+13+measure(s,'Regular',size),y+9),relative=0,thickness=0)
        x+=13+measure(s,'Regular',size)+gap
center('Mohammad Shaikh Ibrahim',H-56,'Bold',23)
center('Software Engineer | Web, Mobile & APIs',H-78,'Italic',13.4)
base='https://mohammad-shaikh-ibrahim.github.io'
gh='https://github.com/Mohammad-Shaikh-Ibrahim'
mail='mohammadshaikhibrahim2002@gmail.com'
contact(H-101,[(mail,'mailto:'+mail,'mail'),('Jenin, Palestine',None,'pin')])
contact(H-119,[('github.com/Mohammad-Shaikh-Ibrahim',gh,'code'),('Portfolio',base+'/Portfolio/','link')])
y=H-153
def section(label):
    global y
    write(label,L,y,'Bold',12.6)
    c.setLineWidth(.95);c.line(L,y-4,R,y-4)
    y-=23
def para(s,x=L,lead=15.7,size=11.1,bullet=False):
    global y
    words=s.split()
    line=''
    if bullet:
        c.circle(L+5,y+3,1.15,fill=1); x=L+13
    for word in words:
        new=(line+' '+word).strip()
        if measure(new,'Regular',size)>R-x:
            write(line,x,y,size=size)
            y-=lead;line=word
        else: line=new
    if line:
        write(line,x,y,size=size);y-=lead
def job(org,time,role):
    global y
    write(org,L,y,'Bold',11.2);write(time,R-measure(time,'Regular',10.2),y,'Regular',10.2)
    y-=17;write(role,L,y,'Italic',10.7);y-=17
def skill(label,s):
    global y
    write(label,L,y,'Bold',10.75)
    write(s,L+measure(label,'Bold',10.75)+4,y,'Regular',10.75)
    y-=17
def project(name,description,label,url):
    global y
    write(name,L,y,'Bold',11.1)
    x=R-measure(label,'Regular',9.7)
    write(label,x,y,'Regular',9.7)
    c.setLineWidth(.4); c.line(x,y-2,R,y-2)
    c.linkURL(url,(x,y-3,R,y+9),relative=0,thickness=0)
    y-=17
    para(description)
    y-=7
section('Summary')
para('Software engineer with about two years of experience, including internships. I build React dashboards and React Native features, integrate them with Python APIs, and take features from design through testing and release preparation.')
y-=10
section('Education')
job('Arab American University, Palestine','Nov 2020 - Mar 2025','Computer Systems Engineering')
y-=3
section('Skills')
skill('Web:','React, TypeScript, JavaScript, HTML, CSS, Material UI, Redux Toolkit')
skill('Mobile, data & forms:','React Native, TanStack Query, React Hook Form')
skill('Backend & tools:','Python, FastAPI, PostgreSQL, Git, GitHub, Figma, monday.com')
y-=4
section('Professional Experience')
job('Alpha Omega Engineering','Jul 2025 - Present','Software Engineer')
para('Deliver digital health features across React Native, React dashboards, and API integrations, taking work from design and implementation through testing and release preparation.',bullet=True)
para('Improved the mobile Daily Summary so patients can save updates and edit past entries.',bullet=True)
y-=5
job('Alpha Omega Engineering','Apr 2025 - Jun 2025','Frontend Engineering Intern')
para('Built reusable React and TypeScript interfaces with Material UI and React Hook Form.',bullet=True)
y-=5
job('ASAL Technology','Jul 2024 - Oct 2024','Frontend Development Intern')
para('Built responsive React interfaces and integrated APIs to display dynamic content.',bullet=True)
y-=5
section('Projects')
project('Sakinah | Clinic Workflow Demo','Built a bilingual React demo for appointment scheduling and fictional patient records, with Arabic right-to-left navigation.','Live demo',base+'/SAKINAH/')
project('Khutwa | Task Planning Workspace','Built a local-first React and TypeScript workspace with drag-and-drop Kanban, sprint planning, and printable progress reports.','Live demo',base+'/Khutwa/')
project('Smart Crib | University Capstone','Prototyped infant monitoring using camera, audio, and temperature inputs, with a Flask backend and caregiver notifications.','Source code',gh+'/SeniorProject-Smart_Crib_For_Infants')
y-=1
section('Languages')
x=L
for s in ('English','Arabic'):
    w=measure(s,'Regular',10.3)+18
    c.setLineWidth(.65);c.roundRect(x,y-6,w,21,2.2)
    write(s,x+9,y+1,'Regular',10.3); x+=w+8
assert y-6>=26,y
print('bottom margin',round(y-6,1))
c.save()
