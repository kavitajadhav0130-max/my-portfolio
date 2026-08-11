import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowDown,
  FaArrowUp,
  FaBriefcase,
  FaCode,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaMoon,
  FaTimes,
  FaBars,
  FaSun,
} from "react-icons/fa";
import kavitaImage from "./assets/kavita.jpg";
import kavitaAboutMeImage from "./assets/kavita-aboutme-photo.jpg";
import myCv from "./assets/Jadhav_CV_EN.pdf";
import "./index.css";

const contentLibrary = {
  de: {
    navHome: "Startseite",
    navAbout: "Über mich",
    navProjects: "Projekte",
    navExp: "Erfahrung",
    navEdu: "Ausbildung",
    ctaContact: "Kontakt",
    heroHeading: "HALLO, ICH BIN KAVITA JADHAV",
    heroBio:
      "Neugierig von Natur aus 🔍, Entwicklerin aus Leidenschaft 💻. Ich baue Software 🚀, löse Probleme 🧩 und lerne jeden Tag etwas Neues 📚.",
    heroKicker: "FULL-STACK SOFTWARE DEVELOPER · COMPUTER SCIENCE",
    viewProjects: "Projekte ansehen",
    aboutHeading: "Über mich",
    aboutVision:
      "🎓 Masterstudentin Informatik & 💻 Full-Stack Softwareentwicklerin",
    aboutPara1:
      "Ich verbinde meine akademische Ausbildung in Deutschland mit praktischer Erfahrung in der Entwicklung von Enterprise-Software. Besonders gerne übersetze ich komplexe Anforderungen in klare, wartbare und benutzerfreundliche Lösungen.",
    aboutPara2:
      "Mein Fokus liegt auf modularen Frontends, zuverlässigen APIs, Datenbanken und modernen Webtechnologien. Dabei lerne ich kontinuierlich weiter und arbeite gerne an Projekten, bei denen Technik einen echten praktischen Nutzen schafft.",
    skillsHeader: "Mein Fähigkeiten-Arsenal",
    projectsTitle: "Ausgewählte Projekte",
    expWatermark: "ERFAHRUNG",
    eduWatermark: "BILDUNGSWEG",
    projectAll: "Alle",
    projectFrontend: "Frontend",
    projectBackend: "Backend",
    projectDatabase: "Datenbank",
    details: "Details",
    experienceMore: "Erfahrung & Wirkung",
    educationMore: "Mein Bildungsweg",
    contactHeading: "LET'S BUILD SOMETHING",
    modalHeading: "Kontakt aufnehmen",
    formName: "Ihr Name",
    formEmail: "Ihre E-Mail",
    formMsg: "Ihre Nachricht...",
    formSend: "Nachricht senden",
    copyEmail: "E-Mail kopieren",
    copied: "Kopiert!",
    backTop: "Nach oben",
    available: "Offen für Werkstudenten- & Software-Positionen",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navExp: "Experience",
    navEdu: "Education",
    ctaContact: "Contact",
    heroHeading: "HELLO, I AM KAVITA JADHAV",
    heroBio:
      "Curious by nature 🔍, developer by choice 💻. I build software 🚀, solve problems 🧩, and keep learning something new every day 📚.",
    heroKicker: "FULL-STACK SOFTWARE DEVELOPER · COMPUTER SCIENCE",
    viewProjects: "View projects",
    aboutHeading: "About Me",
    aboutVision:
      "🎓 Computer Science Master's Student & 💻 Full-Stack Software Developer",
    aboutPara1:
      "I combine my academic background in Germany with hands-on experience building enterprise software. I enjoy turning complex requirements into clean, maintainable and user-friendly solutions.",
    aboutPara2:
      "My focus is on modular frontends, reliable APIs, databases and modern web technologies. I continuously learn, experiment and enjoy projects where technology creates practical value.",
    skillsHeader: "My Arsenal of Skills",
    projectsTitle: "Featured Projects",
    expWatermark: "EXPERIENCE",
    eduWatermark: "EDUCATION",
    projectAll: "All",
    projectFrontend: "Frontend",
    projectBackend: "Backend",
    projectDatabase: "Database",
    details: "Details",
    experienceMore: "Experience & impact",
    educationMore: "My education journey",
    contactHeading: "LET'S BUILD SOMETHING",
    modalHeading: "Get In Touch",
    formName: "Your Name",
    formEmail: "Your Email",
    formMsg: "Your Message...",
    formSend: "Send Message",
    copyEmail: "Copy email",
    copied: "Copied!",
    backTop: "Back to top",
    available: "Open to working-student & software opportunities",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
  },
};

const technicalSkills = [
  "Java", "Python", "JavaScript", "PHP", "C#", "C++", "SQL", "React.js",
  "HTML5", "CSS3", "Node.js", "Express.js", "RESTful APIs", "Postman",
  "Render", "JSON", "XML", "MySQL", "DBeaver", "Git", "GitLab",
  "ERP Architecture", "Tableau", "Power BI", "AWS Cloud", "Microsoft Azure",
];

const skillGroups = {
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3", "Web Development"],
  Backend: ["Node.js", "Express.js", "Java", "Python", "PHP", "RESTful APIs", "C#", "C++"],
  Data: ["SQL", "MySQL", "DBeaver", "JSON", "XML", "Tableau", "Power BI"],
  Cloud: ["AWS Cloud", "Microsoft Azure", "Render", "Git", "GitLab", "Postman"],
};

const educationEntries = [
  {
    institution: "Technische Hochschule Bingen, Germany",
    universityUrl: "https://www.th-bingen.de/en/studium/master/computer-science",
    degree: "M.Sc. in Computer Science",
    duration: "Oct 2026 - Present",
    status: "In Progress (Expected Coursework)",
    accentClass: "blue-edge",
    isNew: true,
    logoText: "THB",
    details:
      "Architecture of Information Systems, Systems Analysis, Advanced Database Systems, Advanced Software Engineering",
  },
  {
    institution: "Technical University of Dresden, Germany",
    universityUrl:
      "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/computational-modeling-and-simulation",
    degree: "M.Sc. in Computational Modeling and Simulation",
    duration: "Oct 2024 - Sept 2026",
    status: "Transferred Track",
    accentClass: "blue-edge",
    isNew: false,
    logoText: "TUD",
    details:
      "Advanced Logical Modeling, Machine Learning and Data Analysis, Knowledge Representation, Foundations of Data Visualization",
  },
  {
    institution: "MET's Institute of Engineering, Pune University",
    universityUrl: "https://metbkcengg.ac.in/mca/",
    degree: "Master in Computer Application",
    duration: "June 2020 - May 2022",
    status: "Completed Track",
    accentClass: "gold-edge",
    isNew: false,
    logoText: "MET",
    details: "Master's-level Computer Application education in Pune, India.",
  },
  {
    institution: "Ashoka Center for Business and Computer Studies, Pune University",
    universityUrl: "https://acbcs.edu.in/pages/courses-b.sc-computer-science-course",
    degree: "Bachelor in Computer Science",
    duration: "July 2017 - May 2020",
    status: "Completed Track",
    accentClass: "gold-edge",
    isNew: false,
    logoText: "ACB",
    details: "Bachelor's-level Computer Science education in Pune, India.",
  },
];

const projects = [
  {
    title: "Enterprise ERP Management Platform",
    category: "Frontend",
    tags: ["React.js", "TypeScript", "Node.js", "RESTful APIs"],
    desc:
      "Architected modular enterprise ERP components and interactive dashboards for real-time industrial tracking. Integrated backend systems and used Postman for API testing and endpoint validation.",
    number: "01",
    accent: "cyan",
  },
  {
    title: "Metro Transit & Ticket Management System",
    category: "Backend",
    tags: ["Java", "SQL", "Relational Databases", "OOP"],
    desc:
      "Engineered a secure ticket-booking desktop application using Core Java with transaction validation. Designed optimized relational schemas and structured SQL queries for data integrity.",
    number: "02",
    accent: "gold",
  },
  {
    title: "Digital Beauty Parlour Platform",
    category: "Database",
    tags: ["PHP", "MySQL", "Web Development", "Render Hosting"],
    desc:
      "Built a responsive appointment-booking web ecosystem with scheduling conflict detection, secure MySQL schemas and end-to-end cloud deployment on Render.",
    number: "03",
    accent: "violet",
  },
];

const experiences = [
  {
    date: "October 2025",
    company: "Technische Universität Dresden",
    role: "Academic STIK-Tutor / CS Community Guide",
    duration: "Oct 2025 – Sept 2026",
    description:
      "Supported students and community activities while contributing to university events, mentoring and technical guidance.",
  },
  {
    date: "April 2022",
    company: "Catapharma Chemicals Pvt. Ltd.",
    role: "Full-Stack Software Developer",
    duration: "Apr 2022 - Apr 2023",
    description:
      "Worked on full-stack software development with a focus on practical business requirements, enterprise workflows and application functionality.",
  },
];

function App() {
  const [currentLang, setCurrentLang] = useState("de");
  const [activeSection, setActiveSection] = useState("home");
  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const text = contentLibrary[currentLang];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "experience", "education"];
      const scrollPosition = window.scrollY + 180;
      let found = "home";
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop) found = section;
      });
      setActiveSection(found);
      setShowTop(window.scrollY > 550);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress((window.scrollY / maxScroll) * 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const phrases = [
      "I build clean digital experiences.",
      "I turn ideas into software.",
      "I solve problems with code.",
    ];
    const phrase = phrases[typingIndex % phrases.length];
    let index = 0;
    setTypedText("");
    const timer = setInterval(() => {
      index += 1;
      setTypedText(phrase.slice(0, index));
      if (index >= phrase.length) {
        clearInterval(timer);
        setTimeout(() => setTypingIndex((value) => value + 1), 1200);
      }
    }, 55);
    return () => clearInterval(timer);
  }, [typingIndex]);

  useEffect(() => {
    document.body.style.overflow = showForm || mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm, mobileMenuOpen]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return projects;
    return projects.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("kavitajadhav0130@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:kavitajadhav0130@gmail.com";
    }
  };

  const navItems = [
    ["home", text.navHome],
    ["about", text.navAbout],
    ["projects", text.navProjects],
    ["experience", text.navExp],
    ["education", text.navEdu],
  ];

  return (
    <div className="portfolio-wrapper">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="scroll-progress" style={{ width: `${Math.min(100, scrollProgress)}%` }} />

      <header className="navbar">
        <button className="logo" onClick={() => scrollTo("home")} aria-label="Go home">
          <span className="logo-r">KJ</span>
          <span className="logo-name">Kavita Jadhav</span>
        </button>

        <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          {navItems.map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} className={activeSection === id ? "active" : ""}>
              {label}
            </button>
          ))}
          <button className="flag-btn" onClick={() => setCurrentLang((lang) => (lang === "de" ? "en" : "de"))}>
            {currentLang === "de" ? "🇺🇸 EN" : "🇩🇪 DE"}
          </button>
          <button
            className="theme-toggle"
            onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
            aria-label={theme === "dark" ? text.themeLight : text.themeDark}
            title={theme === "dark" ? text.themeLight : text.themeDark}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <button className="contact-btn" onClick={() => { setShowForm(true); setMobileMenuOpen(false); }}>
            {text.ctaContact}
          </button>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation">
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      <main>
        <section id="home" className="light-theme hero-section">
          <div className="hero-image-container">
            <div className="hero-image-glow" />
            <img src={kavitaImage} alt="Kavita Jadhav" />
            <span className="floating-chip chip-one">React.js</span>
            <span className="floating-chip chip-two">Java</span>
            <span className="floating-chip chip-three">SQL</span>
          </div>

          <div className="hero-text-container">
            <div className="availability"><span /> {text.available}</div>
            <p className="hero-kicker">{text.heroKicker}</p>
            <h1>{text.heroHeading}</h1>
            <p className="bio-paragraph">{text.heroBio}</p>
            <div className="typing-line"><span className="typing-dot" /> {typedText}<span className="cursor">|</span></div>

            <div className="action-row">
              <a href={myCv} download="Jadhav_CV_EN.pdf" className="filled-btn">
                {currentLang === "de" ? "CV HERUNTERLADEN" : "DOWNLOAD CV"}
                <FaArrowDown />
              </a>
              <button className="outline-btn" onClick={() => scrollTo("projects")}>
                {text.viewProjects} <FaExternalLinkAlt />
              </button>
            </div>

            <div className="social-icons">
              <a href="https://github.com/kavitajadhav0130-max" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/kavita-jadhav-dev" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="mailto:kavitajadhav0130@gmail.com" aria-label="Email"><FaEnvelope /></a>
              <button onClick={copyEmail} aria-label={text.copyEmail} title={text.copyEmail}>{copied ? "✓" : <FaCopy />}</button>
            </div>
          </div>
        </section>

        <section id="about" className="dark-theme about-section">
          <div className="section-eyebrow">01 / ABOUT</div>
          <div className="about-grid">
            <div className="about-text">
              <h2>{text.aboutHeading}</h2>
              <div className="vision-title">{text.aboutVision}</div>
              <p>{text.aboutPara1}</p>
              <p>{text.aboutPara2}</p>

              <h3 className="skills-title">🛠 {text.skillsHeader}</h3>
              <div className="skill-category-grid">
                {Object.entries(skillGroups).map(([group, skills]) => (
                  <div className="skill-category" key={group}>
                    <span className="category-label">{group}</span>
                    <div className="skills-pill-box">
                      {skills.map((skill) => <span className="skill-pill" key={skill}><i />{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glowing-frame-wrapper">
              <div className="about-stats">
                <div><strong>4+</strong><span>Academic Tracks</span></div>
                <div><strong>20+</strong><span>Technologies</span></div>
                <div><strong>3</strong><span>Featured Projects</span></div>
              </div>
              <div className="oval-glowing-hoop">
                <img src={kavitaAboutMeImage} alt="Kavita Jadhav profile" />
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-wrapper-row" aria-label="Technical skills">
          <div className="marquee">
            <div className="marquee-content">
              {[...technicalSkills, ...technicalSkills].map((skill, i) => (
                <div key={`${skill}-${i}`} className="skill-badge"><FaCode /><span>{skill}</span></div>
              ))}
            </div>
          </div>
        </div>

        <section id="projects" className="dark-theme projects-section">
          <div className="section-heading-row">
            <div>
              <div className="section-eyebrow">02 / PROJECTS</div>
              <h2 className="section-main-heading-light">{text.projectsTitle}</h2>
            </div>
            <div className="project-counter">{String(filteredProjects.length).padStart(2, "0")} PROJECTS</div>
          </div>

          <div className="filter-row">
            {["All", "Frontend", "Backend", "Database"].map((filter) => (
              <button key={filter} className={projectFilter === filter ? "selected" : ""} onClick={() => setProjectFilter(filter)}>
                {filter === "All" ? text.projectAll : filter === "Frontend" ? text.projectFrontend : filter === "Backend" ? text.projectBackend : text.projectDatabase}
              </button>
            ))}
          </div>

          <div className="projects-display-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  key={project.title}
                  className={`project-display-card ${project.accent}`}
                >
                  <div className="project-number">{project.number}</div>
                  <div className="project-icon"><FaCode /></div>
                  <div className="card-top-content">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <p>{project.desc}</p>
                  </div>
                  <button className="project-details-btn" onClick={() => setSelectedProject(project)}>
                    {text.details} <FaArrowDown />
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section id="experience" className="dark-theme experience-section">
          <div className="section-eyebrow">03 / EXPERIENCE</div>
          <h2 className="section-main-heading-light">{text.experienceMore}</h2>
          <div className="experience-timeline">
            {experiences.map((item, index) => (
              <motion.article
                initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="timeline-item"
                key={item.company}
              >
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-dot"><FaBriefcase /></div>
                <div className="timeline-card-wrapper">
                  <span className="duration-stamp">{item.duration}</span>
                  <h3>{item.company}</h3>
                  <h4>{item.role}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="dark-theme education-section">
          <div className="section-eyebrow">04 / EDUCATION</div>
          <h2 className="section-main-heading-light">{text.educationMore}</h2>
          <div className="education-cards-grid">
            {educationEntries.map((item) => (
              <motion.article whileHover={{ y: -7 }} key={item.institution} className={`edu-card ${item.accentClass}`}>
                {item.isNew && <span className="new-badge"><span className="new-dot" />NEW</span>}
                <div className="edu-top"><div className="edu-logo-circle">{item.logoText}</div><FaGraduationCap /></div>
                <h3>{item.degree}</h3>
                <h4><a href={item.universityUrl} target="_blank" rel="noopener noreferrer">{item.institution} <FaExternalLinkAlt /></a></h4>
                <p className="duration-stamp">{item.duration}</p>
                <p className="note-status-highlight">{item.status}</p>
                <p className="edu-details">{item.details}</p>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div><span className="logo-r">KJ</span> © {new Date().getFullYear()} Kavita Jadhav</div>
        <button onClick={() => scrollTo("home")}>{text.backTop} <FaArrowUp /></button>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="back-to-top" onClick={() => scrollTo("home")} aria-label={text.backTop}>
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showForm && (
          <motion.div className="form-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)}>
            <motion.form
              action="https://formspree.io/f/mdeneezk"
              method="POST"
              className="popup-contact-form"
              initial={{ y: 25, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="close-popup-btn" onClick={() => setShowForm(false)} aria-label="Close"><FaTimes /></button>
              <span className="form-kicker">CONTACT / 05</span>
              <h3>{text.modalHeading}</h3>
              <p>Have a project, opportunity or question? Send me a message.</p>
              <input type="text" name="name" placeholder={text.formName} required />
              <input type="email" name="email" placeholder={text.formEmail} required />
              <textarea name="message" placeholder={text.formMsg} rows="5" required />
              <button type="submit" className="submit-form-btn">{text.formSend} <FaArrowDown /></button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="project-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.div className="project-modal" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 25 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-icon-btn" onClick={() => setSelectedProject(null)} aria-label="Close"><FaTimes /></button>
              <span className="project-category">{selectedProject.category}</span>
              <div className="modal-project-number">{selectedProject.number}</div>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.desc}</p>
              <div className="modal-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <button className="filled-btn" onClick={() => setSelectedProject(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
