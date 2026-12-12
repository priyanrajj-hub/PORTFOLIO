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
        '<b>Location:</b> Namakkal &amp; Chennai, TN, India &nbsp;|&nbsp; '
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
        "Second-year B.Tech Computer and Communication Engineering (Sem IV) student at Amrita Vishwa Vidyapeetham, Chennai, "
        "concurrently pursuing two online BS degrees in <b>Data Science &amp; Applications (IIT Madras)</b> and "
        "<b>Data Science &amp; AI (IIT Guwahati)</b>. Interdisciplinary systems engineer building complete, verifiable solutions: "
        "edge ML inference kernels (C++17, Rust FFI, Raspberry Pi 4), custom sensor hardware (ESP32-S3, FDC1004, EIS), "
        "Atlassian Forge AI apps, autonomous 4WD OpenCV robotics, and deployed full-stack cloud platforms (29 public repos, 18+ live apps). "
        "Team Leader for Smart India Hackathon 2026 (Team META MONKEY) and Webmaster at IEEE Amrita Chennai. "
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
        ("Programming Languages:", "Python, C, C++17, Rust (C-ABI FFI), TypeScript, JavaScript, Dart, SQL, HTML5/CSS3"),
        ("Machine Learning &amp; Data:", "scikit-learn (Random Forest, Isolation Forest), LightGBM, Conformal Prediction, Hybrid RAG (BM25/TF-IDF), Purged Walk-Forward Validation, OpenCV, Qiskit, Sentinel Hub NDVI"),
        ("Embedded Systems &amp; Hardware:", "Raspberry Pi 4, ESP32 / ESP32-S3, Arduino Uno, FDC1004 Capacitive, AD9833 Waveform Gen, ADS1115 ADC, 500ms Pulse Watchdog, BLE 5.0, Multi-Sensor Arrays"),
        ("Web, Backend &amp; Cloud:", "React 19, Next.js 15, Three.js, FastAPI, WebSockets, Express, Atlassian Forge / Rovo / MCP, Firebase, PostgreSQL, Redis, Flutter, Vercel, Kubernetes/Helm"),
        ("Engineering Practice &amp; Security:", "Git/GitHub Actions CI/CD, Pytest, Vitest, Playwright E2E, CodeQL, Docker, Linux, Security Auditing (Firestore Rules, Server-Side RBAC)"),
        ("Core Computer Science:", "Data Structures &amp; Algorithms (FIFO Queues, Dynamic Linked Lists, Hash Tables, Graphs), LinUCB Bandits (Sherman-Morrison), OS CPU Scheduling")
    ]
    for cat, items in skills_data:
        p = Paragraph(f"<b>{cat}</b> {items}", body_style)
        story.append(p)
    story.append(Spacer(1, 2))

    # --- KEY SYSTEMS & AI PROJECTS ---
    story.extend(section_divider("Key Engineering & AI Projects"))

    projects = [
        {
            "name": "Raspberry Pi 4 Edge Network Intrusion Detection (Two-Stage ML Cascade)",
            "meta": "ML-PROJECT- | Python 3.12, C++17 &amp; Rust FFI, scikit-learn (RF + IF), FastAPI, Gemini AI, React 19 | rpi4-edge-ids.vercel.app",
            "bullets": [
                "Architected a local-first IDS across 180,000 CSE-CIC-IDS2018 flows combining supervised RandomForest classification with unsupervised IsolationForest zero-day anomaly scoring.",
                "Accelerated inference 600x (~20.8 microseconds/window, &gt;49,000 windows/sec) using C++17 and Rust C-ABI FFI native kernels alongside a Gemini AI Security Analyst SOC dashboard."
            ]
        },
        {
            "name": "SHIPMIND AI - Atlassian Forge Context &amp; Decision Intelligence",
            "meta": "Atlassian Codegeist 2026 | Atlassian Forge, React Custom UI, TypeScript, Rovo Agents, MCP | shipmind-ai-beta.vercel.app",
            "bullets": [
                "Engineered an Atlassian Forge platform connecting Jira issues, Confluence ADRs, dependency graphs, Rovo Agents, and Teamwork Graph for source-cited engineering risk detection.",
                "Built a 9-screen React Custom UI console with Conflict Checker, Dependency Graph, and Rovo/MCP simulation deployed on Vercel."
            ]
        },
        {
            "name": "Amrita CCE Sem IV - Attendance, Timetable &amp; Cited AI PWA",
            "meta": "CCE-SEM-4- | Next.js, TypeScript, Gemini Hybrid RAG, Output Verification Guard, PWA | cce-sem4-attendance-ai.vercel.app",
            "bullets": [
                "Built a mobile-first PWA enforcing exact integer R.12 attendance rules (80% safety target, 75% floor) across 90 synced instructional days with offline service worker and .ics export.",
                "Implemented a zero-PII Gemini function-calling RAG assistant protected by a deterministic output guard verifying every number and date against tool outputs."
            ]
        },
        {
            "name": "Meta Monkey - 4WD Autonomous Green-Line Robot &amp; Web Simulator",
            "meta": "VIT Clash of Commits (MLH / IEEE RAS) | Raspberry Pi 4, OpenCV, Arduino Uno C++, CodeQL | meta-monkey-4wd-robot.vercel.app",
            "bullets": [
                "Engineered split-compute robotics: Raspberry Pi 4 OpenCV HSV dual-band centroid tracking + PID steering paired with an Arduino Uno enforcing a 500 ms pulse watchdog and latched E-Stop.",
                "Achieved 93% automated test coverage with CI/CodeQL pipelines and an interactive client-side simulator on Vercel."
            ]
        },
        {
            "name": "J.A.R.V.I.S. AI Terminal &amp; Royals Intelligence OS (SupeRR Selector S2)",
            "meta": "Python, FastAPI, Next.js 14, Three.js / LW Charts, Purged Walk-Forward ML, Pytest | jarvis-ai-stockmarket.vercel.app",
            "bullets": [
                "Built multi-asset market terminal combining 4 deterministic quant engines, purged TimeSeriesSplit ML with NSE statutory cost backtesting, HMAC paper trading, and grounded Hybrid RAG.",
                "Shipped Royals Intelligence OS (dashboard-omega-henna-36.vercel.app) for Rajasthan Royals &amp; Unstop S2 with 90% CI pressure analytics, AI copilot, 3D WebGL stadium, and 15 Pytests."
            ]
        },
        {
            "name": "AGRISENSE (Canopy) &amp; Low-Cost Battery EIS Rig",
            "meta": "Hardware &amp; Satellite Capstones | Python, ESP32-S3, FDC1004, AD9833/ADS1115, Conformal Prediction | Vercel",
            "bullets": [
                "Merged Sentinel Hub NDVI satellite time series with ESP32-S3 FDC1004 leaf capacitance and INMP441 acoustic sensors in AGRISENSE using calibrated conformal prediction (7 MLOps commits).",
                "Built an INR 2,500 ($30) ESP32 + AD9833 + ADS1115 Battery EIS analyzer estimating State of Health and dendrite short-circuits via Random Forest (chemistryproject-jade.vercel.app)."
            ]
        },
        {
            "name": "APAAR-Verify (SIH 2026), AI-DAX Lite OS Scheduler &amp; BLE Attendance",
            "meta": "Team Leader (SIH Idea ID 225558) | Next.js 15, FastAPI Microservices, LinUCB Bandits, Flutter/Firebase",
            "bullets": [
                "Led team META MONKEY building APAAR-Verify (apaar-verify-seven.vercel.app): Next.js 15 + 4 FastAPI microservices, 12 Indian languages + RTL, WCAG 2.2 AA, 82% pytest-cov &amp; Playwright E2E.",
                "Built AI-DAX Lite LinUCB O(d^2) OS scheduler (79 Pytests, FastAPI WebSockets) and zero-trust BLE 5.0 rotating-nonce attendance system with Firestore security rule hardening."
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
        ("Atlassian Codegeist 2026", "Built SHIPMIND AI — Atlassian Forge engineering context intelligence, Rovo Agents, Teamwork Graph &amp; MCP platform."),
        ("VIT Clash of Commits (MLH / IEEE RAS)", "Built Meta Monkey — 4WD green-line robot with Raspberry Pi 4 OpenCV vision, Arduino 500 ms watchdog &amp; web simulator."),
        ("Rajasthan Royals SupeRR Selector S2", "Architected Royals Intelligence OS — match pressure analytics, AI Copilot &amp; 3D WebGL stadium (15 Pytests)."),
        ("Smart India Hackathon 2026 (SIH)", "Team Leader, META MONKEY: Spearheading APAAR-Verify (Idea ID 225558) and AGRISENSE pitch deck."),
        ("RIT Quant-A-Thon 2026", "Engineered Qiskit quantum entanglement simulation proving CHSH S = 2.8545 and Wootters concurrence decay."),
        ("National Road Safety Hackathon 2026 (IIT Madras)", "Built DriveLegal (AI legal chatbot) and RoadWatch (road-quality computer vision and sensor monitoring)."),
        ("System Siege Hackathon (PS-005)", "Architected Web Sentinel defacement detection &amp; HTTP/TLS vulnerability platform with server-side RBAC.")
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
        "Artificial Intelligence, Machine Learning, Deep Learning, Embedded Systems, Internet of Things (IoT), Edge AI, "
        "Raspberry Pi 4, ESP32-S3, Arduino Uno, Electrochemical Impedance Spectroscopy (EIS), FDC1004, AD9833, ADS1115, "
        "Conformal Prediction, Random Forest, Isolation Forest, LightGBM, scikit-learn, OpenCV, Sentinel Hub NDVI, "
        "Purged Walk-Forward Validation, Hybrid RAG, Python, C, C++17, Rust FFI, TypeScript, JavaScript, Dart, SQL, "
        "React 19, Next.js 15, Three.js, Atlassian Forge, Rovo Agents, FastAPI, Express, PostgreSQL, Redis, Flutter, "
        "Firebase, Cloud Firestore, Docker, Kubernetes Helm, GitHub Actions CI/CD, Vercel, Pytest, Vitest, Playwright, "
        "CodeQL, Security Auditing, RBAC, Data Structures, LinUCB Bandits, Qiskit Quantum Computing, IEEE Webmaster."
    )
    story.append(Paragraph(ats_keywords, keyword_style))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Resume generated successfully at {filename}")

if __name__ == '__main__':
    target = sys.argv[1] if len(sys.argv) > 1 else 'public/resume.pdf'
    build_pdf(target)
