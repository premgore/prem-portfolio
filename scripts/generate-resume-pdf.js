const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Prem Bhausaheb Gore - Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,700;1,6..72,400&display=swap');

    @page {
      size: A4;
      margin: 12mm 14mm 12mm 14mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 9.2pt;
      line-height: 1.4;
      color: #1a1816;
      background: #ffffff;
      -webkit-font-smoothing: antialiased;
    }

    a {
      color: #9c4124;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;
    }

    .header {
      border-bottom: 2px solid #2b2824;
      padding-bottom: 8px;
      margin-bottom: 12px;
    }

    .header h1 {
      font-family: 'Newsreader', Georgia, serif;
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: -0.5px;
      color: #1a1816;
      text-transform: uppercase;
      margin-bottom: 3px;
    }

    .header .subtitle {
      font-size: 10pt;
      font-weight: 600;
      color: #9c4124;
      margin-bottom: 5px;
    }

    .header .contact-row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 8.6pt;
      color: #4a453f;
    }

    .header .contact-row a {
      color: #1a1816;
      text-decoration: none;
      font-weight: 500;
    }

    .header .contact-row a:hover {
      color: #9c4124;
      text-decoration: underline;
    }

    .section {
      margin-bottom: 11px;
      page-break-inside: avoid;
    }

    .section-title {
      font-family: 'Newsreader', Georgia, serif;
      font-size: 11pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #1a1816;
      border-bottom: 1px solid #d4cecb;
      padding-bottom: 2px;
      margin-bottom: 6px;
    }

    .summary-text {
      font-size: 8.8pt;
      color: #2b2824;
      text-align: justify;
      line-height: 1.38;
    }

    .skill-category {
      font-size: 8.6pt;
      margin-bottom: 3px;
      line-height: 1.35;
    }

    .skill-category strong {
      color: #1a1816;
      font-weight: 600;
    }

    .skill-category span {
      color: #3b3631;
    }

    .entry {
      margin-bottom: 8px;
      page-break-inside: avoid;
    }

    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }

    .entry-title {
      font-size: 9.4pt;
      font-weight: 700;
      color: #1a1816;
    }

    .entry-company {
      font-size: 9pt;
      font-weight: 600;
      color: #9c4124;
    }

    .entry-date {
      font-size: 8.4pt;
      font-weight: 500;
      color: #635d57;
      white-space: nowrap;
    }

    .live-badge {
      font-size: 8pt;
      font-weight: 600;
      color: #9c4124;
    }

    ul.bullets {
      margin-left: 15px;
      margin-top: 2px;
    }

    ul.bullets li {
      font-size: 8.6pt;
      color: #2b2824;
      margin-bottom: 2.5px;
      line-height: 1.34;
    }

    .cert-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px 14px;
      font-size: 8.6pt;
      color: #2b2824;
    }

    .cert-item strong {
      color: #1a1816;
    }

    .cert-item span {
      color: #635d57;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <h1>PREM BHAUSAHEB GORE</h1>
    <div class="subtitle">Software Developer | Full Stack &amp; Backend Developer (JavaScript, Python, TypeScript)</div>
    <div class="contact-row">
      <span>📍 Shirdi, India</span>
      <span>📞 +91-7666760842</span>
      <span>✉️ <a href="mailto:premgore063@gmail.com">premgore063@gmail.com</a></span>
      <span>🌐 <a href="https://premgore.in">premgore.in</a></span>
      <span>💻 <a href="https://github.com/premgore">github.com/premgore</a></span>
      <span>🔗 <a href="https://www.linkedin.com/in/prem-gore-284171417">linkedin.com/in/prem-gore-284171417</a></span>
    </div>
  </div>

  <!-- PROFESSIONAL SUMMARY -->
  <div class="section">
    <div class="section-title">Professional Summary</div>
    <p class="summary-text">
      Software Developer with hands-on experience in full-stack and backend software development using JavaScript, TypeScript, Python, and Node.js. Skilled in object-oriented programming, RESTful API development, database design, debugging, and testing across production applications including ERP, CRM, and LMS platforms. Experienced in building scalable backend architectures, authentication systems, and realtime features using Express.js, NestJS, and Flask, with PostgreSQL, Redis, and MongoDB. Comfortable working across the full software development lifecycle — from writing and testing code to deployment on AWS, Render, and Vercel.
    </p>
  </div>

  <!-- TECHNICAL SKILLS -->
  <div class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skill-category"><strong>Programming Languages:</strong> <span>JavaScript, TypeScript, Python, SQL</span></div>
    <div class="skill-category"><strong>Core Concepts:</strong> <span>Object-Oriented Programming (OOP), Data Structures &amp; Algorithms (DSA), RESTful API Development, MVC Architecture, Debugging, Performance Optimization</span></div>
    <div class="skill-category"><strong>Frameworks &amp; Backend:</strong> <span>Node.js, NestJS, Express.js, Python (Flask), Prisma ORM, Socket.IO, BullMQ, Middleware Architecture</span></div>
    <div class="skill-category"><strong>Frontend Technologies:</strong> <span>React.js, TypeScript, JavaScript, HTML5, CSS3, Redux Toolkit, React Query, Tailwind CSS, Bootstrap</span></div>
    <div class="skill-category"><strong>Databases &amp; Caching:</strong> <span>PostgreSQL, MySQL, MongoDB, SQLite, Redis, PostGIS, Query Optimization, Caching Strategies</span></div>
    <div class="skill-category"><strong>Version Control &amp; Collaboration:</strong> <span>Git, GitHub, GitHub Actions</span></div>
    <div class="skill-category"><strong>Cloud &amp; Deployment:</strong> <span>AWS (EC2, ECS, RDS, S3, CloudFront, Route53, IAM, CloudWatch), Docker, Nginx, Render, Vercel, Netlify, CI/CD Pipelines</span></div>
    <div class="skill-category"><strong>Authentication &amp; Security:</strong> <span>JWT, Google OAuth, OTP Authentication, HTTPS, bcrypt, Helmet.js, Role-Based Access Control (RBAC), Rate Limiting</span></div>
    <div class="skill-category"><strong>Architecture &amp; System Design:</strong> <span>Modular Monolith Architecture, Scalable Backend Architecture, Queue Systems, Event-Driven Architecture, Distributed Systems Basics</span></div>
    <div class="skill-category"><strong>AI-Assisted Development Tools:</strong> <span>GitHub Copilot, Cursor AI, ChatGPT, Claude AI, Prompt Engineering</span></div>
  </div>

  <!-- EXPERIENCE -->
  <div class="section">
    <div class="section-title">Experience</div>

    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Full Stack Developer</span> | <span class="entry-company">Graduate Chai &amp; Lassi Pvt Ltd</span>
        </div>
        <div class="entry-date">Jun 2025 – Jul 2026</div>
      </div>
      <ul class="bullets">
        <li>Developed an ERP software solution for Graduate Udyog Samuh using Node.js and PostgreSQL for inventory, billing, and account management</li>
        <li>Built billing, inventory, and account management systems for Carcuro, including REST API design and database integration</li>
        <li>Customized scalable business software solutions based on client requirements across multiple projects</li>
        <li>Debugged and optimized backend workflows to improve reliability, performance, and automation</li>
        <li>Worked on scalable backend architectures, authentication systems, RESTful APIs, and realtime operational systems</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Full Stack Developer Intern</span> | <span class="entry-company">Cipheren Technology</span>
        </div>
        <div class="entry-date">Jul 2024 – Sept 2024</div>
      </div>
      <ul class="bullets">
        <li>Developed an LMS (Learning Management System) platform with an admin dashboard, building frontend and backend independently</li>
        <li>Designed and implemented RESTful APIs and managed database operations</li>
        <li>Implemented JWT-based authentication and role-based access control (RBAC)</li>
        <li>Built analytics dashboards and operational tracking systems for educational performance monitoring</li>
      </ul>
    </div>
  </div>

  <!-- PROJECTS -->
  <div class="section">
    <div class="section-title">Projects</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Behavior-Based API Rate Limiter</span>
      </div>
      <ul class="bullets">
        <li>Engineered an intelligent API rate-limiting system in Node.js with Redis for request tracking</li>
        <li>Implemented realtime risk scoring and adaptive throttling using a sliding-window algorithm</li>
        <li>Built fault-tolerant fallback architecture to maintain backend reliability during Redis outages</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">LMS Platform (Admin Dashboard)</span> | <span class="entry-company">Cipheren Technology</span>
      </div>
      <ul class="bullets">
        <li>Architected a full-stack LMS platform with an admin dashboard using React.js and Node.js</li>
        <li>Implemented role-based authentication and realtime monitoring features</li>
        <li>Developed RESTful APIs and scalable backend workflows</li>
        <li>Built analytics modules for educational performance tracking</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">ERP System (Business Management)</span> | <span class="entry-company">Graduate Udyog Samuh</span>
      </div>
      <ul class="bullets">
        <li>Developed a scalable ERP platform for billing, inventory, and account management</li>
        <li>Automated business workflows and operational reporting</li>
        <li>Optimized backend data processing and database query handling</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">CRM System (Car Service Company)</span> | <span class="entry-company">Car Curo</span>
      </div>
      <ul class="bullets">
        <li>Implemented a customer relationship management platform for a vehicle service business</li>
        <li>Managed booking systems, customer profiles, and vehicle service history through a relational database</li>
        <li>Improved operational coordination and customer support workflows</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Personal Portfolio Website</span> | <span class="entry-company"><a href="https://premgore.in">premgore.in</a></span>
      </div>
      <ul class="bullets">
        <li>Built a responsive full-stack portfolio website using React.js</li>
        <li>Optimized frontend performance and deployment workflows</li>
        <li>Configured Vercel deployment with custom domain and SSL integration</li>
      </ul>
    </div>
  </div>

  <!-- LIVE PRODUCTS -->
  <div class="section">
    <div class="section-title">Live Products</div>

    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Nirnaya</span> | <span class="entry-company">AI Meeting Intelligence</span>
        </div>
        <div class="entry-date"><a href="https://ai-meeting-intelligence-five.vercel.app/login?utm_source=chatgpt.com" target="_blank">Live Link ↗</a></div>
      </div>
      <ul class="bullets">
        <li>AI-powered meeting intelligence system with automated speech-to-text, transcript summarization, and action item detection</li>
        <li>Live URL: <a href="https://ai-meeting-intelligence-five.vercel.app/login?utm_source=chatgpt.com">https://ai-meeting-intelligence-five.vercel.app/login?utm_source=chatgpt.com</a></li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Muvonark</span> | <span class="entry-company">Technology / Startup Platform</span>
        </div>
        <div class="entry-date"><a href="https://www.muvonark.com/" target="_blank">Live Link ↗</a></div>
      </div>
      <ul class="bullets">
        <li>Scalable digital platform designed to streamline startup workflows, showcase tech products, and deliver high-uptime web services</li>
        <li>Live URL: <a href="https://www.muvonark.com/">https://www.muvonark.com/</a></li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Graduate Chai &amp; Lassi</span> | <span class="entry-company">Business Software / Operations</span>
        </div>
        <div class="entry-date"><a href="https://graduatechai.in/" target="_blank">Live Link ↗</a></div>
      </div>
      <ul class="bullets">
        <li>Production enterprise business operations and franchise management software for multi-location billing and inventory control</li>
        <li>Live URL: <a href="https://graduatechai.in/">https://graduatechai.in/</a></li>
      </ul>
    </div>
  </div>

  <!-- EDUCATION -->
  <div class="section">
    <div class="section-title">Education</div>
    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">Bachelor of Engineering — Electronics &amp; Computer Engineering</span>
          <div style="font-size: 8.6pt; color: #4a453f;">Amrutvahini College of Engineering, Sangamner</div>
        </div>
        <div class="entry-date">Dec 2021 – May 2025</div>
      </div>
    </div>
    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">BE Honors — Data Science &amp; Machine Learning</span>
          <div style="font-size: 8.6pt; color: #4a453f;">Pune</div>
        </div>
        <div class="entry-date">Jan 2024 – May 2025</div>
      </div>
    </div>
  </div>

  <!-- CERTIFICATIONS -->
  <div class="section">
    <div class="section-title">Certifications</div>
    <div class="cert-list">
      <div class="cert-item"><strong>Java Full Stack Development</strong> — <span>Cipheren Technology</span></div>
      <div class="cert-item"><strong>AIML Virtual Internship</strong> — <span>EduSkill</span></div>
      <div class="cert-item"><strong>JavaScript (Intermediate)</strong> — <span>HackerRank</span></div>
      <div class="cert-item"><strong>Problem Solving (Intermediate)</strong> — <span>HackerRank</span></div>
    </div>
  </div>

</body>
</html>
`;

const tempHtmlPath = path.join(__dirname, 'resume_template.html');
const outputPdfPath = path.join(__dirname, '../public/resume.pdf');

fs.writeFileSync(tempHtmlPath, resumeHtml, 'utf8');

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const cmd = `"${chromePath}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file://${tempHtmlPath}"`;

console.log('Generating resume PDF with Live Products and updated LinkedIn...');
try {
  execSync(cmd, { stdio: 'inherit' });
  console.log('Successfully generated public/resume.pdf with Live Products!');
} catch (err) {
  console.error('Error generating PDF:', err);
}
