import React, { useState, useEffect } from "react";
// Image imports removed - files not found
import "./Project_details.css";
import { SiAngular, SiWebpack, SiReact, SiJavascript, SiCss3 } from "react-icons/si";
import ExtensionIcon from "@mui/icons-material/Extension";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import HubIcon from "@mui/icons-material/Hub";
import ReceiptIcon from "@mui/icons-material/Receipt";
import LinkIcon from "@mui/icons-material/Link";
import SettingsIcon from "@mui/icons-material/Settings";
import ViewSidebarIcon from "@mui/icons-material/ViewSidebar";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import WorkIcon from "@mui/icons-material/Work";
import EmailIcon from "@mui/icons-material/Email";
import DevicesIcon from "@mui/icons-material/Devices";

import feeSettingsImg from "../images/Neverskip-projects/Fee-Settings.png";
import importImg from "../images/Neverskip-projects/import.png";
import importAuditImg from "../images/Neverskip-projects/Import-audit-log.png";
import studentSettingsImg from "../images/Neverskip-projects/Student-settings.png";
import loginPageImg from "../images/Neverskip-projects/Login-Page.png";
import portfolioHomeImg from "../images/Port-polio/homepage.png";
import portfolioSkillsImg from "../images/Port-polio/skills.png";
import portfolioContactImg from "../images/Port-polio/contact.png";
import portfolioMobileImg from "../images/Port-polio/mobileview.png";

const feePortalGallery = [loginPageImg, importImg, importAuditImg, feeSettingsImg, studentSettingsImg];
const portfolioGallery = [portfolioHomeImg, portfolioSkillsImg, portfolioContactImg, portfolioMobileImg];
const placeholderGallery = ["", "", "", "", "", ""];

const TECH_ICONS = {
    "Angular 18": (props) => <SiAngular {...props} color="#DD0031" />,
    "Standalone Components": ExtensionIcon,
    "Angular Material": DesignServicesIcon,
    "RxJS": HubIcon,
    "Module Federation": (props) => <SiWebpack {...props} color="#8DD6F9" />,
    "React": (props) => <SiReact {...props} color="#61DAFB" />,
    "JavaScript": (props) => <SiJavascript {...props} color="#F7DF1E" />,
    "CSS3": (props) => <SiCss3 {...props} color="#1572B6" />,
    "Responsive Design": DevicesIcon,
};

const Projectdetails = ({ selectedProjectIndex }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [activeFeature, setActiveFeature] = useState(null);
    const galleries = { 0: feePortalGallery, 2: portfolioGallery };
    const images = galleries[selectedProjectIndex] || placeholderGallery;

    useEffect(() => {
        setIsVisible(true);
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [images.length]);

    const nextCard = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevCard = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    const data = [
        {
            project_name: "Fee Portal",
            description: "Angular 18 micro-frontend for school fee management at Powerschool Neverskip, covering fee groups, imports, audit trails, and settings.",
            features: [
                "Fee management screens built as standalone Angular components",
                "Reusable audit log showing field-level changes, grouped by date, with search and export",
                "Fee Import and Fee Due Import wired through a dedicated adapter, shared mapper unchanged",
                "Student Category, Student Settings and Fee Global Settings connected to audit logs"
            ],
            featureIcons: [ExtensionIcon, ReceiptIcon, LinkIcon, SettingsIcon],
            technologies: [
                "Angular 18",
                "Standalone Components",
                "Angular Material",
                "RxJS",
                "Module Federation"
            ],
            projectlink: 'https://app.neverskip.com/appnew/login.php',
            category: "Education",
            status: "Completed",
            duration: "2024 - Present"
        },
        {
            project_name: "Hospital Management System",
            description: "A revolutionary healthcare platform designed to transform hospital operations and elevate patient care standards.",
            features: [
                "👥 Advanced user management system",
                "📋 Digital patient record management",
                "📅 Intelligent appointment scheduling",
                "👨‍⚕️ Staff & doctor administration panel",
                "📦 Smart inventory tracking system",
                "💰 Automated billing & invoicing",
                "📊 Comprehensive analytics dashboard"
            ],
            technologies: [
                "HTML5",
                "CSS3",
                "JavaScript (ES6+)",
                "React",
                "Node.js",
                "MongoDB"
            ],
            projectlink: 'https://chatgpt.com/c/hospital-management-system',
            category: "Healthcare Platform",
            status: "In Progress",
            duration: "6 months"
        },
        {
            project_name: "Personal Portfolio Website",
            description: "Personal portfolio built with React to showcase projects, skills, and experience, deployed on GitHub Pages.",
            features: [
                "Responsive layout with a sidebar and mobile top bar",
                "Project showcase with image gallery and detail modal",
                "Skills, services, and career path sections",
                "Contact form with EmailJS integration"
            ],
            featureIcons: [ViewSidebarIcon, PhotoLibraryIcon, WorkIcon, EmailIcon],
            technologies: [
                "React",
                "JavaScript",
                "CSS3",
                "Responsive Design"
            ],
            projectlink: 'https://silambu47.github.io/My-portfolio/',
            category: "Web Application",
            status: "Completed",
            duration: "2024"
        },
        {
            project_name: "AI Chat Assistant",
            description: "Intelligent conversational AI platform with natural language processing and machine learning capabilities.",
            features: [
                "🤖 Advanced NLP conversation engine",
                "🧠 Machine learning response optimization",
                "🌐 Multi-language support system",
                "📊 Real-time conversation analytics",
                "🔧 Customizable AI personality settings",
                "💾 Conversation history management"
            ],
            technologies: [
                "Python",
                "TensorFlow",
                "React",
                "FastAPI",
                "WebSocket",
                "Docker"
            ],
            projectlink: 'https://example.com/ai-chat',
            category: "AI/ML",
            status: "Beta",
            duration: "8 months"
        }
    ];

    const currentProject = data[selectedProjectIndex];

    const renderCarouselImages = () => {
        return images.map((image, index) => {
            const offset = index - currentIndex;
            const absOffset = Math.abs(offset);

            return (
                <div
                    key={index}
                    className={`carousel-card ${index === currentIndex ? 'active' : ''}`}
                    style={{
                        transform: `translateX(${offset * 100}%) scale(${index === currentIndex ? 1 : 0.8}) rotateY(${offset * 15}deg)`,
                        zIndex: index === currentIndex ? 10 : 5 - absOffset,
                        opacity: absOffset > 2 ? 0 : 1
                    }}
                >
                    <div className="image-wrapper">
                        <img src={image} alt={`Project view ${index + 1}`} />
                        <div className="image-overlay">
                            <div className="overlay-content">
                                <h3>Preview {index + 1}</h3>
                                <p>Interactive showcase</p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        });
    };

    return (
        <div className={`details-abt-proj ${isVisible ? 'fade-in' : ''}`}>
            <div className="floating-particles">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="particle" style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${3 + Math.random() * 4}s`
                    }}></div>
                ))}
            </div>

            <div className="content-opener">
                <div className="project-header">
                    <div className="project-meta">
                        <span className={`status-badge ${currentProject.status.toLowerCase()}`}>
                            {currentProject.status}
                        </span>
                        <span className="category-tag">{currentProject.category}</span>
                        <span className="duration-info">⏱️ {currentProject.duration}</span>
                    </div>
                    <h1 className="project-title">
                        <span className="title-main">{currentProject.project_name}</span>
                        <div className="title-underline"></div>
                    </h1>
                </div>

                <div className="project-content">
                    <div className="carousel-section">
                        <div className="carousel-header">
                            <h3>Project Gallery</h3>
                            <div className="carousel-indicators">
                                {images.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`indicator ${index === currentIndex ? 'active' : ''}`}
                                        onClick={() => setCurrentIndex(index)}
                                    ></button>
                                ))}
                            </div>
                        </div>

                        <div className="carousel-container">
                            <button className="carousel-control prev" onClick={prevCard}>
                                <svg viewBox="0 0 24 24" width="24" height="24">
                                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                </svg>
                            </button>

                            <div className="carousel-viewport">
                                <div className="carousel-cards">
                                    {renderCarouselImages()}
                                </div>
                            </div>

                            <button className="carousel-control next" onClick={nextCard}>
                                <svg viewBox="0 0 24 24" width="24" height="24">
                                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                                </svg>
                            </button>
                        </div>
                        <div className="tech-section">
                            <div className="section-header">
                                <h2>Technology Stack</h2>
                                <div className="tech-counter">{currentProject.technologies.length} Technologies</div>
                            </div>
                            <div className="tech-grid">
                                {currentProject.technologies.map((tech, idx) => (
                                    <div
                                        key={idx}
                                        className="tech-card"
                                        style={{ animationDelay: `${idx * 0.05}s` }}
                                    >
                                        <div className="tech-content">
                                            {TECH_ICONS[tech] && React.createElement(TECH_ICONS[tech], { className: "tech-icon", "aria-hidden": "true" })}
                                            <span className="tech-name">{tech}</span>
                                            <div className="tech-glow"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="project-details">
                        <div className="description-card">
                            <div className="card-header">
                                <h2>About This Project</h2>
                                <div className="header-accent"></div>
                            </div>
                            <p className="description-text">{currentProject.description}</p>
                        </div>

                        <div className="features-section">
                            <div className="section-header">
                                <h2>Key Features</h2>
                                <div className="feature-counter">{currentProject.features.length} Features</div>
                            </div>
                            <div className="features-grid">
                                {currentProject.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className={`feature-card ${activeFeature === idx ? 'active' : ''}`}
                                        onMouseEnter={() => setActiveFeature(idx)}
                                        onMouseLeave={() => setActiveFeature(null)}
                                        style={{ animationDelay: `${idx * 0.1}s` }}
                                    >
                                        <div className="feature-content">
                                            {currentProject.featureIcons?.[idx] && React.createElement(currentProject.featureIcons[idx], { className: "feature-icon", "aria-hidden": "true" })}
                                            <span className="feature-text">{feature}</span>
                                            <div className="feature-hover-effect"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="action-section">
                            <a
                                href={currentProject.projectlink}
                                className="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="link-text">Explore Project</span>
                                <div className="link-arrow">
                                    <svg viewBox="0 0 24 24" width="20" height="20">
                                        <path d="M5 12h14m-7-7l7 7-7 7" />
                                    </svg>
                                </div>
                                <div className="link-bg"></div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projectdetails;