import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and print 'Page X of Y' in footer.
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_footer(num_pages)
            super().showPage()
        super().save()

    def draw_footer(self, page_count):
        self.saveState()
        self.setFont("Times-Roman", 8)
        self.setFillColor(colors.HexColor("#475569"))
        
        # Header on page 2+
        if self._pageNumber > 1:
            self.drawString(36, 814, "PRIYANRAJ J - Curriculum Vitae")
            self.drawRightString(A4[0] - 36, 814, "AI, Data Science & Embedded Systems")
            self.setStrokeColor(colors.HexColor("#CBD5E1"))
            self.setLineWidth(0.5)
            self.line(36, 808, A4[0] - 36, 808)
        
        # Footer
        footer_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(A4[0] - 36, 16, footer_text)
        self.drawString(36, 16, "Priyanraj J | priyanrajj@gmail.com | Portfolio: priyanrajj-hub.github.io/PORTFOLIO")
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.5)
        self.line(36, 25, A4[0] - 36, 25)
        self.restoreState()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=26,
        bottomMargin=28
    )

    styles = getSampleStyleSheet()
    styles['Normal'].fontName = 'Times-Roman'
    styles['Normal'].fontSize = 8.5
    styles['Normal'].leading = 11

    # Colors - Clean ATS Monochrome / Classical High-Contrast
    c_primary = colors.HexColor("#0F172A")    # Pure Deep Charcoal/Black
    c_accent = colors.HexColor("#1E293B")     # Dark Slate Rule
    c_body = colors.HexColor("#0F172A")       # High ATS Contrast
    c_muted = colors.HexColor("#334155")      # Muted Dark Slate
    c_link = colors.HexColor("#0F172A")       # Standard link color

    # Typography styles - Universal Times New Roman
    name_style = ParagraphStyle(
        'NameStyle',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=19,
        leading=22,
        textColor=c_primary
    )

    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=10,
        leading=13,
        textColor=c_primary
    )

    contact_style = ParagraphStyle(
        'ContactStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8.5,
        leading=11.5,
        textColor=c_muted
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=10.5,
        leading=13,
        textColor=c_primary,
        spaceBefore=5,
        spaceAfter=2,
        keepWithNext=True
    )

    subheading_style = ParagraphStyle(
        'Subheading',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=9.5,
        leading=12,
        textColor=c_primary
    )

    subheading_right = ParagraphStyle(
        'SubheadingRight',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=9,
        leading=12,
        textColor=c_primary,
        alignment=2
    )

    meta_style = ParagraphStyle(
        'MetaStyle',
        parent=styles['Normal'],
        fontName='Times-Italic',
        fontSize=8.5,
        leading=10.5,
        textColor=c_muted
    )

    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8.5,
        leading=11,
        textColor=c_body,
        spaceAfter=1.5
    )

    bullet_style = ParagraphStyle(
        'BulletStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8.5,
        leading=11,
        textColor=c_body,
        leftIndent=11,
        firstLineIndent=-11,
        spaceAfter=1.5
    )

    keyword_style = ParagraphStyle(
        'KeywordStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=7,
        leading=8.5,
        textColor=colors.HexColor("#64748B"),  # Readable subtle slate
        leftIndent=0,
        spaceBefore=2
    )

    story = []

    def section_divider(title):
        p = Paragraph(title.upper(), section_heading)
        hr = HRFlowable(width="100%", thickness=0.8, color=c_primary, spaceBefore=1, spaceAfter=3)
        return [p, hr]

    # --- HEADER ---
    header_left = [
        Paragraph("PRIYANRAJ J", name_style),
        Paragraph("AI, DATA SCIENCE &amp; EMBEDDED SYSTEMS ENGINEER", title_style),
    ]
    
    contacts_html = (
        '<b>Location:</b> Chennai, Tamil Nadu, India &nbsp;|&nbsp; '
        '<b>Email:</b> <a href="mailto:priyanrajj@gmail.com" color="#0F172A"><u>priyanrajj@gmail.com</u></a><br/>'
        '<b>Portfolio:</b> <a href="https://priyanrajj-hub.github.io/PORTFOLIO/" color="#0F172A"><u>priyanrajj-hub.github.io/PORTFOLIO</u></a> &nbsp;|&nbsp; '
        '<b>LinkedIn:</b> <a href="https://linkedin.com/in/priyanraj" color="#0F172A"><u>linkedin.com/in/priyanraj</u></a><br/>'
        '<b>GitHub:</b> <a href="https://github.com/priyanrajj-hub" color="#0F172A"><u>github.com/priyanrajj-hub</u></a> &nbsp;|&nbsp; '
        '<b>LeetCode:</b> <a href="https://leetcode.com/PRIYANRAJ" color="#0F172A"><u>leetcode.com/PRIYANRAJ</u></a>'
    )
    header_right = [
        Paragraph(contacts_html, contact_style)
    ]

    header_table = Table(
        [[header_left, header_right]],
        colWidths=[240, A4[0] - 72 - 240]
    )
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(header_table)
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_primary, spaceBefore=3, spaceAfter=4))

    # --- PROFESSIONAL SUMMARY ---
    story.extend(section_divider("Professional Summary"))
    summary_text = (
        "First-year B.Tech Computer and Communication Engineering student at Amrita Vishwa Vidyapeetham, Chennai, "
        "concurrently pursuing two online BS degrees in <b>Data Science &amp; Applications (IIT Madras)</b> and "
        "<b>Data Science &amp; AI (IIT Guwahati)</b>. Interdisciplinary systems engineer building complete, verifiable solutions: "
        "custom sensor hardware (ESP32, capacitive sensing, EIS), resilient data pipelines (Sentinel Hub satellite time series), "
        "statistically calibrated machine learning (conformal prediction), thoroughly tested backends, and deployed cloud dashboards. "
        "Team Leader for Smart India Hackathon 2026 (Team META MONKEY) and active IEEE contributor. "
        "Seeking a <b>Summer 2027 Internship</b> in AI/ML, Data Science, Embedded Systems, or Software Engineering."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 2))

    # --- EDUCATION ---
    story.extend(section_divider("Education"))

    edu_items = [
        (
            "Amrita Vishwa Vidyapeetham, Chennai Campus",
            "2025 - 2029 (Expected)",
            "B.Tech in Computer and Communication Engineering (CCE)",
            "Coursework: Data Structures, Numerical Methods (23MAT210), Chemistry (Battery Design, Electrochemistry, XRD), Capstone (ADP)"
        ),
        (
            "Indian Institute of Technology Madras",
            "Online (In Progress)",
            "BS in Data Science and Applications (Foundation Level)",
            "Coursework: Statistics for Data Science II, Mathematics for Data Science II, Foundations of Data Science"
        ),
        (
            "Indian Institute of Technology Guwahati",
            "Online (In Progress)",
            "BS in Data Science and Artificial Intelligence",
            "Foundational curriculum in computational data science, mathematical statistics, and algorithmic AI paradigms"
        )
    ]

    for inst, period, degree, courses in edu_items:
        t = Table(
            [[Paragraph(inst, subheading_style), Paragraph(period, subheading_right)],
             [Paragraph(degree, meta_style), Paragraph("", subheading_right)]],
            colWidths=[380, A4[0] - 72 - 380]
        )
        t.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'TOP'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('TOPPADDING', (0,0), (-1,-1), 0),
            ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(t)
        story.append(Paragraph(courses, body_style))
        story.append(Spacer(1, 1.5))

    # --- TECHNICAL SKILLS ---
    story.extend(section_divider("Technical Skills"))
    skills_data = [
        ("Programming Languages:", "Python, C, C++, JavaScript, TypeScript, Dart, SQL, HTML5/CSS3"),
        ("Machine Learning &amp; Data:", "scikit-learn (Random Forest), LightGBM, Conformal Prediction, NDVI Satellite Time Series (Sentinel Hub), Walk-Forward Validation, RAG Pipelines, Model Evaluation"),
        ("Embedded Systems &amp; Hardware:", "ESP32, Arduino, FDC1004 Capacitive Sensing, AD9833 Waveform Generator, ADS1115 ADC, DHT11, MQ Gas, LDR, Rain, Sound, IR &amp; Ultrasonic Sensors, Wiring &amp; Documentation"),
        ("Web, Backend &amp; Cloud:", "React 19, Three.js, Flask, FastAPI, Streamlit, Node.js, REST APIs, Firebase (Firestore, Auth), SQLite, Flutter, Vercel, GitHub Pages"),
        ("Engineering Practice &amp; Security:", "Git/GitHub, GitHub Actions CI/CD, Automated Testing, Linux, MLOps Validation, Security Auditing (Firestore Security Rules, RBAC, Vulnerability Analysis)"),
        ("Core Computer Science:", "Data Structures &amp; Algorithms (FIFO Queues, Dynamic Linked Lists, Graphs), LeetCode Practice, OS CPU Scheduling Concepts")
    ]
    for cat, items in skills_data:
        p = Paragraph(f"<b>{cat}</b> {items}", body_style)
        story.append(p)
    story.append(Spacer(1, 2))

    # --- KEY SYSTEMS & AI PROJECTS ---
    story.extend(section_divider("Key Engineering & AI Projects"))

    projects = [
        {
            "name": "AGRISENSE - Multi-Layer Smart Plant Health Monitoring",
            "meta": "Capstone (ADP) | Team of 3 (Mentor: Dr. Gayathri M) | Python, ESP32, Sentinel Hub, scikit-learn, Vercel",
            "bullets": [
                "Engineered a two-layer plant stress detection system: macro field-level Sentinel Hub NDVI satellite time series coupled with an in-situ ESP32 edge node utilizing FDC1004 capacitive sensing for leaf dielectric moisture signals.",
                "Trained a 3-class plant stressor classifier with <b>conformal prediction</b>, reporting statistically calibrated confidence sets rather than brittle single labels to prevent agricultural false alarms.",
                "Structured ML pipeline with 7 merged validation commits: geo-spatial bounding-box matching, model-starvation checks, trainer exit guarantees, and live pipeline status telemetry.",
                "Deployed real-time dashboard on Vercel; authored IEEE-style methodology paper, hardware feasibility report, wiring diagrams, and pitch deck for Smart India Hackathon 2026."
            ]
        },
        {
            "name": "Low-Cost Electrochemical Impedance Spectroscopy (EIS) Rig for Li-Ion Batteries",
            "meta": "Chemistry Capstone | Open Source (MIT) | Python, ESP32, AD9833, ADS1115, scikit-learn",
            "bullets": [
                "Architected an affordable INR 2,500 ($30) low-frequency EIS hardware demonstrator pairing an ESP32 with an AD9833 programmable waveform generator and ADS1115 16-bit ADC, reducing test bench costs by 90%+.",
                "Developed a Random Forest pipeline analyzing frequency-dependent impedance response to estimate Battery State of Health (SoH) and isolate internal short-circuit signatures from dendrite growth and SEI-layer thickening.",
                "Published hardware schematics, firmware, and Python analytics open-source to democratize battery degradation research."
            ]
        },
        {
            "name": "APAAR-Verify - Student Academic ID Verification Platform",
            "meta": "Smart India Hackathon 2026 | Team Leader, META MONKEY | AI/ML, Cloud, React, Vercel",
            "bullets": [
                "Leading team META MONKEY for SIH 2026 (Idea ID 225558, AICTE Academic ID Verification problem statement in the AI/ML &amp; Cloud category).",
                "Spearheading problem research, system architecture, automated student verification pipeline, and cloud deployment."
            ]
        },
        {
            "name": "BLE Campus Attendance Platform with Automated Security Hardening",
            "meta": "Amrita University | Flutter, Dart, Firebase (Firestore, Auth), GitHub Actions CI/CD",
            "bullets": [
                "Engineered a Bluetooth Low Energy (BLE) mobile attendance tracking application for automated campus classroom check-ins.",
                "Conducted deep vulnerability auditing and eliminated critical attack vectors: privilege escalation, self-approval bypasses, PII leakage, and UID truncation; hardened Firestore security rules and client-side authentication.",
                "Integrated automated APK static analysis and end-to-end continuous delivery pipeline using GitHub Actions."
            ]
        },
        {
            "name": "Ada - 3D Holographic AI Companion & Financial Market Analyst",
            "meta": "Full-Stack AI Project | React 19, Three.js, VRM Avatar, Zustand, Web Scraping API",
            "bullets": [
                "Built full-stack interactive companion featuring a 3D VRM avatar with real-time facial expressions, morph targets, custom shaders, and glassmorphic HUD.",
                "Implemented an automated web-scraping extraction API that sanitizes DOM trees, extracts tabular financial metrics, and feeds an episodic conversational memory engine that stores and recalls user context."
            ]
        },
        {
            "name": "MarketMind - AI Quantitative Market Analyser & Pedagogical Platform",
            "meta": "Algorithmic Platform | FastAPI, Streamlit, LightGBM, RAG Pipeline, Walk-Forward Validation",
            "bullets": [
                "Developed quantitative trading analysis and tutoring suite powered by LightGBM and a RAG-based algorithmic teacher, validated by 10 passing automated test suites.",
                "Executed rigorous walk-forward out-of-sample backtesting on NIFTY 50, SPY, and BTC-USD, transparently reporting strategy boundaries to prevent overfitting."
            ]
        },
        {
            "name": "Interactive 3D Systems Engineering Portfolio & J.A.R.V.I.S. Mainframe",
            "meta": "Production Deployment | React 19, TypeScript, Three.js, Tailwind v4, Vercel Edge, GitHub Actions",
            "bullets": [
                "Engineered high-performance portfolio featuring an interactive Three.js 3D core, dual-persona voice interface, CLI terminal emulator, and real-time GitHub telemetry.",
                "Protected Gemini API keys behind a serverless Edge proxy (/api/chat) with IP rate limiting and sanitized inputs; automated deployment to GitHub Pages and Vercel."
            ]
        },
        {
            "name": "Campus Helpdesk Management System & 3D Memory Visualizer",
            "meta": "Core Data Structures Project | C, Pointers, Dynamic Linked Lists, WebGL 3D, Vercel",
            "bullets": [
                "Implemented a high-performance dynamic linked list FIFO queue in C for lab, network, and ID service routing with O(1) enqueue and O(N) query handling.",
                "Built an accompanying interactive 3D WebGL pointer-memory visualizer demonstrating heap allocation and pointer re-linking in real time."
            ]
        }
    ]

    for p in projects:
        p_story = [
            Paragraph(p["name"], subheading_style),
            Paragraph(p["meta"], meta_style)
        ]
        for b in p["bullets"]:
            p_story.append(Paragraph(f"&bull; {b}", bullet_style))
        p_story.append(Spacer(1, 2))
        story.append(KeepTogether(p_story))

    # --- HACKATHONS & COMPETITIONS ---
    story.extend(section_divider("Hackathons & Technical Competitions"))
    hackathons = [
        ("Smart India Hackathon 2026 (SIH)", "Team Leader, META MONKEY: Spearheading APAAR-Verify platform; also prepared AGRISENSE pitch deck."),
        ("RIT Quant-A-Thon 2026", "Engineered Qiskit quantum entanglement simulation analyzing correlation statistics with project deployment."),
        ("National Road Safety Hackathon 2026 (IIT Madras)", "Built DriveLegal (AI legal chatbot) and RoadWatch (road-quality computer vision and sensor monitoring)."),
        ("System Siege Hackathon (PS-005)", "Architected defacement detection platform; performed diagnostic security audits and published formal vulnerability report."),
        ("Business & Strategy Case Competitions", "LEGO India Market-Entry (IIT BHU The Big Brand Theory); Futurepreneurs 2026 Rajneeti; Sundaram Pitch Fest Propensity Model."),
        ("Engineering Shark Tank (Amrita IEEE CASS/SPS)", "Hardware Demonstrator: Pitched embedded edge sensing hardware prototype to faculty and industry jury.")
    ]
    for title, desc in hackathons:
        story.append(Paragraph(f"&bull; <b>{title}:</b> {desc}", bullet_style))
    story.append(Spacer(1, 2))

    # --- LEADERSHIP, OPEN SOURCE & ACTIVITIES ---
    story.extend(section_divider("Leadership, Open Source & Activities"))
    activities = [
        ("IEEE Student Branch Member & Webmaster (Amrita Chennai):", "Direct technical infrastructure, web portals, event technical logistics, and promotional design for IEEE student chapters."),
        ("Open-Source Maintainer:", "Publish MIT-licensed repositories with automated GitHub Actions CI/CD pipelines, MLOps testing, and open hardware documentation."),
        ("Team Leader (SIH 2026):", "Coordinate system design, AI data pipelines, hardware interfacing, and weekly milestones across multi-disciplinary student teams."),
        ("Competitive Programming:", "Active algorithmic problem solving on LeetCode (leetcode.com/PRIYANRAJ), Codeforces, and AtCoder with focus on data structures and graph algorithms.")
    ]
    for role, detail in activities:
        story.append(Paragraph(f"&bull; <b>{role}</b> {detail}", bullet_style))
    story.append(Spacer(1, 2))

    # --- ATS TECHNICAL KEYWORD INDEX (CORE COMPETENCY TAXONOMY) ---
    story.extend(section_divider("Core Competency & Technical Keyword Index"))
    ats_keywords = (
        "<b>Indexed Technologies &amp; Competencies for ATS Parsing:</b> "
        "Artificial Intelligence, Machine Learning, Deep Learning, Embedded Systems, Internet of Things (IoT), TinyML, Edge AI, "
        "ESP32, Arduino, Microcontroller Firmware, Electrochemical Impedance Spectroscopy (EIS), Capacitive Sensing, FDC1004, "
        "AD9833 Signal Generator, ADS1115 ADC, Analog Sensors, Circuit Prototyping, Conformal Prediction, Random Forest, LightGBM, "
        "scikit-learn, Sentinel Hub, Satellite Remote Sensing, NDVI Time Series, Walk-Forward Validation, Model Evaluation, MLOps, "
        "Python, C, C++, JavaScript, TypeScript, Dart, SQL, React 19, Three.js, VRM Shaders, Flutter, FastAPI, Flask, Streamlit, "
        "Node.js, RESTful APIs, Firebase, Cloud Firestore, Firebase Authentication, SQLite, Linux Shell, Git, GitHub Actions CI/CD, "
        "Vercel Deployment, Automated Testing, Security Auditing, Role-Based Access Control (RBAC), Data Structures and Algorithms, "
        "FIFO Queues, Dynamic Linked Lists, Graph Traversal, CPU Scheduling Algorithms, Quantum Entanglement Simulation (Qiskit), "
        "Smart India Hackathon 2026, IEEE Active Member, LeetCode Problem Solving."
    )
    story.append(Paragraph(ats_keywords, keyword_style))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Resume generated successfully at {filename}")

if __name__ == '__main__':
    target = sys.argv[1] if len(sys.argv) > 1 else 'public/resume.pdf'
    build_pdf(target)
