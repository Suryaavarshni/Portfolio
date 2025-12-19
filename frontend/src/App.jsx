import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <div className="App">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero />
      <main>
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <ContactForm />
        <CareerObjective />
      </main>
      <Footer />
    </div>
  );
}

function Navigation({ activeSection, setActiveSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact-form', label: 'Contact' },
  ];

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false); // Close menu on link click
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#about" className="logo" onClick={() => handleLinkClick('about')}>
          <span className="logo-highlight">S</span>uryaa Varshni
        </a>

        <button className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle navigation">
          <span className="hamburger"></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'show' : ''}`}>
          {navItems.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="about" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <div className="tag">💻 Computer Science & Design</div>
          <h1 className="hero-title">
            Hi, I'm <span>Suryaa Varshni</span>
          </h1>
          <p className="hero-description">
            Passionate developer and designer creating innovative solutions through code. 
            Currently pursuing BE in Computer Science and Design at Kongu Engineering College.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">8.28</div>
              <div className="stat-label">Current CGPA</div>
            </div>
            <div className="stat">
              <div className="stat-number">4+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat">
              <div className="stat-number">3+</div>
              <div className="stat-label">Certifications</div>
            </div>
          </div>
        </div>
        <div className="hero-contact">
          <div className="contact-card">
            <h3>📱 Contact Information</h3>
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <a href="mailto:suryaavarshniag.23csd@kongu.edu">suryaavarshniag.23csd@kongu.edu</a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+91 6381465959</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">💻</span>
              <a href="https://github.com/Suryaavarshni" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">💼</span>
              <a href="https://linkedin.com/in/suryaavarshni-a-g" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="section-header">
        <span className="section-icon">🎓</span>
        <h2>Education</h2>
      </div>
      <div className="education-timeline">
        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-year">2023 - 2027</div>
            <h3>Bachelor of Engineering in Computer Science and Design</h3>
            <p className="institution">Kongu Engineering College</p>
            <div className="cgpa-badge">CGPA: 8.28 (4th Semester)</div>
            <p className="timeline-desc">Currently pursuing degree in CSE</p>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-year">2022 - 2023</div>
            <h3>Higher Secondary Certificate (HSC)</h3>
            <p className="institution">Kamaraj Higher Secondary School</p>
            <div className="percentage-badge">Percentage: 87.5%</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "C", level: 85 },
        { name: "Python", level: 80 },
        { name: "Java", level: 75 },
      ]
    },
    {
      title: "Frontend & Design",
      icon: "🎨",
      skills: [
        { name: "UI/UX Design", level: 85 },
        { name: "Figma", level: 90 },
        { name: "Adobe Illustrator", level: 70 },
        { name: "Wireframing", level: 80 },
        { name: "Prototyping", level: 75 },
      ]
    },
    {
      title: "Backend & Database",
      icon: "🗄️",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 70 },
        { name: "MySQL", level: 80 },
        { name: "Firebase", level: 75 },
        { name: "PHP", level: 70 },
      ]
    },
    {
      title: "Tools & Frameworks",
      icon: "🛠️",
      skills: [
        { name: "Flutter", level: 80 },
        { name: "Unity", level: 65 },
        { name: "Bootstrap", level: 85 },
        { name: "Google Maps API", level: 70 },
        { name: "Framer", level: 60 },
      ]
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: [
        { name: "Teamwork", level: 90 },
        { name: "Adaptability", level: 85 },
        { name: "Creativity", level: 95 },
        { name: "Problem Solving", level: 88 },
        { name: "Communication", level: 85 },
      ]
    },
    {
      title: "Languages",
      icon: "🌐",
      skills: [
        { name: "Tamil", level: 100 },
        { name: "English", level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="section-header">
        <span className="section-icon">⚡</span>
        <h2>Technical Skills</h2>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div className="skill-category" key={index}>
            <div className="category-header">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
            </div>
            <div className="skill-list">
              {category.skills.map((skill, skillIndex) => (
                <div className="skill-item" key={skillIndex}>
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Help Hive",
      subtitle: "Beekeeper Service & Honey Store App",
      description: "Online platform to book professional honeycomb extractors for safe hive removal.",
      technologies: ["Flutter", "Dart", "Node.js", "Firebase", "Google Maps API"],
      features: [
        "Cross-platform mobile app",
        "Backend with Express.js",
        "Firebase Authentication & Storage",
        "Location-based services"
      ]
    },
    {
      title: "Blood Donation Management",
      subtitle: "Web-based Management System",
      description: "Comprehensive system for managing donor, hospital, and recipient records.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
      features: [
        "Secure record management",
        "Responsive design",
        "Database integration",
        "User-friendly interface"
      ]
    },
    {
      title: "Self of Tales",
      subtitle: "Online Book Store",
      description: "Modern online bookstore with intuitive UI/UX design.",
      technologies: ["Figma", "UI/UX Design", "Prototyping"],
      features: [
        "Modern interface design",
        "User-centered approach",
        "Wireframing & Prototyping",
        "Interactive design"
      ]
    },
    {
      title: "Railway Track Detection",
      subtitle: "Autonomous Crack Detection Bot",
      description: "AI-powered robot for detecting and reporting railway track cracks.",
      technologies: ["Sensors", "GPS Module", "GSM Module", "IoT"],
      features: [
        "Autonomous operation",
        "Real-time GPS tracking",
        "Instant alert system",
        "Remote monitoring"
      ]
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="section-header">
        <span className="section-icon">🚀</span>
        <h2>Projects</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-header">
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.technologies.map((tech, i) => (
                <span className="tech-tag" key={i}>
                  {tech}
                </span>
              ))}
            </div>
            <ul className="project-features">
              {project.features.map((feature, i) => (
                <li key={i}>
                  <span className="feature-bullet">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  const certifications = [
    {
      title: "Design & Implementation of Human Computer Interfaces",
      issuer: "NPTEL",
      status: "Completed",
    },
    {
      title: "Demystifying Networking",
      issuer: "NPTEL",
      status: "In Progress",
    },
    {
      title: "Privacy and Security in Online Social Media",
      issuer: "NPTEL",
      status: "In Progress",
    },
    {
      title: "Advanced Cybersecurity with Quantum Computing",
      issuer: "Professional Certification",
      status: "Completed (1 Credit)",
    }
  ];

  return (
    <section id="certifications" className="section certifications-section">
      <div className="section-header">
        <span className="section-icon">🏆</span>
        <h2>Certifications</h2>
      </div>
      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div className="certification-card" key={index}>
            <div className="cert-icon">📜</div>
            <div className="cert-content">
              <h3>{cert.title}</h3>
              <div className="cert-details">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className={`cert-status ${cert.status.toLowerCase().includes('progress') ? 'in-progress' : 'completed'}`}>
                  {cert.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section achievements-section">
      <div className="section-header">
        <span className="section-icon">⭐</span>
        <h2>Achievements & Activities</h2>
      </div>
      <div className="achievements-container">
        <div className="achievement">
          <div className="achievement-badge">🥈</div>
          <div className="achievement-content">
            <h3>2nd Place - Design it Right 2023</h3>
            <p>National level design competition</p>
          </div>
        </div>
        <div className="achievement">
          <div className="achievement-badge">🥇</div>
          <div className="achievement-content">
            <h3>1st Place - Department POC 2025</h3>
            <p>Proof of Concept competition</p>
          </div>
        </div>
        <div className="achievement">
          <div className="achievement-badge">👥</div>
          <div className="achievement-content">
            <h3>CSI Club Member</h3>
            <p>Active member of Computer Society of India</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post('http://localhost:5000/api/contact', formData);
      console.log('Form submitted:', res.data);
      setSubmitted(true);
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.response.data.error || 'Something went wrong');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section id="contact-form" className="section contact-section">
      <div className="section-header">
        <span className="section-icon">📧</span>
        <h2>Contact Me</h2>
      </div>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p className="contact-description">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
          <div className="contact-methods">
            <div className="contact-method">
              <div className="method-icon">📧</div>
              <div className="method-content">
                <h4>Email</h4>
                <a href="mailto:suryaavarshniag.23csd@kongu.edu">
                  suryaavarshniag.23csd@kongu.edu
                </a>
              </div>
            </div>
            <div className="contact-method">
              <div className="method-icon">📱</div>
              <div className="method-content">
                <h4>Phone</h4>
                <p>+91 6381465959</p>
              </div>
            </div>
            <div className="contact-method">
              <div className="method-icon">💻</div>
              <div className="method-content">
                <h4>GitHub</h4>
                <a href="https://github.com/Suryaavarshni" target="_blank" rel="noopener noreferrer">
                  github.com/Suryaavarshni
                </a>
              </div>
            </div>
            <div className="contact-method">
              <div className="method-icon">💼</div>
              <div className="method-content">
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com/in/suryaavarshni-a-g" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/suryaavarshni-a-g
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="contact-form-container">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✅</div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. I'll get back to you soon.</p>
              <button 
                className="submit-button"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h3>Send a Message</h3>
              {error && <p className="error-message">{error}</p>}
              <div className="form-group">
                <div className="input-group">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <div className="input-group">
                  <span className="input-icon">📧</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <div className="input-group">
                  <span className="input-icon textarea-icon">💬</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows="5"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              
              <button type="submit" className="submit-button">
                <span className="button-icon">🚀</span>
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function CareerObjective() {
  return (
    <section id="career" className="section career-section">
      <div className="section-header">
        <span className="section-icon">🎯</span>
        <h2>Career Objective</h2>
      </div>
      <div className="career-container">
        <div className="career-card">
          <p className="career-text">
            As a Computer Science and Design Engineering graduate, I am eager to begin my professional journey 
            where I can apply my technical knowledge, problem-solving skills, and creativity. I am looking for 
            an opportunity to learn from experienced professionals, contribute to meaningful projects, and grow 
            into a well-rounded software engineer.
          </p>
          <div className="cta-buttons">
            <a href="mailto:suryaavarshniag.23csd@kongu.edu" className="cta-button primary">
              📧 Hire Me
            </a>
            <a href="#projects" className="cta-button secondary">
              💼 View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <span className="logo-highlight">S</span>uryaa Varshni
        </div>
        <p className="footer-tagline">Building the future, one line of code at a time</p>
        <div className="footer-social">
          <a href="mailto:suryaavarshniag.23csd@kongu.edu" className="social-link">
            📧
          </a>
          <a href="https://github.com/Suryaavarshni" target="_blank" rel="noopener noreferrer" className="social-link">
            💻
          </a>
          <a href="https://linkedin.com/in/suryaavarshni-a-g" target="_blank" rel="noopener noreferrer" className="social-link">
            💼
          </a>
        </div>
        <div className="footer-copyright">
          © {new Date().getFullYear()} Suryaa Varshni A G. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default App;
