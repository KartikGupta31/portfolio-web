import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { MdEmail } from 'react-icons/md';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Terminal,
  Braces,
  Layers3,
  ChartNoAxesCombined,
  BookOpen,
  Sparkles
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'Universal Fit',
    type: 'SMART CLOTHING SIZE RECOMMENDATION PLATFORM',
    description: 'A clothing size recommendation platform that helps users find suitable sizes across brands using body measurements and brand-specific size charts.',
    details: [
      'JWT authentication & role-based access',
      'Measurement management and consent',
      'Python FastAPI recommendation engine',
      'Admin tools for brand and size-chart management'
    ],
    stack: ['Java', 'Spring Boot', 'React', 'MongoDB', 'FastAPI', 'Redis', 'Docker'],
    icon: Layers3,
    className: 'project-lime',
    liveLink: 'YOUR_UNIVERSAL_FIT_DEPLOYED_URL',
    link: 'https://github.com/KartikGupta31/universal-fit'
  },
  {
    number: '02',
    name: 'Car Sales Analytics',
    type: 'ANALYTICS & AI RECOMMENDATION SYSTEM',
    description: 'A production-style application for secure inventory and sales management, business analytics, and customer-centric car recommendations.',
    details: [
      'ADMIN/USER access with JWT & Spring Security',
      'MongoDB aggregation analytics endpoints',
      'Revenue, monthly trends and top-brand reports',
      'Python Flask AI recommendation microservice'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'Spring Security', 'Python', 'Docker', 'OpenAPI'],
    icon: ChartNoAxesCombined,
    className: 'project-purple',
    liveLink: 'YOUR_CAR_SALES_DEPLOYED_URL',
    link: 'https://github.com/KartikGupta31/car-sales-analytics'
  },
  {
    number: '03',
    name: 'Journal Entry Manager',
    type: 'SECURE JOURNAL MANAGEMENT SYSTEM',
    description: 'A backend application that enables users to create, read, update and delete personal journal entries through secure RESTful APIs.',
    details: [
      'Secure authentication and authorization',
      'User-specific journal data access',
      'MongoDB storage and retrieval',
      'RESTful CRUD API design'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs'],
    icon: BookOpen,
    className: 'project-blue',
    liveLink: 'YOUR_JOURNAL_MANAGER_DEPLOYED_URL',
    link: 'https://github.com/KartikGupta31/Journal'
  }
];

const skills = [
  { title: 'LANGUAGES', icon: Code2, items: ['Java', 'Python'] },
  { title: 'BACKEND', icon: Server, items: ['Spring Boot', 'Spring Security', 'Hibernate', 'REST API Development'] },
  { title: 'DATABASES & CACHE', icon: Database, items: ['MongoDB', 'MySQL', 'Redis'] },
  { title: 'TOOLS & TESTING', icon: Terminal, items: ['Maven', 'Git', 'Docker', 'Postman', 'JUnit', 'Mockito'] },
  { title: 'CORE CONCEPTS', icon: Braces, items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'System Design Basics'] }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
      <i />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [cursorHover, setCursorHover] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const onMove = (e) => {
    mx.set((e.clientX / window.innerWidth) - 0.5);
    my.set((e.clientY / window.innerHeight) - 0.5);
  };

  const closeMenu = () => setMenuOpen(false);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact']
  ];

  // CUSTOM CURSOR
  useEffect(() => {
    const moveCursor = (e) => {
      setCursor({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e) => {
      setCursorHover(
        Boolean(
          e.target.closest(
            'a, button, input, textarea, [role="button"]'
          )
        )
      );
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className="site-shell" onMouseMove={onMove}>
      <div className="noise" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVBAR (from cinematic homepage) */}
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">K.</span>
          <span>KARTIK KASAUDHAN</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        {/* CINEMATIC HERO SECTION (from kartik-portfolio-cinematic.zip) */}
        <section className="hero" id="home">
          <div className="hero-meta">
            <span className="status-badge">
              <i className="status-dot" aria-hidden="true" />
              OPEN TO INTERNSHIPS &amp; FULL-TIME ROLES
            </span>
            <span className="meta-right">
              JAVA BACKEND DEVELOPER <b>·</b> INDIA
            </span>
          </div>

          <div className="hero-stage">
            <div className="hero-side hero-side-left">
              <span className="vertical-label">BUILDING WITH LOGIC, CREATING WITH PURPOSE</span>
              <div className="side-index"></div>
            </div>

            <motion.div
              className="portrait-wrap"
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              initial={{ opacity: 0, scale: 0.86, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="portrait-halo" />
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="orbit-dot dot-a" />
              <div className="orbit-dot dot-b" />
              <div className="portrait-frame">
                <img src="/kartik-portrait.webp" alt="Portrait of Kartik Kasaudhan" />
                <div className="portrait-shade" />
                <span className="portrait-corner corner-tl" />
                <span className="portrait-corner corner-br" />
              </div>
              <div className="portrait-caption">
                <span>THE DEVELOPER</span>
              </div>
            </motion.div>

            <div className="hero-side hero-side-right">
              <a href="#about" className="scroll-cue">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDownRight size={17} />
              </a>
              <span className="vertical-label">JAVA · SPRING BOOT · SYSTEMS</span>
            </div>

            <motion.div
              className="hero-title"
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.9 }}
            >
              <div className="title-kicker">
                <span className="kicker-line" /> HELLO, I AM
              </div>
              <h1>
                KARTIK<br />
                <em>KASAUDHAN</em><sup>®</sup>
              </h1>
              <div className="hero-bottomline">
                <p>
                  I build <strong>reliable backends</strong> and<br className="desktop-break" /> turn complex ideas into useful products.
                </p>
                <a href="#projects" className="round-link" aria-label="Explore projects">
                  <ArrowDownRight size={22} />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="hero-footer">
            <a href="#about">
              SCROLL TO DISCOVER <span className="tiny-arrow">↓</span>
            </a>
            <span className="hero-footer-center">DESIGNING THE LOGIC BEHIND THE EXPERIENCE</span>
            <span>© 2026 — PORTFOLIO</span>
          </div>
        </section>

        {/* ABOUT SECTION (from updated kartik-portfolio.zip) */}
        <section id="about" className="about-section section-wrap section-pad">
          <div className="about-container">
            <div className="about-photo">
              <img
                src="/kartik-photo.png"
                alt="Kartik Kasaudhan"
              />
            </div>

            <div className="about-content">
             

              <h2>
                A little about <span>me.</span>
              </h2>

              <p>
                Hi, I'm Kartik Kasaudhan, a Java Backend Developer
                passionate about building scalable applications,
                secure REST APIs, and reliable backend systems.
              </p>

              <p>
                Currently pursuing my MCA at VIT, I enjoy solving
                problems, learning new technologies, and turning
                ideas into practical software solutions.
              </p>

              <div className="about-socials">
                <a
                  href="https://github.com/KartikGupta31"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://linkedin.com/in/kartik-kasaudhan-95941725b"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://leetcode.com/u/Kartik_g31/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                >
                  <SiLeetcode />
                </a>

                <a
                  href="mailto:kartikgupta3105@gmail.com"
                  aria-label="Email"
                >
                  <MdEmail />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills section-wrap section-pad" id="skills">
          <SectionLabel>
           
          </SectionLabel>

          <div className="section-heading-row">
            <h2>
              TOOLS OF<br />
              <span>THE TRADE.</span>
            </h2>

            <p>
              Technologies and fundamentals I use to design,
              build and ship dependable backend applications.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon;

              return (
                <motion.article
                  className="skill-card"
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * .06 }}
                >
                  <div className="skill-card-head">
                    <Icon size={19} />
                    <span>0{i + 1}</span>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-pills">
                    {group.items.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects section-wrap section-pad" id="projects">
          <SectionLabel number>
            
          </SectionLabel>

          <div className="section-heading-row">
            <h2>
              BUILT TO<br />
              <span>DO MORE.</span>
            </h2>

            <p>
              A selection of backend-focused projects where APIs,
              data and practical problem-solving come together.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <motion.article
                  className={`project-card ${project.className}`}
                  key={project.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: .15 }}
                  variants={fadeUp}
                >
                  <div className="project-visual">
                    <div className="visual-top" />

                    <div className="visual-symbol">
                      <Icon strokeWidth={1.1} />
                    </div>

                    <div className="visual-code">
                      <span>public class</span>{' '}
                      <b>{project.name.replaceAll(' ', '')}</b>{' '}
                      <span>{'{'}</span>
                      <br />
                      <i>// built with purpose</i>
                      <br />
                      <span>{'}'}</span>
                    </div>

                    <div className="visual-bottom">
                      <span>JAVA • BACKEND • SYSTEMS</span>
                      <Sparkles size={15} />
                    </div>
                  </div>

                  <div className="project-info">
                    <div className="project-number">
                      {project.number} / PROJECT
                    </div>

                    <p className="project-type">
                      {project.type}
                    </p>

                    <h3>{project.name}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <ul>
                      {project.details.map(detail => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>

                    <div className="project-stack">
                      {project.stack.map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {/* TWO PROJECT BUTTONS */}
                    <div className="project-actions">
                      <a
                        className="view-project-btn"
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        VIEW PROJECT
                        <ArrowUpRight size={16} />
                      </a>

                      <a
                        className="github-project-btn"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.name} source code on GitHub`}
                      >
                        <FaGithub size={21} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="education section-wrap section-pad">
          <SectionLabel number>
            
          </SectionLabel>

          <div className="section-heading-row">
            <h2>
              LEARNING.<br />
              <span>BUILDING.</span>
            </h2>

            <p>
              Always curious. Always improving. Focused on strengthening
              the fundamentals and applying them to real projects.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-date">2025 — 2027</span>
              <div>
                <h3>Master of Computer Applications</h3>
                <p>Vellore Institute of Technology</p>
              </div>
              <span className="timeline-status">IN PROGRESS</span>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">2021 — 2024</span>
              <div>
                <h3>Bachelor of Computer Applications</h3>
                <p>Jhunjhunwala P.G. College, Ayodhya</p>
              </div>
              <span className="timeline-status">COMPLETED</span>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">2019 — 2021</span>
              <div>
                <h3>High School & Intermediate</h3>
                <p>Indirapuram Public School, Ayodhya</p>
              </div>
              <span className="timeline-status">COMPLETED</span>
            </div>

            <div className="timeline-item">
              <span className="timeline-date">CERTIFICATION</span>
              <div>
                <h3>Git & GitHub Bootcamp</h3>
                <p>LetsUpgrade</p>
              </div>
              <span className="timeline-status">CERTIFIED</span>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact section-wrap section-pad" id="contact">
          <SectionLabel number="05">
            LET'S CONNECT
          </SectionLabel>

          <div className="contact-panel">
            <div className="contact-glow" />

            <p className="eyebrow">
              HAVE AN OPPORTUNITY OR AN IDEA?
            </p>

            <h2>
              LET'S BUILD<br />
              <em>SOMETHING</em><br />
              MEANINGFUL<span>.</span>
            </h2>

            <a
              className="button button-primary contact-button"
              href="mailto:kartikgupta3105@gmail.com"
            >
              SAY HELLO <ArrowUpRight size={17} />
            </a>

            <div className="contact-bottom">
              <a href="mailto:kartikgupta3105@gmail.com">
                <Mail size={16} />
                kartikgupta3105@gmail.com
              </a>

              <div className="socials">
                <a
                  href="https://github.com/KartikGupta31"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>

                <a
                  href="https://linkedin.com/in/kartik-kasaudhan-95941725b"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          KK<span>.</span>
        </a>

        <span>DESIGNED & BUILT BY KARTIK KASAUDHAN</span>

        <a href="#home">
          BACK TO TOP ↑
        </a>

        <small>© 2026</small>
      </footer>

      {/* CUSTOM CURSOR */}
      <div
        className={`custom-cursor ${cursorHover ? 'hover' : ''}`}
        style={{
          left: `${cursor.x}px`,
          top: `${cursor.y}px`
        }}
      />
    </div>
  );
}

export default App;
