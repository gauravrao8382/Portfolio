import React, { useState, useEffect } from 'react';

const portfolioData = {
  name: "Gaurav Rao",
  role: "Full Stack MERN Developer",
  location: "Kushinagar, Uttar Pradesh",
  phone: "+91 83820 88471",
  email: "gauravrao8382@gmail.com",
  about: "Full Stack MERN Developer experienced in building scalable web applications, REST APIs, and secure authentication systems. Focused on writing clean, efficient, and production-ready code. Quick learner with strong understanding of backend architecture and API design.",
  
  socials: {
    github: "https://github.com/gauravrao8382",
    linkedin: "https://www.linkedin.com/in/gaurav-rao-a121ba274/",
  },

  experience: [{
    title: "Full Stack Developer Trainee",
    company: "DevsLane",
    period: "June 2025 – Nov 2025",
    points: [
      "Completed hands-on MERN stack training with real-world project development",
      "Built applications covering authentication, APIs, and database design",
      "Followed clean code practices and Git workflows"
    ]
  }],

  skills: {
    languages: ["Java", "JavaScript (ES6+)"],
    frontend: ["React.js", "HTML5", "CSS3", "Responsive UI"],
    backend: ["Node.js", "Express.js", "REST API Development"],
    database: ["MongoDB", "Mongoose"],
    core: ["Data Structures & Algorithms", "OOP", "DBMS"],
    tools: ["Git", "GitHub", "VS Code", "Postman"],
    deployment: ["Vercel", "Render", "MongoDB Atlas"],
    ai: ["ChatGPT", "Gemini", "Claude", "Cursor"]
  },

  projects: [
    {
      title: "Collab Hub",
      desc: "A scalable collaboration platform enabling users to create and manage projects with team workflows.",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "JWT"],
      features: [
        "15+ RESTful APIs for workflows & team collaboration",
        "JWT-based authentication & role-based authorization",
        "Reusable React components for efficient development",
        "Real-time project management & task assignment"
      ],
      github: "https://github.com/gauravrao8382/CollabHub",
      live: "https://kolabhub.vercel.app"
    },
    {
      title: "Error Tracking & Alerting System",
      desc: "Centralized system to log, monitor and analyze application errors with real-time dashboard insights.",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Socket.io"],
      features: [
        "10+ APIs for tracking, filtering & categorizing errors",
        "Real-time dashboard with search & filter capabilities",
        "Automated alerting system for critical errors",
        "Improved debugging efficiency by 60%+"
      ],
      github: "https://github.com/gauravrao8382/Error-Traking-and-Alerting-System",
      live: "https://errortrackr.vercel.app"
    }
  ],

  education: [
    { degree: "B.Tech – CSE", institute: "GLA University, Mathura", year: "Exp. 2027", score: "CGPA: 7.5" },
    { degree: "Class 12th", institute: "Jubilee Inter College", year: "", score: "70.4%" },
    { degree: "Class 10th", institute: "Children Public Inter College", year: "", score: "84.1%" }
  ],

  achievements: [
    "Built and deployed 2+ full-stack applications independently",
    "Strong understanding of backend architecture and API design",
    "Quick learner with ability to adapt to new technologies",
    "Participated in College Fest and secured 32nd rank"
  ]
};

function App() {
  useEffect(() => {
    document.title = "Gaurav Portfolio | Full Stack MERN Developer";
  }, []);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 120;
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(sec);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navItems = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

  return (
    <div className="min-h-screen bg-bg text-text">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-bg/90 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => scrollTo('home')} className="text-xl font-bold text-primary-light hover:text-primary transition">
            &lt;GR /&gt;
          </button>
          
          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => scrollTo(item)}
                  className={`capitalize text-sm font-medium transition relative pb-1 ${
                    activeSection === item ? 'text-primary-light' : 'text-text-muted hover:text-primary-light'
                  }`}
                >
                  {item}
                  {activeSection === item && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />}
                </button>
              </li>
            ))}
          </ul>

          {/* Social + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex gap-3">
              <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light transition text-sm">GitHub</a>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light transition text-sm">LinkedIn</a>
            </div>
            <button className="md:hidden text-text-muted hover:text-primary-light" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>☰</button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md">
            <ul className="px-4 py-3 space-y-2">
              {navItems.map((item) => (
                <li key={item}>
                  <button onClick={() => scrollTo(item)} className={`block w-full text-left capitalize py-2 ${activeSection === item ? 'text-primary-light' : 'text-text-muted'}`}>{item}</button>
                </li>
              ))}
              <li className="pt-3 border-t border-border mt-3">
                <div className="flex gap-4">
                  <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light">GitHub</a>
                  <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light">LinkedIn</a>
                </div>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="max-w-4xl text-center">
          <span className="inline-block text-primary-light font-medium mb-4">👋 Hello, I'm</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
            {portfolioData.name}
          </h1>
          <h2 className="text-xl md:text-2xl text-text-muted mb-3">{portfolioData.role}</h2>
          <p className="text-text-muted mb-8 flex items-center justify-center gap-2">📍 {portfolioData.location}</p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button onClick={() => scrollTo('projects')} className="px-6 py-3 bg-gradient-to-r from-primary to-primary-light rounded-xl font-semibold hover:opacity-90 transition transform hover:-translate-y-0.5 shadow-lg shadow-primary/20">
              View Projects
            </button>
            <button onClick={() => scrollTo('contact')} className="px-6 py-3 border border-border rounded-xl font-semibold hover:border-primary-light hover:text-primary-light transition">
              Contact Me
            </button>
          </div>

          <div className="flex justify-center gap-6 text-sm">
            <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light transition">GitHub</a>
            <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary-light transition">LinkedIn</a>
            <a href={`mailto:${portfolioData.email}`} className="text-text-muted hover:text-primary-light transition">Email</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" /> About Me
          </h2>
          <p className="text-text-muted text-lg mb-8 leading-relaxed">{portfolioData.about}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {portfolioData.achievements.map((ach, i) => (
              <div key={i} className="flex gap-3 p-4 bg-bg-card rounded-xl border border-border hover:border-primary/50 transition">
                <span className="text-success font-bold shrink-0">✓</span>
                <p className="text-text-muted text-sm">{ach}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-bg/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" /> Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(portfolioData.skills).map(([category, items]) => (
              <div key={category} className="p-5 bg-bg-card rounded-xl border border-border hover:border-primary/50 transition">
                <h3 className="text-primary-light font-semibold mb-4 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-bg-hover rounded-lg text-sm border border-border hover:border-primary-light transition cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" /> Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {portfolioData.projects.map((proj, i) => (
              <div key={i} className="group p-6 bg-bg-card rounded-2xl border border-border hover:border-primary-light transition-all hover:-translate-y-1">
                <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
                  <h3 className="text-xl font-semibold">{proj.title}</h3>
                  <div className="flex gap-2">
                    <a href={proj.github} target="_blank" rel="noreferrer" className="px-3 py-1.5 text-sm bg-bg border border-border rounded-lg hover:border-primary-light transition">Code</a>
                    <a href={proj.live} target="_blank" rel="noreferrer" className="px-3 py-1.5 text-sm bg-primary rounded-lg hover:bg-primary-light transition">Live ↗</a>
                  </div>
                </div>
                <p className="text-text-muted mb-4">{proj.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-primary/15 text-primary-light text-xs rounded-md font-medium border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2">
                  {proj.features.map((feat, idx) => (
                    <li key={idx} className="text-text-muted text-sm flex gap-2">
                      <span className="text-primary-light">▹</span> {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-bg/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" /> Experience & Education
          </h2>
          
          {portfolioData.experience.map((exp, i) => (
            <div key={i} className="p-6 bg-bg-card rounded-xl border border-border mb-6 hover:border-primary/50 transition">
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h3 className="text-lg font-semibold">{exp.title}</h3>
                <span className="text-primary-light font-medium">{exp.company}</span>
              </div>
              <span className="text-text-muted text-sm block mb-4">{exp.period}</span>
              <ul className="space-y-2 mb-4">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="text-text-muted text-sm flex gap-2">
                    <span className="text-primary-light">→</span> {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <h3 className="text-xl font-semibold mb-4 mt-8">Education</h3>
          <div className="space-y-4">
            {portfolioData.education.map((edu, i) => (
              <div key={i} className="p-4 bg-bg-card rounded-xl border border-border hover:border-primary/50 transition">
                <h4 className="font-medium">{edu.degree}</h4>
                <p className="text-text-muted text-sm">{edu.institute}</p>
                <div className="flex gap-4 mt-2 text-sm">
                  {edu.year && <span className="text-primary-light">{edu.year}</span>}
                  {edu.score && <span className="text-text-muted">{edu.score}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section (Form Removed) */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center justify-center gap-3">
            <span className="w-1 h-6 bg-primary rounded-full" /> Get In Touch
          </h2>
          <p className="text-text-muted mb-8">Feel free to reach out for collaborations, job opportunities, or just a friendly chat.</p>
          
          <div className="space-y-6 bg-bg-card p-8 rounded-2xl border border-border">
            <div className="flex flex-wrap justify-center gap-6">
              <a href={`mailto:${portfolioData.email}`} className="flex items-center gap-2 text-text-muted hover:text-primary-light transition">
                📧 <span className="text-text">{portfolioData.email}</span>
              </a>
              <span className="flex items-center gap-2 text-text-muted">
                📱 {portfolioData.phone}
              </span>
              <span className="flex items-center gap-2 text-text-muted">
                📍 {portfolioData.location}
              </span>
            </div>
            
            <div className="flex justify-center gap-4 pt-4 border-t border-border">
              <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" 
                className="px-5 py-2.5 bg-bg border border-border rounded-lg hover:border-primary-light hover:text-primary-light transition font-medium">
                GitHub
              </a>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" 
                className="px-5 py-2.5 bg-bg border border-border rounded-lg hover:border-primary-light hover:text-primary-light transition font-medium">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border text-center text-text-muted text-sm">
        <p>© {new Date().getFullYear()} {portfolioData.name}. Built with React + Tailwind ❤️</p>
        <p className="mt-1 text-xs">Open for opportunities | Let's build something amazing together</p>
      </footer>
    </div>
  );
}

export default App;