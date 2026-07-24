import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Bot, BriefcaseBusiness, Code2, ExternalLink, Mail, MapPin, Phone, Rocket, Smartphone, Workflow } from 'lucide-react';
import './styles.css';

const skills = [
  'React',
  'JavaScript',
  'Website Development',
  'Web App Development',
  'Android Apps',
  'Chatbots',
  'Power Apps',
  'Power Automate',
  'SharePoint',
  'Dataverse',
  'Microsoft Services',
];

const services = [
  {
    icon: Code2,
    title: 'Websites & Web Apps',
    text: 'Responsive, fast, and polished web experiences built for real business needs.',
  },
  {
    icon: Smartphone,
    title: 'Android Applications',
    text: 'Mobile app solutions with clean flows, practical features, and scalable structure.',
  },
  {
    icon: Bot,
    title: 'Chatbots',
    text: 'Conversational automation for support, lead handling, and process guidance.',
  },
  {
    icon: Workflow,
    title: 'Power Platform',
    text: 'Power Apps, Power Automate, SharePoint, and Dataverse based automation systems.',
  },
];

const projects = [
  {
    title: 'Project details coming soon',
    text: 'A highlighted project will be added here with stack, GitHub link, and live demo.',
    tags: ['React', 'Web App'],
  },
  {
    title: 'Power Platform Solution',
    text: 'Business automation work using Microsoft services will be showcased here.',
    tags: ['Power Apps', 'SharePoint', 'Dataverse'],
  },
  {
    title: 'Chatbot / Mobile App',
    text: 'Android app or chatbot project details can be added once final project info is shared.',
    tags: ['Android', 'Chatbot'],
  },
];

const certificates = [
  {
    title: 'Advanced Diploma of Engineering',
    issuer: 'Aptech',
    detail: '3-year diploma focused on software development and engineering fundamentals.',
  },
  {
    title: 'Web Application Short Course',
    issuer: 'NAVTTC',
    detail: 'Short course focused on web application development skills.',
  },
];

function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">TR</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#certificates">Certificates</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero section-grid">
        <div className="hero-copy">
          <span className="eyebrow"><Rocket size={16} /> Available for modern digital solutions</span>
          <h1>Tahseen Raza</h1>
          <p className="headline">Software Developer building websites, web apps, Android apps, chatbots, and Microsoft Power Platform solutions.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects <ArrowUpRight size={18} /></a>
            <a className="button ghost" href="#contact">Contact Me</a>
          </div>
          <div className="socials">
            <a href="https://github.com/Tahseen-Raza" target="_blank" rel="noreferrer"><Code2 size={19} /> GitHub</a>
            <a href="https://www.linkedin.com/in/tahseen-raza-a69724195/" target="_blank" rel="noreferrer"><BriefcaseBusiness size={19} /> LinkedIn</a>
          </div>
        </div>
        <div className="portrait-card">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <img src="/profile.jpeg" alt="Tahseen Raza" />
          <div className="status-card">
            <span>Currently</span>
            <strong>Software Developer at Codescale</strong>
          </div>
        </div>
      </section>

      <section id="about" className="section section-grid about-grid">
        <div>
          <span className="section-label">About</span>
          <h2>Practical developer focused on useful business software.</h2>
        </div>
        <div className="panel">
          <p>
            I am Tahseen Raza, a Software Developer currently working at Codescale. I create websites, web apps, Android apps, chatbots, and Microsoft business automation solutions.
          </p>
          <p>
            I completed a 3-year Advanced Diploma of Engineering from Aptech and work with Microsoft services including Power Apps, Power Automate, SharePoint, and Dataverse.
          </p>
        </div>
      </section>

      <section id="skills" className="section">
        <span className="section-label">Skills</span>
        <h2>Tools and platforms I work with.</h2>
        <div className="skill-cloud">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="section">
        <span className="section-label">Services</span>
        <h2>What I can build.</h2>
        <div className="cards four">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="card" key={title}>
              <Icon className="card-icon" size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="certificates" className="section">
        <span className="section-label">Certificates</span>
        <h2>Learning backed by professional training.</h2>
        <div className="cards two">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.title}>
              <span>{certificate.issuer}</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <span className="section-label">Projects</span>
        <h2>Selected work.</h2>
        <div className="cards three">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-grid">
        <div>
          <span className="section-label">Experience</span>
          <h2>Current role and education.</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <BriefcaseBusiness size={22} />
            <div>
              <h3>Software Developer - Codescale</h3>
              <p>Working on software solutions and Microsoft Power Platform services.</p>
            </div>
          </div>
          <div className="timeline-item">
            <MapPin size={22} />
            <div>
              <h3>Advanced Diploma of Engineering - Aptech</h3>
              <p>Completed a 3-year diploma focused on software and engineering fundamentals.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-panel">
        <span className="section-label">Contact</span>
        <h2>Let's build something useful.</h2>
        <p>Reach out for websites, web apps, Android apps, chatbots, or Microsoft Power Platform solutions.</p>
        <div className="contact-links">
          <a href="mailto:tahseenraza812@gmail.com"><Mail size={19} /> tahseenraza812@gmail.com</a>
          <a href="tel:+923142780007"><Phone size={19} /> 03142780007</a>
          <a href="https://github.com/Tahseen-Raza" target="_blank" rel="noreferrer"><Code2 size={19} /> github.com/Tahseen-Raza</a>
          <a href="https://www.linkedin.com/in/tahseen-raza-a69724195/" target="_blank" rel="noreferrer"><ExternalLink size={19} /> LinkedIn Profile</a>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
