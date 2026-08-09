import kavitaImage from "./assets/kavita.jpg";
import kavitaAboutMeImage from "./assets/kavita-aboutme-photo.jpg";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import {
  FaInstagram,
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaGraduationCap,
  FaTrophy,
  FaTimes,
  FaExternalLinkAlt,
} from "react-icons/fa";
import "./App.css";

// 1. Language Content Dictionary Map
const contentLibrary = {
  de: {
    navHome: "Startseite",
    navAbout: "Über Mich",
    navProjects: "Projekte",
    navExp: "Berufserfahrung",
    navEdu: "Ausbildung",
    navSuccess: "Erfolge",
    ctaContact: "Kontakt",
    heroHeading: "HALLO, ICH BIN KAVITA JADHAV",
    heroBio:
      "Neugierig von Natur aus🔍, Entwickler nach Wahl💻. Ich baue Software🚀, löse Probleme🧩 und lerne jeden Tag etwas Neues📚",

    aboutHeading: "Über Mich",
    aboutVision:
      "🎓 Informatik-Masterstudent & 💻 Full-Stack Softwareentwicklerin",
    aboutPara1:
      "Hallo, ich bin Kavita Jadhav. Ich verbinde akademische Spitzenforschung in Deutschland mit praktischer Unternehmenserfahrung im Full-Stack-Engineering. Mit einer starken Basis aus meinem Informatikstudium und realer Erfahrung in der Entwicklung komplexer ERP-Systeme schließe ich die Lücke zwischen Theorie und produktionsreifer Software.",
    aboutPara2:
      "Ich absolviere derzeit mein Masterstudium in Informatik. Meine Leidenschaft liegt darin, skalierbare Backend-Architekturen zu entwerfen, performante Benutzeroberflächen zu bauen und Datenstrukturen zu optimieren, um reale geschäftliche Herausforderungen zu lösen.",
    skillsHeader: " Mein Fähigkeiten-Arsenal",

    projectsTitle: "Ausgewählte Projekte",
    expWatermark: "ERFAHRUNG",
    eduWatermark: "BILDUNGSWEG",
    achWatermark: "ERFOLGE",
    contactHeading: "GET IN TOUCH",
    modalHeading: "Kontaktieren Sie mich",
    formName: "Ihr Name",
    formEmail: "Ihre E-Mail",
    formMsg: "Ihre Nachricht...",
    formSend: "Nachricht Senden",
  },
  en: {
    navHome: "Home",
    navAbout: "About Me",
    navProjects: "Projects",
    navExp: "Experience",
    navEdu: "Education",
    navSuccess: "Achievements",
    ctaContact: "Contact",
    heroHeading: "HELLO, I AM KAVITA JADHAV",
    heroBio:
      "Curious by nature🔍, developer by choice💻. I build software🚀, solve problems🧩, and keep learning something new every day📚.",
    aboutHeading: "About Me",
    aboutHeading: "About Me",
    aboutVision:
      "🎓 Computer Science Master's Student & 💻 Full-Stack Software Developer",
    aboutPara1:
      "Good day! I am Kavita Jadhav. I bridge the gap between advanced academic research in Germany and professional full-stack enterprise engineering. Combining a strong foundational background in Computer Science with real-world experience building complex ERP platforms, I specialize in turning complex logical requirements into production-ready software systems.",
    aboutPara2:
      "Currently navigating my Master's track in computer science, my engineering focus centers on architecting clean, modular frontend structures, streamlining backend APIs, and tuning database performance to deliver impactful solutions.",
    skillsHeader: " My Arsenal of Skills",

    projectsTitle: "Featured Projects",
    expWatermark: "EXPERIENCE",
    eduWatermark: "EDUCATION",
    achWatermark: "ACHIEVEMENTS",
    contactHeading: "GET IN TOUCH",
    modalHeading: "Get In Touch",
    formName: "Your Name",
    formEmail: "Your Email",
    formMsg: "Your Message...",
    formSend: "Send Message",
  },
};

const technicalSkills = [
  "Java",
  "Python",
  "JavaScript",
  "PHP",
  "C#",
  "C++",
  "SQL",
  "React.js",
  "HTML5",
  "CSS3",
  "Web Development",
  "WordPress (CMS)",
  "Node.js",
  "Express.js",
  "RESTful APIs",
  "Postman",
  "Render",
  "JSON",
  "XML",
  "MySQL",
  "DBeaver",
  "Git",
  "GitLab",
  "ERP Architecture",
  "Tableau",
  "Power BI",
  "AWS Cloud",
  "Microsoft Azure",
];

const educationEntries = [
  {
    institution: "Technische Hochschule Bingen, Germany",
    universityUrl:
      "https://www.th-bingen.de/en/studium/master/computer-science",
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
  },
  {
    institution:
      "Ashoka Center for Business and Computer Studies, Pune University",
    universityUrl:
      "https://acbcs.edu.in/pages/courses-b.sc-computer-science-course",
    degree: "Bachelor in Computer Science",
    duration: "July 2017 - May 2020",
    status: "Completed Track",
    accentClass: "gold-edge",
    isNew: false,
    logoText: "ACB",
  },
];

function App() {
  const [currentLang, setCurrentLang] = useState("de");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const text = contentLibrary[currentLang];
  const [showForm, setShowForm] = useState(false);
  // Tracks which experience tree node branch is currently active and expanded
  const [activeExpBranch, setActiveExpBranch] = useState(0);

  const projectDataList = [
    {
      title: "Enterprise ERP Management Platform",
      tags: ["React.js", "TypeScript", "Node.js", "RESTful APIs"],
      desc: "Architected modular enterprise ERP components and interactive dashboards for real-time industrial tracking. Integrated complex backend systems and utilized Postman automation for comprehensive API testing and strict endpoint validation rules.",
    },
    {
      title: "Metro Transit & Ticket Management System",
      tags: ["Java", "SQL", "Relational Databases", "OOP"],
      desc: "Engineered a secure ticket booking desktop application using Core Java, featuring structural transaction validation filters. Designed optimized relational database schemas and executed structured SQL query streams managed via DBeaver for data integrity.",
    },
    {
      title: "Digital Beauty Parlour Platform",
      tags: ["PHP", "MySQL", "Web Development", "Render Hosting"],
      desc: "Built a production-grade, highly responsive appointment booking web ecosystem equipped with automated scheduling conflict detection checks. Implemented secure relational database schemas natively in MySQL and deployed the app end-to-end on Render cloud infrastructure.",
    },
  ];

  // 3. Automated Scroll Detection Algorithm
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "projects",
        "experience",
        "education",
        "activities",
      ];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (
          el &&
          scrollPosition >= el.offsetTop &&
          scrollPosition < el.offsetTop + el.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="portfolio-wrapper">
      {/* SECTION I: TOP BAR HEADER NAVIGATION LINK BAR */}
      <header className="navbar">
        <div className="logo">
          <span className="logo-r">KJ🌟</span>
          <span className="logo-name">Kavita Jadhav</span>
        </div>
        <nav className="nav-links">
          <a href="#home" className={activeSection === "home" ? "active" : ""}>
            {text.navHome}
          </a>
          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
          >
            {text.navAbout}
          </a>
          <a
            href="#projects"
            className={activeSection === "projects" ? "active" : ""}
          >
            {text.navProjects}
          </a>

          <a
            href="#experience"
            className={activeSection === "experience" ? "active" : ""}
          >
            {text.navExp}
          </a>
          <a
            href="#education"
            className={activeSection === "education" ? "active" : ""}
          >
            {text.navEdu}
          </a>
          {/* <a
            href="#activities"
            className={activeSection === "activities" ? "active" : ""}
          >
            {text.navSuccess}
          </a> */}

          <button
            className="flag-btn"
            onClick={() => setCurrentLang(currentLang === "de" ? "en" : "de")}
          >
            {currentLang === "de" ? "🇺🇸 EN" : "🇩🇪 DE"}
          </button>

          <button className="contact-btn" onClick={() => setShowForm(true)}>
            {text.ctaContact}
          </button>
        </nav>
      </header>

      {/* SECTION II: HOME MAIN HERO CORE SPLIT GRID VIEW */}
      <section id="home" className="light-theme hero-section">
        <div className="hero-image-container">
          <img
            src={kavitaImage}
            className="hero-image-container"
            alt="Profile"
          />

          {/* <img src="./Users/kavitajadhav/my-portfolio/src/assets/kavita.jpg" alt="Profile" /> */}
        </div>
        <div className="hero-text-container">
          <h1>{text.heroHeading}</h1>
          <p className="bio-paragraph">{text.heroBio}</p>
          <div className="action-row">
            <a
              href="/Kavita_CV_ATS.pdf"
              download="Kavita_CV_ATS.pdf"
              className="filled-btn"
            >
              DOWNLOAD CV
            </a>

            {showForm && (
              <div className="form-overlay" onClick={() => setShowForm(false)}>
                <form
                  action="https://formspree.io/f/mdeneezk"
                  method="POST"
                  className="popup-contact-form"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="close-popup-btn"
                    onClick={() => setShowForm(false)}
                  >
                    &times;
                  </button>

                  <h3>Get In Touch</h3>

                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows="4"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-form-btn">
                    Send Message
                  </button>
                </form>
              </div>
            )}
            <button
              className={"filled-btn"}
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? "CLOSE FORM" : "CONTACT INFO"}
            </button>
          </div>

          <div className="social-icons">
            {/* <a href="#instagram">
              <FaInstagram />
            </a>
            <a href="#whatsapp">
              <FaWhatsapp />
            </a> */}
            <a href="https://github.com/kavitajadhav0130-max">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kavita-jadhav-94b40826b?utm_source=share_via&utm_content=profile&utm_medium=member_ios">
              <FaLinkedin />
            </a>
            <a href="mailto:kavitajadhav0130@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION III: ABOUT BIOGRAPHY GRID ROW WITH GOLD HOOP */}
      <section id="about" className="dark-theme about-section">
        <div className="about-grid">
          <div className="about-text">
            <h2>{text.aboutHeading}</h2>
            <div className="vision-title">{text.aboutVision}</div>
            <p>{text.aboutPara1}</p>
            <p>{text.aboutPara2}</p>

            <h3 className="skills-title">🛠 {text.skillsHeader}</h3>

            <div
              className="skills-pill-box"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "12px",
              }}
            >
              {[
                { name: "Java", color: "#fbbf24" },
                { name: "Python", color: "#fbbf24" },
                { name: "JavaScript", color: "#fbbf24" },
                { name: "React.js", color: "#38bdf8" },
                { name: "HTML5 / CSS3", color: "#38bdf8" },
                { name: "Node.js", color: "#34d399" },
                { name: "RESTful APIs", color: "#34d399" },
                { name: "MySQL", color: "#6366f1" },
                { name: "DBeaver", color: "#6366f1" },
                { name: "Tableau", color: "#c084fc" },
                { name: "Power BI", color: "#c084fc" },
                { name: "AWS Cloud", color: "#fb923c" },
                { name: "Microsoft Azure", color: "#fb923c" },
                { name: "Git / GitLab", color: "#a1a1aa" },
                { name: "Deutsch-Intermediate", color: "#a1a1aa" },
              ].map((skill, index) => (
                <div
                  key={index}
                  className="skill-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "6px 14px",
                    background: "#141416",
                    border: "1px solid #27272a",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    color: "#e4e4e7",
                    gap: "6px",
                  }}
                >
                  {/* Dynamic inline pure SVG indicator icon marker dots matching your theme styling */}
                  <svg
                    width="6"
                    height="6"
                    viewBox="0 0 6 6"
                    fill="none"
                    xmlns="http://w3.org"
                  >
                    <circle cx="3" cy="3" r="3" fill={skill.color} />
                  </svg>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
            {/* <div className="skills-pill-box">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-pill">
                  {skill}
                </div>
              ))}
            </div> */}
          </div>

          <div className="glowing-frame-wrapper">
            <div className="oval-glowing-hoop">
              <img src={kavitaAboutMeImage} alt="Showcase" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION IV: CONTINUOUS AUTOMATED INFINITE MARQUEE LOOP BADGE TAPE */}

      <div className="marquee-wrapper-row">
        <div className="marquee">
          <div className="marquee-content">
            {[...technicalSkills, ...technicalSkills, ...technicalSkills].map(
              (skill, i) => (
                <div key={i} className="skill-badge">
                  <FaCode className="skill-icon" />
                  <span>{skill}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      {/* 5. SELECTED PROJECTS HUB */}

      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-900/60"
      >
        <div className="text-left space-y-2 mb-10">
          <h2 className="section-main-heading-light">{text.projectsTitle}</h2>
        </div>

        <div
          className="projects-display-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {projectDataList.map((project, index) => (
            <div
              key={index}
              className="project-display-card"
              style={{
                padding: "24px",
                background: "#141416",
                border: "1px solid #27272a",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "border-color 0.2s ease",
              }}
            >
              <div className="card-top-content">
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: "bold",
                    color: "#ffffff",
                    letterSpacing: "-0.025em",
                  }}
                >
                  {project.title}
                </h3>
                <div
                  className="tag-row"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginTop: "8px",
                  }}
                >
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        padding: "3px 8px",
                        background: "#0a0a0c",
                        border: "1px solid #1f1f23",
                        borderRadius: "4px",
                        color: "#fbbf24",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#a1a1aa",
                    marginTop: "12px",
                    lineHeight: "1.6",
                    fontWeight: "300",
                  }}
                >
                  {project.desc}
                </p>
              </div>

              {/* <div className="card-bottom-link" style={{ marginTop: '20px', paddingTop: '12px', borderTop: '1px solid #1f1f23' }}>
                <a href="#" style={{ fontSize: '11px', fontFamily: 'monospace', color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
                  View Workspace ↗️
                </a>
              </div> */}
            </div>
          ))}
        </div>
      </section>

      {/* WORK EXPERIENCE TIMELINE MODULE */}

      <section
        id="experience"
        className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-900/60 experience-section"
      >
        <div className="text-left space-y-2 mb-10">
          <h2 className="section-main-heading-light">{text.expWatermark}</h2>
        </div>

        <div className="experience-timeline">
          <div className="timeline-track">
            <div className="timeline-node-item">
              <div className="node-marker-hub">
                <div className="node-icon-circle-empty"></div>
                <span className="node-date-indicator">October 2025</span>
              </div>

              <div className="timeline-card-wrapper">
                <h3>Technische Universität Dresden</h3>
                <h4 className="role-subtext">
                  Academic STIK-Tutor / CS Community Guide
                </h4>
                <p className="duration-stamp">Oct 2025 – Sept 2026</p>
              </div>
            </div>
          </div>
          <div className="timeline-track">
            <div className="timeline-node-item">
              <div className="node-marker-hub">
                <div className="node-icon-circle-empty"></div>
                <span className="node-date-indicator">April 2022</span>
              </div>

              <div className="timeline-card-wrapper">
                <h3>Catapharma Chemicals Pvt. Ltd.</h3>
                <h4 className="role-subtext">Full-Stack Software Developer</h4>
                <p className="duration-stamp">Apr 2022 - Apr 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}

      <section id="education" className="dark-theme watermark-container">
        <div className="watermark-text">{text.eduWatermark}</div>
        <div className="education-cards-grid">
          {educationEntries.map((item, index) => (
            <div key={index} className={`edu-card ${item.accentClass}`}>
              {item.isNew && (
                <span className="new-badge">
                  <span className="new-dot"></span>NEW
                </span>
              )}
              <div className="edu-logo-circle">
                <FaGraduationCap style={{ color: "#000" }} />
              </div>
              <h3>{item.degree}</h3>
              <h4>
                <a
                  href={item.universityUrl || "https://example-university.edu"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-blue-200 cursor-pointer"
                >
                  {item.institution}
                </a>
              </h4>

              {/* <h4>{item.institution}</h4> */}
              <p className="duration-stamp">{item.duration}</p>
              <p className="note-status-highlight">{item.status}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default App;
