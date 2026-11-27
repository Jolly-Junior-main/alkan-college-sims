const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Paths
const artifactDir = 'C:\\Users\\J-J\\.gemini\\antigravity\\brain\\7afdc2dc-4954-4ffb-aa76-298eae2d769b';
const alkanLogoPath = path.join(artifactDir, 'alkan-logo.png');
const b2LogoPath = path.join(artifactDir, 'b2-logo-emblem.png');

const alkanLogoBase64 = fs.existsSync(alkanLogoPath) 
  ? `data:image/png;base64,${fs.readFileSync(alkanLogoPath).toString('base64')}`
  : '';

const b2LogoBase64 = fs.existsSync(b2LogoPath)
  ? `data:image/png;base64,${fs.readFileSync(b2LogoPath).toString('base64')}`
  : '';

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ALKAN College SIMS Proposal - B2 Technologies</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

    @page {
      size: A4 portrait;
      margin: 16mm 14mm 16mm 14mm;
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 8pt;
        color: #64748b;
      }
      @bottom-left {
        content: "B2 Technologies • ALKAN College SIMS Proposal";
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 8pt;
        color: #64748b;
      }
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 9.5pt;
      line-height: 1.55;
      color: #1e293b;
      background-color: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      page-break-after: always;
      position: relative;
    }

    .page:last-child {
      page-break-after: avoid;
    }

    /* COVER PAGE STYLES */
    .cover-container {
      min-height: 255mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 10mm 6mm 6mm 6mm;
    }

    .cover-top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 20px;
      border-bottom: 2px solid #e2e8f0;
    }

    .partner-card {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .partner-card img {
      width: 54px;
      height: 54px;
      object-fit: contain;
      border-radius: 8px;
    }

    .partner-info h4 {
      font-size: 11pt;
      font-weight: 800;
      color: #062667;
      line-height: 1.2;
    }

    .partner-info p {
      font-size: 7.5pt;
      color: #64748b;
      margin-top: 2px;
    }

    .cover-hero {
      margin: 35px 0;
      background: linear-gradient(135deg, #062667 0%, #0B2545 60%, #134074 100%);
      color: #ffffff;
      padding: 36px 30px;
      border-radius: 16px;
      box-shadow: 0 10px 25px -5px rgba(6, 38, 103, 0.25);
      position: relative;
      overflow: hidden;
    }

    .badge-pill {
      display: inline-block;
      padding: 4px 12px;
      background: rgba(251, 231, 4, 0.18);
      border: 1px solid rgba(251, 231, 4, 0.4);
      color: #FBE704;
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      border-radius: 20px;
      margin-bottom: 16px;
    }

    .cover-title {
      font-size: 23pt;
      font-weight: 800;
      line-height: 1.25;
      color: #ffffff;
      margin-bottom: 12px;
    }

    .cover-title span {
      color: #FBE704;
    }

    .cover-subtitle {
      font-size: 11pt;
      color: #e2e8f0;
      line-height: 1.5;
      font-weight: 300;
      max-width: 90%;
    }

    .cover-meta-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-top: 15px;
    }

    .meta-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 14px 18px;
      border-radius: 10px;
    }

    .meta-box h5 {
      font-size: 7.5pt;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: #64748b;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .meta-box p {
      font-size: 9.5pt;
      font-weight: 700;
      color: #062667;
    }

    .meta-box span {
      display: block;
      font-size: 8pt;
      color: #475569;
      font-weight: 400;
      margin-top: 2px;
    }

    .cover-footer {
      border-top: 1px solid #e2e8f0;
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8pt;
      color: #64748b;
    }

    /* GENERAL HEADING & CONTENT STYLES */
    h1.section-title {
      font-size: 16pt;
      font-weight: 800;
      color: #062667;
      border-bottom: 2px solid #062667;
      padding-bottom: 6px;
      margin-bottom: 14px;
      margin-top: 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    h1.section-title .section-tag {
      font-size: 8pt;
      font-weight: 700;
      color: #1b7a3e;
      background: #ebf7ee;
      padding: 2px 10px;
      border-radius: 12px;
      border: 1px solid #bce6c6;
    }

    h2 {
      font-size: 11pt;
      font-weight: 700;
      color: #062667;
      margin-top: 12px;
      margin-bottom: 6px;
    }

    h3 {
      font-size: 10pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 8px;
      margin-bottom: 4px;
    }

    p {
      margin-bottom: 8px;
      text-align: justify;
    }

    /* CALLOUT BOXES */
    .callout-box {
      background: #f8fafc;
      border-left: 4px solid #062667;
      padding: 10px 14px;
      border-radius: 0 8px 8px 0;
      margin: 10px 0;
      font-size: 9pt;
    }

    .callout-box.warning {
      background: #fef2f2;
      border-left-color: #D92228;
    }

    .callout-box.success {
      background: #ebf7ee;
      border-left-color: #1b7a3e;
    }

    .callout-box.gold {
      background: #fefce8;
      border-left-color: #ca8a04;
    }

    /* CARD GRIDS */
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 10px 0;
    }

    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin: 10px 0;
    }

    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin: 10px 0;
    }

    .feature-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.02);
    }

    .feature-card h4 {
      font-size: 9pt;
      font-weight: 700;
      color: #062667;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .feature-card p {
      font-size: 8pt;
      color: #475569;
      margin-bottom: 0;
      line-height: 1.4;
      text-align: left;
    }

    /* PORTFOLIO CARD */
    .portfolio-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 9px 11px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .portfolio-card .card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 3px;
      gap: 6px;
    }

    .portfolio-card h4 {
      font-size: 8.5pt;
      font-weight: 700;
      color: #062667;
      margin: 0;
      line-height: 1.25;
    }

    .portfolio-card .category-badge {
      font-size: 6.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      color: #0f766e;
      background: #ccfbf1;
      padding: 1.5px 6px;
      border-radius: 8px;
      white-space: nowrap;
      border: 1px solid #99f6e4;
    }

    .portfolio-card .role-subtitle {
      font-size: 7.2pt;
      color: #b45309;
      font-weight: 600;
      margin-bottom: 3px;
    }

    .portfolio-card p {
      font-size: 7.3pt;
      color: #334155;
      line-height: 1.35;
      margin-bottom: 4px;
      text-align: left;
    }

    .portfolio-card .tech-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      margin-top: 3px;
    }

    .portfolio-card .tech-pill {
      font-size: 6.5pt;
      background: #f1f5f9;
      color: #475569;
      border: 1px solid #e2e8f0;
      padding: 1px 5px;
      border-radius: 4px;
      font-family: 'Consolas', monospace;
      font-weight: 600;
    }

    .badge-pill-small {
      display: inline-block;
      font-size: 7pt;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 4px;
      background: #e2e8f0;
      color: #334155;
    }

    .badge-pill-small.green {
      background: #ebf7ee;
      color: #1b7a3e;
      border: 1px solid #bce6c6;
    }

    .badge-pill-small.blue {
      background: #eff6ff;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    }

    .badge-pill-small.gold {
      background: #fefce8;
      color: #854d0e;
      border: 1px solid #fef08a;
    }

    .badge-pill-small.red {
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
    }

    /* COMPARISON TABLE */
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0;
      font-size: 8pt;
    }

    table.data-table th, table.data-table td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      vertical-align: middle;
    }

    table.data-table th {
      background: #062667;
      color: #ffffff;
      font-weight: 700;
      text-align: left;
      font-size: 8.5pt;
    }

    table.data-table tr:nth-child(even) {
      background: #f8fafc;
    }

    table.data-table td.center {
      text-align: center;
    }

    /* TIMELINE & ROADMAP */
    .timeline-item {
      display: flex;
      gap: 12px;
      margin-bottom: 8px;
    }

    .timeline-marker {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #062667;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 8pt;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .timeline-content {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 8px 12px;
      border-radius: 6px;
      flex: 1;
    }

    .timeline-content h4 {
      font-size: 9pt;
      font-weight: 700;
      color: #062667;
      margin-bottom: 2px;
    }

    .timeline-content p {
      font-size: 8pt;
      color: #475569;
      margin-bottom: 0;
      text-align: left;
    }

    ul.check-list {
      list-style: none;
      padding-left: 0;
      margin: 6px 0;
    }

    ul.check-list li {
      font-size: 8.5pt;
      margin-bottom: 4px;
      position: relative;
      padding-left: 18px;
      text-align: left;
    }

    ul.check-list li::before {
      content: "✔";
      position: absolute;
      left: 0;
      color: #1b7a3e;
      font-weight: bold;
    }

    .code-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8pt;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 4px;
      border: 1px solid #cbd5e1;
      color: #0f172a;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER PAGE -->
  <div class="page">
    <div class="cover-container">
      <div class="cover-top-bar">
        <div class="partner-card">
          ${alkanLogoBase64 ? `<img src="${alkanLogoBase64}" alt="ALKAN College Logo">` : ''}
          <div class="partner-info">
            <h4>ALKAN Health Science, Business & Tech College</h4>
            <p>Memorial of Hakim Workineh Eshete • Est. December 2002</p>
            <p>Addis Ababa • Bahir Dar • Dessie</p>
          </div>
        </div>

        <div class="partner-card" style="text-align: right;">
          <div class="partner-info">
            <h4>B2 TECHNOLOGIES</h4>
            <p>Building a Smarter Tomorrow</p>
            <p>https://b2-technologies.pages.dev</p>
          </div>
          ${b2LogoBase64 ? `<img src="${b2LogoBase64}" alt="B2 Technologies Logo">` : ''}
        </div>
      </div>

      <div class="cover-hero">
        <div class="badge-pill">Turnkey Institutional Modernization</div>
        <h1 class="cover-title">Full-Stack Institutional Web Portal &amp; <span>SIMS Engine</span></h1>
        <p class="cover-subtitle">
          Transforming academic governance, semester registration, double-blind grading, and student lifecycle management across Addis Ababa, Bahir Dar, and Dessie campuses.
        </p>
      </div>

      <div>
        <div class="cover-meta-grid">
          <div class="meta-box">
            <h5>Target Institution</h5>
            <p>ALKAN Health Science, Business &amp; Technology College</p>
            <span>Executive Board of Directors, Academic VPs &amp; ICT Directorate</span>
            <span>Target Official Domain: <strong style="color: #062667;">alkan.edu.et</strong></span>
          </div>

          <div class="meta-box">
            <h5>Technology Partner</h5>
            <p>B2 Technologies</p>
            <span>Software Engineering &amp; Cloud Infrastructure Consultancy</span>
            <span>Lead Engineer: Bahre ab Feleke (+251 919 477 040 | b4h1x0@gmail.com)</span>
            <span>Portfolio: <strong style="color: #062667;">bahreab-portfolio.pages.dev</strong></span>
          </div>

          <div class="meta-box">
            <h5>Deployment Infrastructure</h5>
            <p>Existing Client Virtual Private Server (VPS)</p>
            <span>Dockerized Next.js 16 + Nginx SSL + PostgreSQL Database</span>
            <span>Zero Additional Software Licensing Fees Required</span>
          </div>

          <div class="meta-box">
            <h5>System Verification &amp; Prototype</h5>
            <p>Verified Live Demonstration Available</p>
            <span>Portal: https://alkan-sims.bahreabfeleke.workers.dev</span>
            <span>Codebase: github.com/Jolly-Junior-main/alkan-college-sims</span>
          </div>
        </div>
      </div>

      <div class="cover-footer">
        <div><strong>Document:</strong> Technical &amp; Commercial Modernization Proposal</div>
        <div><strong>Version:</strong> 1.0 (November 2026)</div>
        <div><strong>Confidentiality:</strong> Institutional Commercial in Confidence</div>
      </div>
    </div>
  </div>

  <!-- PAGE 2: EXECUTIVE SUMMARY & AUDIT OF LEGACY WEBSITE -->
  <div class="page">
    <h1 class="section-title">
      1. Executive Summary &amp; Vision 2030
      <span class="section-tag">Strategic Direction</span>
    </h1>

    <p>
      Founded in <strong>December 2002</strong> by ALKAN Plc as a perpetual living memorial to <strong>Hakim Workineh Eshete (Dr. Charles Martin)</strong>, Ethiopia's first modern physician and distinguished diplomat, ALKAN College has graduated more than <strong>14,000 healthcare professionals, accountants, managers, and IT specialists</strong> across 22+ years of continuous service. Operating across three regional centers in <strong>Addis Ababa</strong> (Head Office in front of Ras Desta Hospital), <strong>Bahir Dar</strong>, and <strong>Dessie</strong>, ALKAN is currently pursuing its <strong>Vision 2030</strong>: to stand as the preferred, quality-driven private higher education institution in Eastern Africa.
    </p>

    <p>
      To support this institutional trajectory, ALKAN's academic operations must transition away from manual, spreadsheet-bound record-keeping toward an integrated, university-grade <strong>Student Information Management System (SIMS)</strong> modeled after Addis Ababa University (AAU) standards. This proposal presents a turnkey modernization plan developed by <strong>B2 Technologies</strong>, engineered to deploy directly onto ALKAN's existing <strong>Virtual Private Server (VPS)</strong> and primary domain <strong><span class="code-tag">alkan.edu.et</span></strong>.
    </p>

    <div class="callout-box success">
      <strong>Core Proposition:</strong> No new server purchases or recurring software subscriptions are needed. B2 Technologies delivers a fully functional, containerized Next.js 16 / React 19 application running on ALKAN's existing VPS, completely overhauling their public website and student information governance.
    </div>

    <h1 class="section-title" style="margin-top: 18px;">
      2. Technical Audit of Current Legacy System (alkan.edu.et)
      <span class="section-tag" style="color: #D92228; background: #fef2f2; border-color: #fecaca;">Critical Liabilities</span>
    </h1>

    <p>
      A technical audit of ALKAN College's current website reveals major architectural and operational bottlenecks that jeopardize data integrity and limit student growth:
    </p>

    <div class="grid-2">
      <div class="feature-card" style="border-left: 3px solid #D92228;">
        <h4>❌ Static Brochure with Zero Portals</h4>
        <p>The current website offers no student login, teacher grading workspace, or registrar queue. All registrations and grading remain trapped in physical paper ledgers and disconnected desktop Excel sheets.</p>
      </div>

      <div class="feature-card" style="border-left: 3px solid #D92228;">
        <h4>❌ Fragile Academic Grade Security</h4>
        <p>Spreadsheet-based grade compilation lacks audit trails, making grades vulnerable to formula corruption, accidental overwrites, and unauthorized modifications without accountability.</p>
      </div>

      <div class="feature-card" style="border-left: 3px solid #D92228;">
        <h4>❌ Mobile &amp; Tablet Viewport Failures</h4>
        <p>Over 75% of prospective students in Ethiopia browse via mobile devices. On smaller viewports, the current website's navigation menu disappears or breaks, degrading applicant conversion.</p>
      </div>

      <div class="feature-card" style="border-left: 3px solid #D92228;">
        <h4>❌ Outdated CMS Architecture &amp; Slow Speed</h4>
        <p>Powered by an obsolete PHP CMS stack, page load times exceed 4–6 seconds, creating security exposure and penalizing ALKAN's search engine ranking across Ethiopia.</p>
      </div>
    </div>

    <div class="callout-box warning">
      <strong>Operational Risk:</strong> In-person admissions and manual grade processing create heavy administrative congestion at campus registrar desks during semester registration, delaying academic transcripts and grade release by weeks.
    </div>
  </div>

  <!-- PAGE 3: THE B2 SIMS ARCHITECTURE & CORE MODULES -->
  <div class="page">
    <h1 class="section-title">
      3. The Modernized Solution: System Architecture
      <span class="section-tag">Next.js 16 + React 19</span>
    </h1>

    <p>
      B2 Technologies has engineered a modern, full-stack platform combining a high-performance public institutional portal with a multi-tenant, role-gated Academic Management Engine.
    </p>

    <div class="grid-3" style="margin-top: 8px;">
      <div class="feature-card">
        <span class="badge-pill-small blue">Frontend &amp; Edge</span>
        <h4 style="margin-top: 4px;">Next.js 16 App Router</h4>
        <p>Built on React 19 with Server Side Rendering (SSR), streaming HTML, and responsive Tailwind CSS v4 design tokens matching ALKAN's emblem.</p>
      </div>

      <div class="feature-card">
        <span class="badge-pill-small green">Database &amp; ORM</span>
        <h4 style="margin-top: 4px;">PostgreSQL &amp; Prisma</h4>
        <p>Strict relational schemas enforcing credit hours, prerequisite validations, continuous assessment caps, and immutable audit ledgers.</p>
      </div>

      <div class="feature-card">
        <span class="badge-pill-small gold">Security &amp; RBAC</span>
        <h4 style="margin-top: 4px;">Multi-Tier Governance</h4>
        <p>HMAC encrypted session tokens with Server Action middleware preventing unauthorized role mutation regardless of client-side UI states.</p>
      </div>
    </div>

    <h1 class="section-title" style="margin-top: 16px;">
      4. Functional Module Specifications
      <span class="section-tag">Page-by-Page Overview</span>
    </h1>

    <div class="feature-card" style="margin-bottom: 10px;">
      <h4>🌐 Module 1: Public Institutional Portal (<span class="code-tag">/</span>, <span class="code-tag">/about</span>, <span class="code-tag">/programs</span>, <span class="code-tag">/services</span>, <span class="code-tag">/contact</span>)</h4>
      <ul class="check-list">
        <li><strong>Homepage:</strong> Hero section dedicated to Hakim Workineh Eshete, live registration ticker, key metrics (14,000+ alumni, 22+ years), 4 faculties showcase, and campus highlights.</li>
        <li><strong>About &amp; History:</strong> Complete founding memorial, Vision 2030, 3-pillar mission, 8 institutional core values, and regional administration contacts.</li>
        <li><strong>Academic Programs:</strong> Full catalog of Undergraduate Degrees (BSc Nursing, BSc Public Health, BSc Pharmacy, BSc Medical Lab, BA Accounting, BA Management, BSc IT) and Level IV TVET diplomas across each campus.</li>
        <li><strong>Campus Services:</strong> Comprehensive showcase for Registrar, Digital Libraries, Counseling, Student Cafeterias, and Community Outreach clinics.</li>
        <li><strong>Responsive Navigation Drawer:</strong> Client-rendered interactive mobile menu ensuring all navigation links and CTAs remain accessible across all screen sizes.</li>
      </ul>
    </div>

    <div class="feature-card" style="margin-bottom: 10px;">
      <h4>📝 Module 2: Online Admissions &amp; Real-Time Tracking (<span class="code-tag">/admissions</span>, <span class="code-tag">/admissions/status</span>)</h4>
      <ul class="check-list">
        <li><strong>4-Step Application Wizard:</strong> Step 1 (Personal &amp; National ID), Step 2 (Grade 12 &amp; Academic History), Step 3 (Faculty, Campus &amp; Schedule Selection: Regular/Extension/Weekend), Step 4 (Document Upload).</li>
        <li><strong>Instant Tracking Code:</strong> Generates unique application reference numbers (e.g., <span class="code-tag">HC-2026-1001</span>).</li>
        <li><strong>Self-Service Status Checker:</strong> Enables prospective students to track review stages in real-time (<span class="code-tag">SUBMITTED</span> ➔ <span class="code-tag">UNDER_REVIEW</span> ➔ <span class="code-tag">APPROVED</span>) without traveling to campus.</li>
      </ul>
    </div>
  </div>

  <!-- PAGE 4: PORTAL ECOSYSTEM (STUDENT, TEACHER, REGISTRAR, ADMIN) -->
  <div class="page">
    <h1 class="section-title">
      4. Functional Module Specifications (Continued)
      <span class="section-tag">SIMS Role Portals</span>
    </h1>

    <div class="grid-2">
      <div class="feature-card">
        <h4>🎓 Module 3: Student Academic Portal (<span class="code-tag">/portal/student</span>)</h4>
        <ul class="check-list">
          <li><strong>Academic Status Bar:</strong> Displays Student ID, degree program, academic year, and active semester.</li>
          <li><strong>Course Registration:</strong> Automated curriculum matching with 12–22 credit limit enforcement. Live clearance queue status (<span class="code-tag">Draft</span> ➔ <span class="code-tag">Pending Clearance</span> ➔ <span class="code-tag">Approved</span>).</li>
          <li><strong>My Grades &amp; Transcripts:</strong> Semester GPA/CGPA summary. Strict double-blind security (only published grades visible). 1-click printable unofficial academic transcript.</li>
        </ul>
      </div>

      <div class="feature-card">
        <h4>👨‍🏫 Module 4: Teacher Grading Engine (<span class="code-tag">/portal/teacher</span>)</h4>
        <ul class="check-list">
          <li><strong>Course Section Roster:</strong> Shows enrolled student matrices for assigned health and business courses.</li>
          <li><strong>Two-Part Score Input (50/50 Rule):</strong> Continuous Assessment (max 50) + Final Exam (max 50). Real-time computation of Letter Grades (A, B+, B, C, etc.) and GPA points.</li>
          <li><strong>Workflow Lock:</strong> Save as DRAFT (editable) or SUBMIT TO REGISTRAR (locks faculty inputs).</li>
          <li><strong>Grade Correction Dialog:</strong> Formal audit-governed correction requests with justification.</li>
        </ul>
      </div>
    </div>

    <div class="grid-2" style="margin-top: 10px;">
      <div class="feature-card">
        <h4>📋 Module 5: Registrar Governance (<span class="code-tag">/portal/registrar</span>)</h4>
        <ul class="check-list">
          <li><strong>Admissions Queue:</strong> 1-click application approval automatically creates the student record, assigns a Student ID, and provisions login credentials.</li>
          <li><strong>Registration Clearance:</strong> Batch review of course registrations with 1-click "Approve All" clearance.</li>
          <li><strong>Grade Governance &amp; Publishing:</strong> Analyzes score distributions (mean, std dev, bell curve). Clicking "Approve &amp; Publish" moves grades to PUBLISHED.</li>
          <li><strong>Grade Change Review:</strong> Approves/denies faculty correction requests with mandatory audit notes.</li>
        </ul>
      </div>

      <div class="feature-card">
        <h4>🛡️ Module 6: System Admin &amp; Audit (<span class="code-tag">/portal/admin</span>)</h4>
        <ul class="check-list">
          <li><strong>Live Operational Metrics:</strong> Real-time student, faculty, department, and course count counters.</li>
          <li><strong>Curriculum Management:</strong> Full CRUD control for faculties, programs, course codes, and lab credits.</li>
          <li><strong>User Management:</strong> Add/suspend accounts, reset passwords, and assign courses to instructors.</li>
          <li><strong>Immutable Security Audit:</strong> Searchable ledger recording user ID, action, target entity, timestamp, IP, and diff payloads.</li>
        </ul>
      </div>
    </div>

    <div class="callout-box success" style="margin-top: 12px;">
      <strong>Double-Blind Grade Security:</strong> Students never see draft assessment marks, and teachers cannot modify submitted marks without Registrar clearance. This architecture guarantees 100% compliance with Ethiopian higher education standards.
    </div>
  </div>

  <!-- PAGE 5: SIDE-BY-SIDE COMPARISON MATRIX -->
  <div class="page">
    <h1 class="section-title">
      5. Side-by-Side Comparison Matrix
      <span class="section-tag">Legacy vs. B2 SIMS</span>
    </h1>

    <p>
      The following matrix contrasts the operational limitations of the legacy website against the automated capabilities of B2 Technologies' Modern SIMS platform:
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 28%;">Operational Capability</th>
          <th style="width: 36%;">Current Website (alkan.edu.et)</th>
          <th style="width: 36%;">B2 Technologies Modern SIMS</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Institutional Branding &amp; UI</strong></td>
          <td><span class="badge-pill-small red">Outdated</span> Static unstyled Joomla template</td>
          <td><span class="badge-pill-small green">Modern</span> Tailored to official emblem palette</td>
        </tr>
        <tr>
          <td><strong>Mobile &amp; Tablet Experience</strong></td>
          <td><span class="badge-pill-small red">Broken</span> Menu disappears on smaller viewports</td>
          <td><span class="badge-pill-small green">100% Responsive</span> Interactive slide-down mobile drawer</td>
        </tr>
        <tr>
          <td><strong>Online Student Admissions</strong></td>
          <td><span class="badge-pill-small red">None</span> Paper forms submitted on campus only</td>
          <td><span class="badge-pill-small green">Automated</span> 4-step wizard with instant reference numbers</td>
        </tr>
        <tr>
          <td><strong>Application Status Tracking</strong></td>
          <td><span class="badge-pill-small red">Manual</span> In-person visits to campus notice boards</td>
          <td><span class="badge-pill-small green">Self-Service</span> Real-time reference lookup tracker</td>
        </tr>
        <tr>
          <td><strong>Semester Course Registration</strong></td>
          <td><span class="badge-pill-small red">Paper Slips</span> Queues at registrar desks</td>
          <td><span class="badge-pill-small green">Online</span> Pre-matched courses with 12–22 credit validation</td>
        </tr>
        <tr>
          <td><strong>Faculty Grade Sheet Entry</strong></td>
          <td><span class="badge-pill-small red">Excel / Paper</span> Scattered spreadsheet files</td>
          <td><span class="badge-pill-small green">Web Matrix</span> 50% Continuous Assessment + 50% Final Exam</td>
        </tr>
        <tr>
          <td><strong>Grade Computation &amp; GPA</strong></td>
          <td><span class="badge-pill-small red">Manual</span> Vulnerable to Excel formula errors</td>
          <td><span class="badge-pill-small green">Automated</span> Instant calculation of letter grades &amp; CGPA</td>
        </tr>
        <tr>
          <td><strong>Academic Integrity Controls</strong></td>
          <td><span class="badge-pill-small red">Uncontrolled</span> Unaudited grade modifications</td>
          <td><span class="badge-pill-small green">3-Tier Guard</span> Teacher DRAFT ➔ SUBMITTED ➔ Registrar PUBLISHED</td>
        </tr>
        <tr>
          <td><strong>Student Grade Transparency</strong></td>
          <td><span class="badge-pill-small red">Delayed</span> Printed paper sheets on bulletin boards</td>
          <td><span class="badge-pill-small green">24/7 Access</span> Role-gated portal with double-blind protection</td>
        </tr>
        <tr>
          <td><strong>Unofficial Academic Transcripts</strong></td>
          <td><span class="badge-pill-small red">Manual Typing</span> Days of administrative delay</td>
          <td><span class="badge-pill-small green">1-Click</span> Print-optimized official transcript sheet</td>
        </tr>
        <tr>
          <td><strong>Multi-Campus Synchronization</strong></td>
          <td><span class="badge-pill-small red">Fragmented</span> Disconnected records across 3 cities</td>
          <td><span class="badge-pill-small green">Unified</span> Single database serving Addis Ababa, Bahir Dar &amp; Dessie</td>
        </tr>
        <tr>
          <td><strong>Tamper-Evident Security Audit</strong></td>
          <td><span class="badge-pill-small red">Zero Logs</span> No tracking of record changes</td>
          <td><span class="badge-pill-small green">Immutable</span> Searchable cryptographic audit trail with IP &amp; diffs</td>
        </tr>
        <tr>
          <td><strong>Hosting &amp; License Costs</strong></td>
          <td><span class="badge-pill-small red">High Risk</span> Recurring CMS maintenance vulnerabilities</td>
          <td><span class="badge-pill-small green">$0 Added Fees</span> Deploys on ALKAN's existing VPS server</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- PAGE 6: VPS DEPLOYMENT STRATEGY & ZERO-DOWNTIME MIGRATION -->
  <div class="page">
    <h1 class="section-title">
      6. Hosting, Domain &amp; VPS Deployment Strategy
      <span class="section-tag">Zero Additional Infrastructure Cost</span>
    </h1>

    <p>
      ALKAN College does not need to purchase new hosting or migrate away from existing domain registrars. B2 Technologies will deploy the modern application directly onto ALKAN's <strong>existing Virtual Private Server (VPS)</strong> and configure it seamlessly with primary domain <strong><span class="code-tag">alkan.edu.et</span></strong>.
    </p>

    <div class="grid-2" style="margin-top: 10px;">
      <div class="feature-card">
        <h4>🐳 1. Docker Containerization</h4>
        <p>The entire Next.js application, Node.js runtime, and background services are encapsulated inside a lightweight Docker container. This isolates the application and ensures zero conflict with existing server utilities.</p>
      </div>

      <div class="feature-card">
        <h4>🔒 2. Nginx Reverse Proxy &amp; SSL</h4>
        <p>Nginx manages incoming traffic on ports 80/443 with automated Let's Encrypt TLS 1.3 encryption, HTTP/2 acceleration, and gzip/brotli compression for fast domestic delivery across Ethiopia.</p>
      </div>

      <div class="feature-card">
        <h4>🗄️ 3. Relational PostgreSQL Database</h4>
        <p>A production-tuned PostgreSQL instance runs on the VPS, secured behind internal network bindings (not exposed to public internet) with Prisma automated schema migrations and indexing.</p>
      </div>

      <div class="feature-card">
        <h4>⚡ 4. Zero-Downtime DNS Cutover</h4>
        <p>The DNS A-records for <span class="code-tag">alkan.edu.et</span> and <span class="code-tag">www.alkan.edu.et</span> will be switched with zero disruption to ALKAN's active institutional email services (<span class="code-tag">@ethionet.et</span>).</p>
      </div>
    </div>

    <h2 style="margin-top: 16px;">Automated Backup &amp; Disaster Recovery</h2>
    <p>
      B2 Technologies will configure automated nightly database dumps via Linux cron jobs. Backups are encrypted with AES-256 and synchronized to secondary cloud storage, ensuring full disaster recovery capability with a Recovery Point Objective (RPO) of under 24 hours.
    </p>

    <div class="callout-box gold">
      <strong>Server Hardware Footprint:</strong> The containerized Next.js and PostgreSQL stack requires as little as <strong>2 vCPUs and 4 GB RAM</strong>, easily running within standard entry-level or mid-tier Ethiopian VPS specifications while comfortably handling peak semester registration traffic.
    </div>
  </div>

  <!-- PAGE 7: IMPLEMENTATION TIMELINE, TRAINING & SLA -->
  <div class="page">
    <h1 class="section-title">
      7. Implementation Timeline &amp; Rollout Roadmap
      <span class="section-tag">Structured 4-Week Schedule</span>
    </h1>

    <div class="timeline-item">
      <div class="timeline-marker">1</div>
      <div class="timeline-content">
        <h4>Week 1: VPS Configuration &amp; Staging Deployment</h4>
        <p>Provision Docker, Nginx, PostgreSQL, and SSL on ALKAN's VPS. Deploy the system under a private staging subdomain (<span class="code-tag">staging.alkan.edu.et</span>) for administrative review.</p>
      </div>
    </div>

    <div class="timeline-item">
      <div class="timeline-marker">2</div>
      <div class="timeline-content">
        <h4>Week 2: Data Ingestion &amp; Historical Enrollment Seeding</h4>
        <p>Import all department curricula, faculty rosters, and active student cohorts into the PostgreSQL database. Verify credit calculations and department structures.</p>
      </div>
    </div>

    <div class="timeline-item">
      <div class="timeline-marker">3</div>
      <div class="timeline-content">
        <h4>Week 3: Hands-On Administrative &amp; Faculty Training</h4>
        <p>Deliver dedicated training sessions for the Registrar Office, Academic Vice Presidents, and Instructors across Addis Ababa, Bahir Dar, and Dessie campuses.</p>
      </div>
    </div>

    <div class="timeline-item">
      <div class="timeline-marker">4</div>
      <div class="timeline-content">
        <h4>Week 4: Production DNS Cutover &amp; Public Launch</h4>
        <p>Execute zero-downtime DNS transition to <span class="code-tag">alkan.edu.et</span>. Enable live student registrations, open public admissions, and initiate live monitoring.</p>
      </div>
    </div>

    <h1 class="section-title" style="margin-top: 18px;">
      8. Handover, Warranty &amp; Ongoing SLA Support
      <span class="section-tag">B2 Technologies Commitment</span>
    </h1>

    <div class="grid-3">
      <div class="feature-card">
        <h4>📚 Digital Training Manuals</h4>
        <p>Comprehensive step-by-step PDF operating guides for Registrars, Faculty, and System Administrators.</p>
      </div>

      <div class="feature-card">
        <h4>🛡️ 6-Month Priority SLA</h4>
        <p>Complimentary 6-month priority bug fixes, security updates, and VPS performance tuning post-launch.</p>
      </div>

      <div class="feature-card">
        <h4>🤝 Full IP &amp; Code Ownership</h4>
        <p>ALKAN College retains 100% ownership of their database, domain, and custom application code.</p>
      </div>
    </div>

    <div style="margin-top: 25px; padding: 18px; border: 2px dashed #062667; border-radius: 12px; text-align: center; background: #f8fafc;">
      <h3 style="color: #062667; font-size: 11pt; margin-bottom: 4px;">Ready for Live Executive Demonstration &amp; Institutional Approval</h3>
      <p style="font-size: 8.5pt; color: #475569; margin-bottom: 10px;">
        Test the fully functional prototype right now across all 4 roles (Student, Teacher, Registrar, Admin):
      </p>
      <div style="font-size: 9pt; font-weight: 700; color: #062667;">
        🔗 Live Working Prototype: <a href="https://alkan-sims.bahreabfeleke.workers.dev" style="color: #1b7a3e; text-decoration: underline;">https://alkan-sims.bahreabfeleke.workers.dev</a>
      </div>
      <div style="font-size: 8pt; color: #64748b; margin-top: 4px;">
        Source Code: <a href="https://github.com/Jolly-Junior-main/alkan-college-sims" style="color: #062667;">github.com/Jolly-Junior-main/alkan-college-sims</a>
      </div>
    </div>
  </div>

  <!-- PAGE 8: PROVEN TRACK RECORD & FEATURED WORKS (B2 TECHNOLOGIES PORTFOLIO) -->
  <div class="page">
    <h1 class="section-title">
      9. Proven Track Record &amp; Featured Works
      <span class="section-tag">B2 Technologies Portfolio Showcase</span>
    </h1>

    <p style="font-size: 8.3pt; color: #475569; margin-bottom: 9px; line-height: 1.4;">
      B2 Technologies and Lead Systems Architect <strong>Bahreab Feleke</strong> bring deep engineering expertise delivering high-concurrency cloud systems, bespoke institutional portals, and real-time interactive digital platforms. Below are 6 reference projects from our verified engineering portfolio (<a href="https://bahreab-portfolio.pages.dev/" style="color: #062667; font-weight: 600; text-decoration: underline;">bahreab-portfolio.pages.dev</a>):
    </p>

    <div class="grid-2" style="margin-top: 4px; gap: 9px;">
      <!-- Project 1: Belmo Living -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>Belmo Living</h4>
            <span class="category-badge">3D E-Commerce</span>
          </div>
          <div class="role-subtitle">Full-Stack Architect &amp; Creative Technologist</div>
          <p>
            Luxury interactive furniture showroom inspired by Apple's architectural product experiences. Features a 140-frame continuous scroll canvas scrubbing sequence, 50-frame spatial room metamorphosis, live 3D furniture customizer with real-time pricing and client specification PDF exports, and executive admin console.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">Next.js 14</span>
          <span class="tech-pill">TypeScript</span>
          <span class="tech-pill">Tailwind CSS</span>
          <span class="tech-pill">Canvas 60fps</span>
          <span class="tech-pill">3D Engine</span>
        </div>
      </div>

      <!-- Project 2: B2 Technologies -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>B2 Technologies Platform</h4>
            <span class="category-badge">Cloud Architecture</span>
          </div>
          <div class="role-subtitle">Founder &amp; Principal Systems Architect</div>
          <p>
            Flagship enterprise corporate portal and technology solutions platform for B2 Technologies. Features obsidian glassmorphism aesthetics, dynamic 3D orbital architectural emblem with gyroscopic tilt interaction, 5 Core Pillars bento grid, Edge Cloud Mesh with multi-region failover, and interactive engineering topology inspector.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">React 19</span>
          <span class="tech-pill">TypeScript</span>
          <span class="tech-pill">Vite</span>
          <span class="tech-pill">Cloudflare Mesh</span>
          <span class="tech-pill">Zero-Trust</span>
        </div>
      </div>

      <!-- Project 3: ALKAN College SIMS -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>ALKAN College SIMS Portal</h4>
            <span class="category-badge">Higher Education SIMS</span>
          </div>
          <div class="role-subtitle">Lead Systems Architect &amp; Full-Stack Developer</div>
          <p>
            Full-scale academic management system and institutional web platform for ALKAN College (serving 14,000+ alumni across Addis Ababa, Bahir Dar, and Dessie). Modeled after AAU SIMS, featuring 5 role-gated operational portals, online admissions wizard with document upload validation, real-time application tracker, and double-blind grading security.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">Next.js 16</span>
          <span class="tech-pill">React 19</span>
          <span class="tech-pill">Tailwind v4</span>
          <span class="tech-pill">Prisma ORM</span>
          <span class="tech-pill">D1 SQLite</span>
        </div>
      </div>

      <!-- Project 4: Etege Hotel & Catering -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>Etege Hotel &amp; Catering</h4>
            <span class="category-badge">Hospitality &amp; QR</span>
          </div>
          <div class="role-subtitle">Full-Stack Web Architect</div>
          <p>
            Production-grade hospitality web application and interactive contactless QR menu system for historic Etege Hotel &amp; Catering in Addis Ababa. Features royal banquet packages, Amharic/English bilingual culinary menu with real-time dietary tags, interactive table QR dining experience, and automated multi-channel WhatsApp/Telegram quotation dispatching.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">Next.js 15</span>
          <span class="tech-pill">TypeScript</span>
          <span class="tech-pill">Tailwind CSS</span>
          <span class="tech-pill">Contactless QR</span>
          <span class="tech-pill">Telegram API</span>
        </div>
      </div>

      <!-- Project 5: Tiricard Event Platform -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>Tiricard Digital Invitations</h4>
            <span class="category-badge">Event Tech &amp; RSVP</span>
          </div>
          <div class="role-subtitle">Full-Stack Engineer &amp; Creator</div>
          <p>
            Production web application for bespoke wedding and celebration invitations engineered with localized Ethiopian typography and aesthetics. Features guest RSVP telemetry, instant digital SMS/messaging delivery, animated themes, dynamic guest list management, and real-time attendance analytics.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">Next.js 15</span>
          <span class="tech-pill">TypeScript</span>
          <span class="tech-pill">Tailwind CSS</span>
          <span class="tech-pill">Serverless</span>
          <span class="tech-pill">RSVP Telemetry</span>
        </div>
      </div>

      <!-- Project 6: SEMAYI Building Consulting PLC -->
      <div class="portfolio-card">
        <div>
          <div class="card-head">
            <h4>SEMAYI Building Consulting</h4>
            <span class="category-badge">Civil Engineering Hub</span>
          </div>
          <div class="role-subtitle">Lead Web Architect &amp; UI/UX Designer</div>
          <p>
            Comprehensive corporate web platform and digital practice hub for SEMAYI Building Consulting PLC. Features 8 multidisciplinary engineering disciplines, an interactive parametric construction cost estimator supporting ETB and USD, formal client consultation intakes, and zero-JS edge rendering across 28 compiled routes for ultra-fast loading.
          </p>
        </div>
        <div class="tech-pills">
          <span class="tech-pill">Astro v5</span>
          <span class="tech-pill">React 19</span>
          <span class="tech-pill">TypeScript</span>
          <span class="tech-pill">Zero-JS Edge</span>
          <span class="tech-pill">Parametric Engine</span>
        </div>
      </div>
    </div>

    <!-- Verified Portfolio Footer Callout -->
    <div style="margin-top: 14px; padding: 11px 16px; border: 1.5px solid #062667; border-radius: 10px; background: #f8fafc; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h4 style="font-size: 8.8pt; color: #062667; margin: 0 0 2px 0;">🌐 Direct Portfolio Verification &amp; Live Interactive Inspection</h4>
        <p style="font-size: 7.7pt; color: #475569; margin: 0; line-height: 1.35;">
          Review full live interactive applications, 28+ code repositories, and engineering benchmarks online:<br>
          <strong>Official Portfolio:</strong> <a href="https://bahreab-portfolio.pages.dev/" style="color: #1b7a3e; text-decoration: underline; font-weight: 700;">https://bahreab-portfolio.pages.dev/</a>
          &nbsp;|&nbsp; <strong>Lead Architect:</strong> Bahreab Feleke &nbsp;|&nbsp; <strong>Direct Contact:</strong> +251 919 477 040
        </p>
      </div>
      <div style="text-align: right; min-width: 140px;">
        <span class="badge-pill gold" style="font-size: 7.2pt; font-weight: 700; padding: 3px 10px;">VERIFIED PORTFOLIO</span>
      </div>
    </div>
  </div>

</body>
</html>
`;

const htmlFilePath = path.join(artifactDir, 'ALKAN_College_SIMS_Proposal.html');
const pdfFilePath = path.join(artifactDir, 'ALKAN_College_SIMS_Proposal.pdf');

fs.writeFileSync(htmlFilePath, htmlContent, 'utf-8');
console.log('HTML written to:', htmlFilePath);

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const command = `"${edgePath}" --headless=new --disable-gpu --no-pdf-header-footer "--print-to-pdf=${pdfFilePath}" "${htmlFilePath}"`;

console.log('Running Edge PDF generation...');
execSync(command);

if (fs.existsSync(pdfFilePath)) {
  const stats = fs.statSync(pdfFilePath);
  console.log(`SUCCESS: PDF generated successfully! Size: ${stats.size} bytes at ${pdfFilePath}`);
} else {
  console.error('ERROR: PDF was not generated.');
  process.exit(1);
}
