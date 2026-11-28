import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import './SkillsComponent.css';
import { FaCode, FaTools, FaRocket, FaBrain, FaHeart } from 'react-icons/fa';
import { SiAngular, SiPhp, SiJavascript, SiHtml5, SiCss3, SiReact, SiMongodb, SiGit, SiPostman } from 'react-icons/si';
import { AiFillGithub } from 'react-icons/ai';
import { BsLightning, BsServer, BsDatabase, BsFileEarmarkCode } from 'react-icons/bs';
import { BiCodeAlt } from 'react-icons/bi';
import Resume from '../Resume/Resume';

const SkillsComponent = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showResume, setShowResume] = useState(false);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );
    sectionRefs.current.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: <FaCode />, title: 'Full-Stack Development', description: 'End-to-end web apps with scalable architecture and modern tech stacks.', tech: ['React', 'Node.js', 'MongoDB', 'Express'], color: '#6366f1' },
    { icon: <FaRocket />, title: 'Performance Optimization', description: 'Lightning-fast apps optimized for speed and seamless user experience.', tech: ['Architecture', 'Code Review', 'Best Practices'], color: '#a78bfa' },
    { icon: <FaBrain />, title: 'Data & Reporting', description: 'Database-driven features with report generation and data management.', tech: ['Database Design', 'Frontend', 'SQL'], color: '#f472b6' },
  ];

  const skillCategories = [
    { title: 'Frontend', icon: <BiCodeAlt />, color: '#6366f1', skills: [
      { name: 'Angular', icon: <SiAngular color="#DD0031" />, level: 90 },
      { name: 'React', icon: <SiReact color="#61DAFB" />, level: 50 },
      { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" />, level: 92 },
      { name: 'HTML5', icon: <SiHtml5 color="#E34F26" />, level: 98 },
      { name: 'CSS3', icon: <SiCss3 color="#1572B6" />, level: 90 },
    ]},
    { title: 'Backend', icon: <BsServer />, color: '#a78bfa', skills: [
      { name: 'PHP', icon: <SiPhp color="#777BB4" />, level: 80 },
      { name: 'MongoDB', icon: <SiMongodb color="#47A248" />, level: 30 },
      { name: 'SQL', icon: <BsDatabase />, level: 85 },
    ]},
    { title: 'Tools', icon: <FaTools />, color: '#f472b6', skills: [
      { name: 'Git', icon: <SiGit color="#F05032" />, level: 90 },
      { name: 'GitHub', icon: <AiFillGithub color="#FFFFFF" />, level: 88 },
      { name: 'Postman', icon: <SiPostman color="#FF6C37" />, level: 85 },
      { name: 'DevTools', icon: <BsLightning />, level: 92 },
    ]},
  ];

  /* const timeline = [
    // { year: '2014-2015', title: 'Secondary Education', detail: '95.20% - Academic Distinction', icon: <FaGraduationCap />, type: 'education' },
    // { year: '2016-2017', title: 'Higher Secondary', detail: '94.08% - Top Performance', icon: <FaGraduationCap />, type: 'education' },
    // { year: '2017-2021', title: 'B.E. Biomedical Engineering', detail: 'PSG College of Technology — CGPA 7.11', icon: <FaGraduationCap />, type: 'education' },
    // { year: 'Jan-Mar 2022', title: 'Calibration Engineer Intern', detail: 'PSG Centre for Industrial R&D', icon: <FaBriefcase />, type: 'work' },
    { year: 'Dec 2022 - 2024', title: 'Associate Trainee - Frontend Developer (Angular)', detail: 'Jaruss Software Solutions, Chennai (acquired by PowerSchool in 2024)', icon: <FaBriefcase />, type: 'work' },
    { year: '2024 - Present', title: 'Software Engineer - Frontend (Angular)', detail: 'PowerSchool India, Chennai — Fee Portal and Admission Management systems, Webpack Module Federation', icon: <FaBriefcase />, type: 'work' },
    // { year: '2022-Present', title: 'Application & Service Engineer', detail: 'Golechha Healthcare, Chennai', icon: <FaBriefcase />, type: 'work' },
  ]; */

  const values = [
    { icon: <FaHeart />, title: 'Passionate Problem Solver', desc: 'Every challenge is an opportunity to innovate.' },
    { icon: <FaBrain />, title: 'Continuous Learner', desc: 'Committed to staying ahead of the curve.' },
    { icon: <FaRocket />, title: 'Quality Focused', desc: 'Excellence is a standard in every project.' },
  ];

  return (
    <div className="skills-v2">
      {/* About Header */}
      <div className="sk-about-header" id="about-header" ref={(el) => (sectionRefs.current[0] = el)}>
        <div className={`sk-container ${isVisible['about-header'] ? 'visible' : ''}`}>
          <span className="sk-badge"><FaCode /> About Me</span>
          <h2 className="sk-section-title visible">Know Me Better</h2>
          <p className="sk-section-sub visible">
            Transforming complex challenges into elegant solutions through innovative
            technology and user-centered design.
          </p>
          <div className="sk-cta-row" style={{ justifyContent: 'center' }}>
            <a href="#project" className="btn-v2 btn-gradient"><span>View My Work</span><FaRocket /></a>
            <button className="btn-v2 btn-outline" onClick={() => setShowResume(true)}>
              <BsFileEarmarkCode /><span>View CV</span>
            </button>
          </div>
        </div>
        {showResume && ReactDOM.createPortal(
          <div className="resume-overlay" onClick={() => setShowResume(false)}>
            <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
              <button className="resume-close" onClick={() => setShowResume(false)}>&times;</button>
              <Resume />
            </div>
          </div>,
          document.body
        )}
      </div>

      {/* Services */}
      <section className="sk-section" id="services" ref={(el) => (sectionRefs.current[1] = el)}>
        <div className="sk-container">
          <h2 className={`sk-section-title ${isVisible.services ? 'visible' : ''}`}>What I Deliver</h2>
          <div className="sk-services-grid">
            {services.map((s, i) => (
              <div className={`sk-service-card ${isVisible.services ? 'visible' : ''}`} key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="sk-service-icon" style={{ background: s.color }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="sk-tech-pills">{s.tech.map((t, j) => <span key={j}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="sk-section" id="skills" ref={(el) => (sectionRefs.current[2] = el)}>
        <div className="sk-container">
          <h2 className={`sk-section-title ${isVisible.skills ? 'visible' : ''}`}>Skill Arsenal</h2>
          <div className="sk-skills-grid">
            {skillCategories.map((cat, i) => (
              <div className={`sk-skill-category ${isVisible.skills ? 'visible' : ''}`} key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
                <div className="sk-cat-header">
                  <span className="sk-cat-icon" style={{ color: cat.color }}>{cat.icon}</span>
                  <h3>{cat.title}</h3>
                </div>
                <div className="sk-skill-list">
                  {cat.skills.map((skill, j) => (
                    <div className="sk-skill-item" key={j}>
                      <div className="sk-skill-info">
                        <span className="sk-skill-icon">{skill.icon}</span>
                        <span>{skill.name}</span>
                      </div>
                      <div className="sk-progress-track">
                        <div className="sk-progress-fill" style={{ width: isVisible.skills ? `${skill.level}%` : '0%', background: cat.color, transitionDelay: `${(i * 0.12) + (j * 0.08)}s` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Values */}
      <section className="sk-section" id="about" ref={(el) => (sectionRefs.current[3] = el)}>
        <div className="sk-container">
          <h2 className={`sk-section-title ${isVisible.about ? 'visible' : ''}`}>Who I Am</h2>
          <p className={`sk-section-sub ${isVisible.about ? 'visible' : ''}`}>
            I believe great code should change lives, not just run programs.
          </p>
          <div className="sk-values-grid">
            {values.map((v, i) => (
              <div className={`sk-value-card ${isVisible.about ? 'visible' : ''}`} key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="sk-value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline
      <section className="sk-section" id="timeline" ref={(el) => (sectionRefs.current[4] = el)}>
        <div className="sk-container">
          <h2 className={`sk-section-title ${isVisible.timeline ? 'visible' : ''}`}>Career Path</h2>
          <div className="sk-timeline">
            {timeline.map((item, i) => (
              <div className={`sk-tl-item ${isVisible.timeline ? 'visible' : ''}`} key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className={`sk-tl-icon ${item.type}`}>{item.icon}</div>
                <div className="sk-tl-content">
                  <span className="sk-tl-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}
    </div>
  );
};

export default SkillsComponent;
