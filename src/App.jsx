import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, Download, ExternalLink, Code2, BrainCircuit, Database, BarChart3, Globe, BriefcaseBusiness, GraduationCap, Award, Menu, X, ChevronDown, Sparkles, Terminal, Layers3, Send } from "lucide-react"; 
import "./App.css";

const projects = [
  {
    title: "InsightAI",
    category: "AI / Data",
    description:
      "An AI-powered business intelligence assistant that converts natural-language business questions into analytical insights using structured data.",
    tech: ["Python", "FastAPI", "Streamlit", "SQLite", "Groq API"],
    github: "https://github.com/TejaswiniChelluri/InsightAI",
    demo: "",
    number: "01",
  },
  {
    title: "Resource-Efficient Social Bot Detection",
    category: "AI / ML",
    description:
      "A machine learning system that identifies social media bots using profile, semantic, temporal and community-based features. Evaluated on 5,301 accounts.",
    tech: ["Python", "XGBoost", "NLP", "Scikit-learn", "Streamlit"],
    github: "https://github.com/TejaswiniChelluri/social-bot-detection",
    demo: "https://social-bot-detection-teju.streamlit.app/",
    number: "02",
  },
  {
    title: "SupportAI – AI Helpdesk Agent",
    category: "AI / Web",
    description:
      "A hybrid AI support agent combining FAQ retrieval and LLM-generated responses, with conversation history, confidence scoring and ticket escalation.",
    tech: ["Python", "Flask", "NLP", "TF-IDF", "OpenRouter"],
    github: "https://github.com/TejaswiniChelluri/support-ai-helpdesk-agent",
    demo: "https://support-ai-helpdesk-agent.onrender.com",
    number: "03",
  },
  {
    title: "Project Management Tool",
    category: "Full Stack",
    description:
      "A collaborative project management platform with role-based access, Kanban boards, real-time notifications, dashboards and task tracking.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/TejaswiniChelluri/project-management-tool",
    demo: "https://project-management-tool-iu3eh9vb0-teju.vercel.app/",
    number: "04",
  },
  {
    title: "Credit Card Fraud Detection",
    category: "AI / ML",
    description:
      "A fraud detection application trained on an imbalanced transaction dataset, with model comparison, SMOTE-based training and batch prediction.",
    tech: ["Python", "XGBoost", "Scikit-learn", "SMOTE", "Flask"],
    github: "https://github.com/TejaswiniChelluri/credit-card-fraud-detection",
    demo: "",
    number: "05",
  },
  {
    title: "DSA Virtual Illustrator",
    category: "Web",
    description:
      "An interactive learning platform for visualizing sorting, searching, linked lists, stacks, trees and graph traversal algorithms.",
    tech: ["JavaScript", "HTML", "CSS", "D3.js", "p5.js", "PHP"],
    github: "https://github.com/TejaswiniChelluri/dsa-virtual-illustrator",
    demo: "https://dsavirtualillustrator.netlify.app/",
    number: "06",
  },
  {
    title: "Netflix Data Science Project",
    category: "Data",
    description:
      "An exploratory data analysis and machine learning project investigating Netflix content, release patterns and movie-versus-TV trends.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    github: "https://github.com/TejaswiniChelluri/Netflix-Data-Science-Project",
    demo: "",
    number: "07",
  },
  {
    title: "Harry Potter Explorer",
    category: "Web",
    description:
      "An interactive Harry Potter-themed website featuring Hogwarts houses, spells, locations, story highlights and personalized student IDs.",
    tech: ["React", "Vite", "JavaScript", "GSAP", "CSS"],
    github: "https://github.com/TejaswiniChelluri/HarrypotterExplorer",
    demo: "https://harrypotterexplorer.netlify.app/",
    number: "08",
  },
  {
    title: "PawCare Connect",
    category: "Full Stack",
    description:
      "A pet-care platform in development, designed to connect users with veterinary services, boarding, grooming and adoption workflows.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Google Maps API"],
    github: "",
    demo: "",
    number: "09",
    status: "In Development",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "C", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      "Machine Learning",
      "NLP",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
      "LLM APIs",
      "RAG",
      "Prompt Engineering",
    ],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Node.js",
      "Express.js",
      "Flask",
      "FastAPI",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    skills: [
      "Data Cleaning",
      "EDA",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Excel",
      "Tableau",
    ],
  },
  {
    title: "Tools & Core CS",
    icon: Terminal,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Jupyter",
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const certifications = [
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "December 2025",
  },
  {
    name: "Machine Learning for Business Analytics",
    issuer: "Wharton School, University of Pennsylvania",
    date: "July 2025",
  },
  {
    name: "AI Tools and ChatGPT Workshop",
    issuer: "be10x",
    date: "June 2025",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Blend Vidya EdTech",
    date: "January – February 2024",
  },
];

const simulations = [
  "Deloitte Australia – Data Analytics",
  "Deloitte Australia – Technology",
  "Tata Group – Data Visualisation",
  "Walmart Global Tech – Advanced Software Engineering",
];

const achievements = [
  "Student of the Year Award",
  "First Prize – Drawing Competition, Swachh Bharat Abhiyan",
  "First Prize – Essay Writing on Energy Conservation and Solar Usage",
  "Certificate of Achievement – Dance Competition",
  "Perfect 10.0 CGPA in SSC",
];

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filters = ["All", "AI / ML", "AI / Data", "Full Stack", "Web", "Data"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark">T</span>
          <span>TEJASWINI<span className="logo-dot">.</span></span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/Tejaswini_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span className="availability-dot" />
              COMPUTER SCIENCE & ENGINEERING
            </div>

            <p className="hero-intro">Hello, I'm</p>
            <h1>
              Chelluri
              <br />
              <span>Tejaswini.</span>
            </h1>

            <h2 className="hero-role">
              Building intelligent solutions
              <br />
              through <span>code & creativity.</span>
            </h2>

            <p className="hero-description">
              A Computer Science and Engineering student passionate about
              software development, AI/ML and data-driven applications.
              I enjoy turning ideas into practical digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a
                href="/Tejaswini_Resume.pdf"
                className="button button-outline"
                target="_blank"
                rel="noreferrer"
              >
                Download Resume <Download size={17} />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/TejaswiniChelluri"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>
              <a
                href="https://www.linkedin.com/in/chelluri-tejaswini-91b3b52b8/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Globe />
              </a>
              <a href="mailto:chteju4488@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="photo-frame">
              <img
                src="/images/profile.jpeg"
                alt="Tejaswini"
                className="profile-photo"
              />
            </div>
            <div className="floating-card floating-card-top">
              <Sparkles size={17} />
              <span>AI & Innovation</span>
            </div>
            <div className="floating-card floating-card-bottom">
              <Code2 size={18} />
              <span>Developer</span>
            </div>
            <div className="hero-visual-caption">
              <span>01 / 09</span>
              <span>PORTFOLIO 2026</span>
            </div>
          </motion.div>

          <a href="#about" className="scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown size={17} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="section-container section-block" id="about">
          <SectionHeading
            eyebrow="01 — ABOUT ME"
            title="A little about me."
            description="Curious mind. Analytical thinker. Passionate builder."
          />

          <div className="about-grid">
            <div className="about-main glass-card">
              <span className="card-symbol"><Sparkles size={22} /></span>
              <h3>Turning ideas into meaningful technology.</h3>
              <p>
                I'm a Computer Science and Engineering student at Rajiv Gandhi
                University of Knowledge Technologies, Basar, graduating in
                2027. My interests span software engineering, artificial
                intelligence, machine learning and data analytics.
              </p>
              <p>
                Through academic work, internships and independent projects,
                I've explored building full-stack applications, intelligent
                assistants and machine learning solutions. I enjoy learning
                new technologies and solving problems through thoughtful
                engineering.
              </p>
              <div className="about-location">
                <MapPin size={17} />
                Bhadrachalam, Telangana, India
              </div>
            </div>

            <div className="about-side">
              <div className="stat-card glass-card">
                <span className="stat-number">09</span>
                <span className="stat-label">Projects built</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-number">8.84</span>
                <span className="stat-label">B.Tech CGPA</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-number">2027</span>
                <span className="stat-label">Graduating year</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-container section-block" id="skills">
          <SectionHeading
            eyebrow="02 — WHAT I WORK WITH"
            title="Technical skills."
            description="Technologies and tools I use to design, develop and analyze."
          />

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  className="skill-card glass-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="skill-card-heading">
                    <span className="skill-icon"><Icon size={21} /></span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section-container section-block" id="experience">
          <SectionHeading
            eyebrow="03 — EXPERIENCE & TRAINING"
            title="Where I've learned."
            description="Practical experience, structured learning and continuous growth."
          />

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
              <div className="timeline-content glass-card">
                <div className="timeline-top">
                  <span className="timeline-date">JUNE 2026 — JULY 2026</span>
                  <span className="timeline-type">INTERNSHIP</span>
                </div>
                <h3>MERN Stack Developer Intern</h3>
                <h4>Codec Technologies Pvt. Ltd. <span>· Remote</span></h4>
                <ul>
                  <li>
                    Developed features for a MERN-based project management
                    application with Admin, Manager and Member roles.
                  </li>
                  <li>
                    Implemented and integrated REST APIs for task management,
                    dashboards, notifications and activity tracking.
                  </li>
                  <li>
                    Worked with MongoDB, Express.js, React.js and Node.js.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"><BrainCircuit size={18} /></div>
              <div className="timeline-content glass-card">
                <div className="timeline-top">
                  <span className="timeline-date">MARCH 2026 — SEPTEMBER 2026</span>
                  <span className="timeline-type">AI / ML PROGRAM</span>
                </div>
                <h3>AI and Machine Learning Program</h3>
                <h4>Vishlesan i-Hub, IIT Patna</h4>
                <p>
                  Participated in structured learning and practical activities
                  focused on artificial intelligence and machine learning.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"><BarChart3 size={18} /></div>
              <div className="timeline-content glass-card">
                <div className="timeline-top">
                  <span className="timeline-date">DATA SCIENCE</span>
                  <span className="timeline-type">APPRENTICESHIP</span>
                </div>
                <h3>Data Science with Python</h3>
                <h4>YuvaIntern</h4>
                <p>
                  Worked on Python-based data science learning activities and
                  practical exercises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-container section-block" id="projects">
          <SectionHeading
            eyebrow="04 — SELECTED WORK"
            title="Projects that matter."
            description="A collection of applications, experiments and solutions I've built."
          />

          <div className="project-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter active" : "filter"}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.article
                className="project-card glass-card"
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                {project.status && (
                  <span className="project-status">{project.status}</span>
                )}

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={17} /> Source Code
                    </a>
                  ) : (
                    <span className="private-label">In progress</span>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="demo-link"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section-container section-block" id="education">
          <SectionHeading
            eyebrow="05 — EDUCATION"
            title="Academic journey."
            description="The foundation behind my technical journey."
          />

          <div className="education-grid">
            <div className="education-card glass-card featured-education">
              <div className="education-icon"><GraduationCap size={24} /></div>
              <span className="education-date">2023 — 2027</span>
              <h3>B.Tech – Computer Science and Engineering</h3>
              <h4>Rajiv Gandhi University of Knowledge Technologies, Basar</h4>
              <div className="education-score">8.84 <span>/ 10 CGPA</span></div>
            </div>

            <div className="education-card glass-card">
              <div className="education-icon"><GraduationCap size={24} /></div>
              <span className="education-date">2021 — 2023</span>
              <h3>Pre-University Course</h3>
              <h4>Rajiv Gandhi University of Knowledge Technologies, Basar</h4>
              <div className="education-score">9.44 <span>/ 10 CGPA</span></div>
            </div>

            <div className="education-card glass-card">
              <div className="education-icon"><Award size={24} /></div>
              <span className="education-date">2021</span>
              <h3>Secondary School Certificate</h3>
              <h4>Zilla Parishad Girls High School, Bhadrachalam</h4>
              <div className="education-score">10.0 <span>/ 10 CGPA</span></div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="section-container section-block" id="certifications">
          <SectionHeading
            eyebrow="06 — LEARNING & RECOGNITION"
            title="Certifications & achievements."
            description="Learning milestones and accomplishments beyond the classroom."
          />

          <div className="recognition-grid">
            <div className="recognition-panel glass-card">
              <h3><Award size={20} /> Certifications</h3>
              {certifications.map((item) => (
                <div className="recognition-item" key={item.name}>
                  <span className="recognition-bullet" />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.issuer}</p>
                    <span>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="recognition-panel glass-card">
              <h3><Sparkles size={20} /> Achievements</h3>
              {achievements.map((item) => (
                <div className="achievement-item" key={item}>
                  <span className="achievement-check">✦</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="simulations-panel glass-card">
            <h3><Layers3 size={20} /> Job Simulations</h3>
            <div className="simulation-tags">
              {simulations.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-container section-block contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-decoration decoration-one" />
            <div className="contact-decoration decoration-two" />
            <span className="eyebrow">07 — GET IN TOUCH</span>
            <h2>Have an idea?<br /><span>Let's build something.</span></h2>
            <p>
              I'm always interested in connecting with people, exploring
              opportunities and discussing technology. Feel free to reach out.
            </p>
            <a href="mailto:chteju4488@gmail.com" className="button button-primary contact-button">
              Say Hello <Send size={17} />
            </a>

            <div className="contact-details">
              <a href="mailto:chteju4488@gmail.com">
                <Mail size={17} /> chteju4488@gmail.com
              </a>
              <a href="tel:+919032717977">
                <Phone size={17} /> +91 90327 17977
              </a>
              <span><MapPin size={17} /> Bhadrachalam,Telangana, India</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a href="#home" className="logo">
          <span className="logo-mark">T</span>
          <span>TEJASWINI<span className="logo-dot">.</span></span>
        </a>
        <p>Designed & built with passion by Tejaswini.</p>
        <div className="footer-socials">
          <a href="https://github.com/TejaswiniChelluri" target="_blank" rel="noreferrer">
            <Code2 size={18} />
          </a>
          <a href="https://www.linkedin.com/in/chelluri-tejaswini-91b3b52b8/" target="_blank" rel="noreferrer">
            <Globe size={18} />
          </a>
          <a href="mailto:chteju4488@gmail.com">
            <Mail size={18} />
          </a>
        </div>
        <span className="copyright">© 2026 Tejaswini. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
