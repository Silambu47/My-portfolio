import React from 'react';
import './Resume.css';
import File from "../images/document.pdf";

const Resume = () => {
  return (
    <div className="resume-container" id='resumepage'>
      <div className="resume-actions">
        <a href={File} download="Silambarasan_T_Resume.pdf" className="download-link">
          <button className='download-button'>
            <span>Download PDF</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </a>
      </div>

      <div className="resume-page">
        {/* Header Section */}
        <header className="resume-header">
          <h1 className="name">SILAMBARASAN T</h1>
          <p className="title">Full Stack Developer | Biomedical Engineer</p>
          <div className="contact-details">
            <span>📍 Ariyalur, Tamil Nadu</span>
            <span>📧 silambukural13@gmail.com</span>
            <span>📞 +91-6382269783</span>
            <span>💼 linkedin.com/in/silambutamizhl</span>
            <span>🔗 github.com/Silambutamizhl</span>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="section">
          <h2 className="section-heading">PROFESSIONAL SUMMARY</h2>
          <div className="section-line"></div>
          <p className="summary-text">
            Experienced Full Stack Developer with 2+ years of expertise in web application development using PHP, React, and MySQL.
            Strong background in Biomedical Engineering with hands-on experience in healthcare technology solutions.
            Proven ability to collaborate with cross-functional teams and deliver scalable web solutions.
          </p>
        </section>

        {/* Work Experience */}
        <section className="section">
          <h2 className="section-heading">WORK EXPERIENCE</h2>
          <div className="section-line"></div>

          <div className="job">
            <div className="job-header">
              <div className="job-left">
                <h3 className="job-title">Associate Trainee</h3>
                <p className="company">Powerschool Neverskip, Chennai</p>
              </div>
              <div className="job-right">
                <p className="duration">Dec 2022 – Present</p>
              </div>
            </div>
            <ul className="job-responsibilities">
              <li>Developed and maintained web applications using PHP and React framework</li>
              <li>Collaborated with cross-functional teams to design and implement scalable web solutions</li>
              <li>Managed MySQL databases and optimized query performance for better application efficiency</li>
              <li>Designed responsive user interfaces using modern web technologies and best practices</li>
              <li>Provided technical support and comprehensive training to end-users</li>
            </ul>
          </div>

          <div className="job">
            <div className="job-header">
              <div className="job-left">
                <h3 className="job-title">Application & Service Engineer</h3>
                <p className="company">Golechha Healthcare, Chennai</p>
              </div>
              <div className="job-right">
                <p className="duration">Mar 2022 – Aug 2022</p>
              </div>
            </div>
            <ul className="job-responsibilities">
              <li>Installed, tested, calibrated, and repaired various biomedical equipment</li>
              <li>Provided equipment operation demonstrations and training to healthcare staff</li>
              <li>Ensured strict compliance with medical device regulations and safety standards</li>
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="section">
          <h2 className="section-heading">EDUCATION</h2>
          <div className="section-line"></div>

          <div className="education">
            <div className="education-header">
              <div className="education-left">
                <h3 className="degree">Bachelor of Engineering - Biomedical Engineering</h3>
                <p className="institution">PSG College of Technology, Coimbatore</p>
              </div>
              <div className="education-right">
                <p className="duration">Aug 2017 – Apr 2021</p>
                <p className="grade">CGPA: 7.11/10.0</p>
              </div>
            </div>
          </div>

          <div className="education">
            <div className="education-header">
              <div className="education-left">
                <h3 className="degree">Higher Secondary Education</h3>
                <p className="institution">Raja Vignesh HS School, Melamathur</p>
              </div>
              <div className="education-right">
                <p className="duration">2016 – 2017</p>
                <p className="grade">94.08%</p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="section">
          <h2 className="section-heading">TECHNICAL SKILLS</h2>
          <div className="section-line"></div>
          <div className="skills-grid">
            <div className="skill-row">
              <span className="skill-label">Programming Languages:</span>
              <span className="skill-list">JavaScript, Java, C++, PHP</span>
            </div>
            <div className="skill-row">
              <span className="skill-label">Frontend Technologies:</span>
              <span className="skill-list">React, HTML5, CSS3, Bootstrap, Redux</span>
            </div>
            <div className="skill-row">
              <span className="skill-label">Database & Tools:</span>
              <span className="skill-list">MySQL, Git, MATLAB, Arduino</span>
            </div>
          </div>
        </section>

        {/* Key Projects */}
        <section className="section">
          <h2 className="section-heading">KEY PROJECTS</h2>
          <div className="section-line"></div>

          <div className="project">
            <div className="project-header">
              <h3 className="project-title">Exoskeleton Feedback System</h3>
              <p className="project-date">Mar 2021</p>
            </div>
            <p className="project-tech"><strong>Technologies:</strong> Arduino, MPU6050, C++</p>
            <p className="project-description">
              Developed a real-time feedback system for powered exoskeleton control using gyro sensors for precise angle measurement and movement optimization.
            </p>
          </div>

          <div className="project">
            <div className="project-header">
              <h3 className="project-title">Dynamic Upper Limb Orthosis</h3>
              <p className="project-date">Nov 2020</p>
            </div>
            <p className="project-tech"><strong>Technologies:</strong> CAD, Linear Actuator, Mechanical Design</p>
            <p className="project-description">
              Designed an affordable wrist-activated hand orthosis for patients with reduced grip strength, enhancing physiotherapy outcomes.
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="section">
          <h2 className="section-heading">CERTIFICATIONS</h2>
          <div className="section-line"></div>
          <div className="certifications-list">
            <div className="cert">
              <span className="cert-name">Java Programming Specialization</span>
              <span className="cert-issuer">Duke University - Coursera (April 2022)</span>
            </div>
            <div className="cert">
              <span className="cert-name">Accenture Virtual Experience - Consultant Program</span>
              <span className="cert-issuer">Forage (Nov 2022)</span>
            </div>
            <div className="cert">
              <span className="cert-name">Front-End Development - HTML5</span>
              <span className="cert-issuer">Great Learning (2021)</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Resume;