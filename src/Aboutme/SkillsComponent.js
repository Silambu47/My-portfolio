import React, { useState, useEffect, useRef } from 'react';
import './SkillsComponent.css';
import { FaCode, FaTools, FaRocket, FaBrain, FaHeart, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import { SiJavascript, SiHtml5, SiCss3, SiReact, SiMongodb, SiGit, SiPostman } from 'react-icons/si';
import { AiFillGithub } from 'react-icons/ai';
import { BsFileEarmarkCode, BsLightning, BsServer, BsDatabase } from 'react-icons/bs';
import { BiCodeAlt } from 'react-icons/bi';
import Resume from '../Resume/Resume';
import { useNavigate } from 'react-router-dom';
import Projects from '../ProjectCompo/Project';

const SkillsComponent = () => {
    const [activeSection, setActiveSection] = useState(0);
    const [isVisible, setIsVisible] = useState({});
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [showResume, setShowResume] = useState(false);
    const sectionRefs = useRef([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Optimize IntersectionObserver: batch state updates
        const observer = new IntersectionObserver(
            (entries) => {
                const newVisible = {};
                let changed = false;
                entries.forEach((entry) => {
                    const id = entry.target.id;
                    if (isVisible[id] !== entry.isIntersecting) {
                        newVisible[id] = entry.isIntersecting;
                        changed = true;
                    }
                });
                if (changed) {
                    setIsVisible(prev => ({ ...prev, ...newVisible }));
                }
            },
            { threshold: 0.1 }
        );

        sectionRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        // Mouse tracking for parallax effects (throttled)
        let lastMove = 0;
        const handleMouseMove = (e) => {
            const now = Date.now();
            if (now - lastMove > 30) { // Throttle to ~30fps
                setMousePosition({
                    x: (e.clientX / window.innerWidth) * 100,
                    y: (e.clientY / window.innerHeight) * 100
                });
                lastMove = now;
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Animate counters
        const animateCounters = () => {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 1000; // Reduce duration for snappier feel
                const step = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
            });
        };

        const heroTimer = setTimeout(animateCounters, 500);

        return () => {
            observer.disconnect();
            window.removeEventListener('mousemove', handleMouseMove);
            clearTimeout(heroTimer);
        };
    }, [isVisible]);

    const handleViewCV = () => {
        setShowResume(true);
    };

    const handleCloseResume = () => {
        setShowResume(false);
    };

    const gotoProjects = () => {
        // navigate("/Project");
    };

    const services = [
        {
            icon: <FaCode />,
            title: "Full-Stack Development",
            description: "End-to-end web application development using cutting-edge technologies. I architect scalable solutions that grow with your business needs.",
            tech: ["React", "Node.js", "JavaScript", "MongoDB", "Express"],
            color: "#667eea",
            gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        },
        {
            icon: <FaRocket />,
            title: "Performance Optimization",
            description: "Speed matters. I optimize applications for lightning-fast performance, ensuring exceptional user experience across all devices.",
            tech: ["Architecture", "Code Review", "Best Practices"],
            color: "#4facfe",
            gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
        },
        {
            icon: <FaBrain />,
            title: "Data & Reporting Systems",
            description: "Designing and developing frontend features for database-driven applications, with a focus on report generation and data management.",
            tech: ["Database Design", "Frontend", "Reporting", "SQL"],
            color: "#43e97b",
            gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
        }
    ];

    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <BiCodeAlt />,
            skills: [
                { name: "React", icon: <SiReact />, level: 95, description: "Component-based architecture" },
                { name: "JavaScript", icon: <SiJavascript />, level: 92, description: "ES6+ & Modern JS" },
                { name: "HTML5", icon: <SiHtml5 />, level: 98, description: "Semantic markup" },
                { name: "CSS3", icon: <SiCss3 />, level: 90, description: "Modern CSS & Animations" }
            ],
            color: "#667eea"
        },
        {
            title: "Backend Development",
            icon: <BsServer />,
            skills: [
                { name: "MongoDB", icon: <SiMongodb />, level: 85, description: "NoSQL database" },
                { name: "SQL", icon: <BsDatabase />, level: 85, description: "RESTful APIs" }
            ],
            color: "#4facfe"
        },
        {
            title: "Development Tools",
            icon: <FaTools />,
            skills: [
                { name: "Git", icon: <SiGit />, level: 90, description: "Version control" },
                { name: "GitHub", icon: <AiFillGithub />, level: 88, description: "Collaboration & CI/CD" },
                { name: "Postman", icon: <SiPostman />, level: 85, description: "API testing" },
                { name: "DevTools", icon: <BsLightning />, level: 92, description: "Debugging & optimization" }
            ],
            color: "#f093fb"
        }
    ];

    const timelineData = [
        {
            year: "2014 - 2015",
            title: "Secondary Education Excellence",
            achievement: "95.20% - Academic Distinction",
            icon: <FaGraduationCap />,
            type: "education",
            description: "Built strong foundation in science and mathematics"
        },
        {
            year: "2016 - 2017",
            title: "Higher Secondary Achievement",
            achievement: "94.08% - Top Performance",
            icon: <FaGraduationCap />,
            type: "education",
            description: "Specialized in science stream with focus on practical applications"
        },
        {
            year: "2017 - 2021",
            title: "Bachelor of Engineering",
            institution: "PSG College of Technology, Coimbatore",
            achievement: "CGPA: 7.11 - Biomedical Engineering",
            description: "Specialized in biomedical technology with focus on healthcare innovation",
            icon: <FaGraduationCap />,
            type: "education"
        },
        {
            year: "Jan - Mar 2022",
            title: "Calibration Engineer Intern",
            institution: "PSG Centre for Industrial Research & Development",
            description: "Precision instrument calibration and quality assurance",
            icon: <FaBriefcase />,
            type: "work"
        },
        {
            year: "2022",
            title: "Associate Trainee",
            institution: "PowerSchool Neverskip, Chennai",
            description: "Educational technology solutions and software development",
            icon: <FaBriefcase />,
            type: "work"
        },
        {
            year: "2022 - Present",
            title: "Application & Service Engineer",
            institution: "Golechha Healthcare, Chennai",
            description: "Healthcare technology solutions and medical device support",
            icon: <FaBriefcase />,
            type: "work"
        },
        {
            year: "Future",
            title: "Next Innovation Chapter",
            institution: "Seeking new opportunities in tech innovation",
            description: "Ready to contribute to cutting-edge projects and drive technological advancement",
            icon: <FaRocket />,
            type: "future"
        }
    ];

    const personalValues = [
        {
            icon: <FaHeart />,
            title: "Passionate Problem Solver",
            description: "I believe every challenge is an opportunity to innovate and create better solutions."
        },
        {
            icon: <FaBrain />,
            title: "Continuous Learner",
            description: "Technology evolves rapidly, and I'm committed to staying ahead of the curve."
        },
        {
            icon: <FaRocket />,
            title: "Quality Focused",
            description: "Excellence isn't just a goal—it's a standard I maintain in every project."
        }
    ];

    return (
        <div className="skills-page">
            {/* Dynamic Background */}
            <div className="dynamic-background">
                <div
                    className="gradient-orb orb-1"
                    style={{
                        transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`
                    }}
                ></div>
                <div
                    className="gradient-orb orb-2"
                    style={{
                        transform: `translate(${mousePosition.x * -0.05}px, ${mousePosition.y * 0.05}px)`
                    }}
                ></div>
                <div
                    className="gradient-orb orb-3"
                    style={{
                        transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * -0.08}px)`
                    }}
                ></div>
            </div>

            {/* /* Hero Section */}
            <section
                className="hero-section"
                id="hero"
                ref={el => sectionRefs.current[0] = el}
            >
                <div className="floating-elements">
                    {[...Array(25)].map((_, i) => (
                        <div
                            key={i}
                            className={`floating-element element-${i % 5}`}
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${6 + Math.random() * 4}s`
                            }}
                        ></div>
                    ))}
                </div>
                <div className={`hero-content ${isVisible.hero ? 'animate-in' : ''}`}>
                    <div className="hero-text">
                        <div className="hero-badge">
                            <FaCode className="badge-icon" />
                            <span>Professional Developer</span>
                        </div>
                        <h1 className="hero-title">
                            <span className="title-line">Crafting Digital</span>
                            <span className="title-highlight">Excellence</span>
                        </h1>
                        <p className="hero-description">
                            Transforming complex challenges into elegant solutions through innovative
                            technology and user-centered design. Every project is an opportunity
                            to push boundaries and create meaningful impact.
                        </p>
                        <div className="hero-cta">
                            <button className="cta-button primary" onClick={gotoProjects}>
                                <span>View My Work</span>
                                <FaRocket />
                            </button>
                            <button className="cta-button secondary" onClick={handleViewCV}>
                                <span>View CV</span>
                                <BsFileEarmarkCode />
                            </button>
                        </div>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-card">
                            <div className="stat-number" data-count="10">0</div>
                            <div className="stat-label">Projects Completed</div>
                            <div className="stat-description">Delivered with excellence</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number" data-count="2">0</div>
                            <div className="stat-label">Years Experience</div>
                            <div className="stat-description">In tech industry</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number" data-count="100">0</div>
                            <div className="stat-label">Satisfaction Rate</div>
                            <div className="stat-description">Client happiness</div>
                        </div>
                    </div>

                    {/* Resume Modal */}
                    {showResume && (
                        <div className="resume-modal">
                            <div className="resume-modal-backdrop" onClick={handleCloseResume}></div>
                            <div className="resume-modal-content">
                                <button className="resume-close-btn" onClick={handleCloseResume}>
                                    <span>&times;</span>
                                </button>
                                <Resume />
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Services Section */}
            <section
                className="services-section"
                id="services"
                ref={el => sectionRefs.current[1] = el}
            >
                <div className="container">
                    <div className={`section-header ${isVisible.services ? 'animate-in' : ''}`}>
                        <h2 className="section-title">What I Deliver</h2>
                        <p className="section-subtitle">
                            Comprehensive solutions tailored to your business needs
                        </p>
                        <div className="title-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={`service-card ${isVisible.services ? 'animate-in' : ''}`}
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <div className="service-header">
                                    <div
                                        className="service-icon"
                                        style={{ background: service.gradient }}
                                    >
                                        {service.icon}
                                    </div>
                                    <h3 className="service-title">{service.title}</h3>
                                </div>
                                <p className="service-description">{service.description}</p>
                                <div className="service-tech">
                                    {service.tech.map((tech, i) => (
                                        <span key={i} className="tech-pill">{tech}</span>
                                    ))}
                                </div>
                                <div className="service-overlay"></div>
                                <div className="service-glow" style={{ background: service.gradient }}></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section
                className="skills-section"
                id="skills"
                ref={el => sectionRefs.current[2] = el}
            >
                <div className="container">
                    <div className={`section-header ${isVisible.skills ? 'animate-in' : ''}`}>
                        <div className="section-badge">
                            <FaTools className="badge-icon" />
                            <span>Technical Expertise</span>
                        </div>
                        <h2 className="section-title">My Skill Arsenal</h2>
                        <p className="section-subtitle">
                            Technologies and tools I use to bring ideas to life
                        </p>
                        <div className="title-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>
                    <div className="skills-grid">
                        {skillCategories.map((category, index) => (
                            <div
                                key={index}
                                className={`skill-category ${isVisible.skills ? 'animate-in' : ''}`}
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className="category-header">
                                    <div
                                        className="category-icon"
                                        style={{ color: category.color }}
                                    >
                                        {category.icon}
                                    </div>
                                    <h3 className="category-title">{category.title}</h3>
                                </div>
                                <div className="skills-list">
                                    {category.skills.map((skill, i) => (
                                        <div key={i} className="skill-item">
                                            <div className="skill-header">
                                                <div className="skill-info">
                                                    <span className="skill-icon">{skill.icon}</span>
                                                    <div className="skill-details">
                                                        <span className="skill-name">{skill.name}</span>
                                                        <span className="skill-description">{skill.description}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="skill-progress">
                                                <div
                                                    className="skill-progress-bar"
                                                    style={{
                                                        width: `${skill.level}%`,
                                                        background: `linear-gradient(90deg, ${category.color}, ${category.color}aa)`,
                                                        animationDelay: `${(index * 0.2) + (i * 0.1)}s`
                                                    }}
                                                >
                                                    <div className="progress-glow"></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section
                className="about-section"
                id="about"
                ref={el => sectionRefs.current[3] = el}
            >
                <div className="container">
                    <div className={`section-header ${isVisible.about ? 'animate-in' : ''}`}>
                        <div className="section-badge">
                            <FaBrain className="badge-icon" />
                            <span>Personal Journey</span>
                        </div>
                        <h2 className="section-title">Who I Am</h2>
                        <p className="section-subtitle">
                            My story, values, and what drives me forward
                        </p>
                        <div className="title-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>

                    <div className="about-content">
                        <div className={`about-text ${isVisible.about ? 'animate-in' : ''}`}>
                            <div className="about-philosophy">
                                {/* <h3>My Professional Philosophy</h3> */}
                                <p>
                                    I believe great code should change lives, not just run programs. Though naturally
                                    reserved, I get genuinely excited about solving real problems through clean,
                                    thoughtful engineering.
                                </p>
                            </div>

                            <div className="values-grid">
                                {personalValues.map((value, index) => (
                                    <div
                                        key={index}
                                        className={`value-card ${isVisible.about ? 'animate-in' : ''}`}
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className="value-icon">{value.icon}</div>
                                        <h4>{value.title}</h4>
                                        <p>{value.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section
                className="timeline-section"
                id="timeline"
                ref={el => sectionRefs.current[4] = el}
            >
                <div className="container">
                    <div className={`section-header ${isVisible.timeline ? 'animate-in' : ''}`}>
                        <div className="section-badge">
                            <FaGraduationCap className="badge-icon" />
                            <span>Professional Journey</span>
                        </div>
                        <h2 className="section-title">My Career Path</h2>
                        <p className="section-subtitle">
                            Key milestones that shaped my professional growth
                        </p>
                        <div className="title-decoration">
                            <div className="decoration-line"></div>
                            <div className="decoration-dot"></div>
                            <div className="decoration-line"></div>
                        </div>
                    </div>

                    <div className="timeline-container">
                        <div className="timeline-line"></div>
                        {timelineData.map((item, index) => (
                            <div
                                key={index}
                                className={`timeline-item ${item.type} ${isVisible.timeline ? 'animate-in' : ''}`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="timeline-marker">
                                    <div className={`timeline-icon ${item.type}`}>
                                        {item.icon}
                                    </div>
                                </div>
                                <div className="timeline-content">
                                    <div className="timeline-header">
                                        <span className="timeline-year">{item.year}</span>
                                        <h4 className="timeline-title">{item.title}</h4>
                                    </div>
                                    <div className="timeline-body">
                                        <h5 className="timeline-institution">{item.institution}</h5>
                                        {item.achievement && (
                                            <p className="timeline-achievement">{item.achievement}</p>
                                        )}
                                        {item.description && (
                                            <p className="timeline-description">{item.description}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SkillsComponent;