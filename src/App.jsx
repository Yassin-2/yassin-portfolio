import {
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Code2,
  Database,
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Phone,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

const SKILLS = [
  {
    title: 'Applied AI & MLOps',
    icon: BrainCircuit,
    items: [
      'Generative AI & Agent Workflows',
      'Prompt Architecture & Guardrails',
      'MLOps & Model Deployment',
      'AI-Assisted Development',
      'Python',
    ],
  },
  {
    title: 'Frontend & Mobile',
    icon: Code2,
    items: ['ReactJS', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive UI/UX', 'Flutter'],
  },
  {
    title: 'Backend & Databases',
    icon: Database,
    items: ['Node.js', 'PHP & Laravel', 'RESTful APIs', 'PostgreSQL', 'MySQL', 'NoSQL'],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: Server,
    items: ['Docker', 'Kubernetes', 'Git & CI/CD', 'Linux / Windows / macOS', 'Technical Docs'],
  },
];

const EXPERIENCE = [
  {
    role: 'React Developer',
    company: 'Dynasoft Ltd',
    location: 'Kigali, Rwanda',
    period: '2025 – Present',
    highlights: [
      'Spearheaded cross-functional engineering teams in architecting mission-critical web software within aggressive timelines and budgets.',
      'Optimized internal engineering and operational workflows, achieving a measurable 25% increase in overall team productivity.',
      'Partnered with executive stakeholders to translate business requirements into scalable full-stack technical architectures.',
    ],
  },
  {
    role: 'Software Engineer (Applied AI & Full-Stack)',
    company: 'African Safari and Hotel Booking Hub',
    location: 'Kigali, Rwanda',
    period: '2025 – 2026',
    highlights: [
      'Designed and maintained full-stack booking features, automated content workflows, and AI-assisted customer interaction tools.',
      'Built and refined LLM prompts, conversational flows, and structured content datasets for travel, safari, and hotel inquiries.',
      'Automated repetitive data-processing tasks with Python, ReactJS, SQL, and modern AI tooling.',
    ],
  },
  {
    role: 'Software Engineer / Software Developer Intern',
    company: 'Dynasoft Ltd',
    location: 'Kigali, Rwanda',
    period: '2022 – 2025',
    highlights: [
      'Engineered high-availability backend systems using PHP and Laravel aligned with departmental objectives.',
      'Transformed complex datasets into actionable business intelligence reports for senior management decision-making.',
      'Developed cross-platform mobile applications with Flutter while mentoring junior developers on secure coding best practices.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'Folio — Universal Book & Document Reader',
    tag: 'React · PDF.js · IndexedDB · Node/Vite',
    summary:
      'A multi-format web reader and local library supporting PDF, EPUB, PowerPoint (PPTX/PPT), Markdown, HTML, and TXT with HiDPI rendering, themes, bookmarks, and disk/IndexedDB persistence.',
    link: 'https://github.com/Yassin-2',
  },
  {
    name: 'AI Travel & Booking Workflow Automation',
    tag: 'Python · ReactJS · LLM Prompts · SQL',
    summary:
      'Automated conversational booking flows and structured dataset pipelines for hospitality and safari operations, reducing manual inquiry handling time.',
    link: 'https://github.com/Yassin-2',
  },
  {
    name: 'Enterprise Full-Stack & BI Reporting Suite',
    tag: 'PHP · Laravel · Node.js · PostgreSQL · Docker',
    summary:
      'Production backend services and executive reporting dashboards built for reliability, role-based access control, and containerized deployment.',
    link: 'https://github.com/Yassin-2',
  },
];

const EDUCATION = [
  {
    degree: 'TVET Certificate Level III, IV & V in Software Development',
    school: 'Lycée de Kicukiro APADE',
    location: 'Kigali, Rwanda',
    period: '2022 – 2025',
    detail: 'Advanced ReactJS, Machine Learning, NoSQL Databases, and Blockchain Fundamentals.',
  },
  {
    degree: 'Rwanda National Ordinary Level Examination (O-Level)',
    school: 'Wisdom School Musanze',
    location: 'Musanze, Rwanda',
    period: '2021',
    detail: 'Mathematics, Biology, Chemistry, English, Entrepreneurship, Geography, and History.',
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="nav-wrap">
        <nav className="nav">
          <a href="#top" className="brand">
            <Terminal size={18} />
            <span>Yassin Gihozo</span>
          </a>
          <div className="nav-links">
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="nav-cta">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="badge">
            <Sparkles size={14} />
            <span>Open to Remote Global Roles &amp; Relocation</span>
          </div>
          <h1>
            Software Engineer building <span className="accent">Applied AI</span> &amp;{' '}
            <span className="accent">Full-Stack</span> products.
          </h1>
          <p className="hero-sub">
            I&apos;m <strong>Yassin Gihozo</strong>, a Software Engineer in Kigali, Rwanda with 3+
            years of experience shipping ReactJS, Python, Node.js, and Laravel systems—from
            production web platforms to Generative AI agent workflows and MLOps pipelines.
          </p>

          <div className="hero-actions">
            <a href="mailto:kanajahtresor@gmail.com" className="btn-primary">
              <Mail size={16} />
              <span>Email Me</span>
            </a>
            <a
              href="https://github.com/Yassin-2"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <GitBranch size={16} />
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/tresoryassin/"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Briefcase size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-num">3+ Years</span>
              <span className="stat-label">Full-Stack &amp; AI Engineering</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">+25%</span>
              <span className="stat-label">Team Efficiency Gain at Dynasoft</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">3 Languages</span>
              <span className="stat-label">Kinyarwanda · English · French</span>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head">
            <h2>Core Competencies</h2>
            <p>Full-stack product engineering paired with practical AI and container infrastructure.</p>
          </div>
          <div className="grid-2">
            {SKILLS.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="card">
                  <div className="card-title-row">
                    <Icon size={18} className="accent" />
                    <h3>{group.title}</h3>
                  </div>
                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head">
            <h2>Experience</h2>
            <p>Delivering production web, mobile, and AI-enabled systems.</p>
          </div>
          <div className="stack">
            {EXPERIENCE.map((job) => (
              <article key={`${job.company}-${job.period}`} className="card">
                <div className="exp-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="muted">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className="pill">{job.period}</span>
                </div>
                <ul className="bullets">
                  {job.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head">
            <h2>Featured Work</h2>
            <p>Selected software, AI workflow, and web architecture projects.</p>
          </div>
          <div className="grid-3">
            {PROJECTS.map((proj) => (
              <article key={proj.name} className="card project-card">
                <span className="proj-tag">{proj.tag}</span>
                <h3>{proj.name}</h3>
                <p className="muted">{proj.summary}</p>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Education</h2>
          </div>
          <div className="grid-2">
            {EDUCATION.map((edu) => (
              <article key={edu.degree} className="card">
                <div className="exp-top">
                  <h3>{edu.degree}</h3>
                  <span className="pill">{edu.period}</span>
                </div>
                <p className="muted">
                  {edu.school} · {edu.location}
                </p>
                <p className="edu-detail">{edu.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-box">
          <div>
            <h2>Let&apos;s Work Together</h2>
            <p className="muted">
              Available for Software Engineering, Applied AI, and Full-Stack roles (remote or
              relocation).
            </p>
          </div>
          <div className="contact-items">
            <a href="mailto:kanajahtresor@gmail.com" className="contact-chip">
              <Mail size={15} />
              <span>kanajahtresor@gmail.com</span>
            </a>
            <a href="tel:+250798200559" className="contact-chip">
              <Phone size={15} />
              <span>+250 798 200 559</span>
            </a>
            <span className="contact-chip">
              <MapPin size={15} />
              <span>Kigali City, Rwanda</span>
            </span>
            <a
              href="https://github.com/Yassin-2"
              target="_blank"
              rel="noreferrer"
              className="contact-chip"
            >
              <Globe size={15} />
              <span>github.com/Yassin-2</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Yassin Gihozo · Built with React &amp; Vite</span>
      </footer>
    </div>
  );
}
