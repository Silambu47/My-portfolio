import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import "./Project.css";
import portfolioImg from "../images/Port-polio/homepage.png";
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';
import ProjectDetails from "./Project_details";
import { Link, useLocation } from "react-router-dom";
import '../Tablecomponents/ProjectTable.css';
import ProjectTable from "../Tablecomponents/ProjectTable";
import "./Project_details.css";
import loginPageImg from "../images/Neverskip-projects/Login-Page.png";

const Projects = () => {
    const location = useLocation();
    const [projects] = useState([
        {
            id: 0,
            image: loginPageImg,
            project_name: 'Neverskip Fee Portal',
            label: 'Angular 18 micro-frontend for school fee management, audit logs, and master screens',
            category: 'Education',
            tech: ['Angular 18', 'Standalone Components', 'Angular Material', 'RxJS', 'Module Federation'],
            status: 'Completed',
            year: '2024-Present',
            company: 'Powerschool Neverskip',
            liveUrl: 'https://app.neverskip.com/appnew/login.php'
        },
        {
            id: 1,
            image: "",
            project_name: 'School Admission Management System',
            label: 'Scalable admission system with document upload and tracking',
            category: 'Education',
            tech: ['Angular', 'TypeScript', 'Module Federation', 'REST APIs'],
            status: 'Completed',
            year: '2023-2024',
            company: 'Powerschool Neverskip',
            liveUrl: '#'
        },
        {
            id: 2,
            image: portfolioImg,
            project_name: 'Personal Portfolio Website',
            label: 'Professional portfolio showcasing projects and skills',
            category: 'Web Application',
            tech: ['React', 'JavaScript', 'CSS3', 'Responsive Design'],
            status: 'Completed',
            year: '2024',
            company: 'Personal Project',
            liveUrl: 'https://silambu47.github.io/My-portfolio/'
        },
        {
            id: 3,
            image: "",
            project_name: 'Micro Frontend Architecture',
            label: 'Scalable microcomponents using Module Federation',
            category: 'Web Architecture',
            tech: ['Angular', 'Module Federation', 'TypeScript'],
            status: 'Completed',
            year: '2024',
            company: 'Powerschool Neverskip',
            liveUrl: '#'
        }
    ]);

    const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
    const [isTableVisible, setIsTableVisible] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleImageClick = (index) => {
        setSelectedProjectIndex(index);
    };

    const handleClose = () => {
        setSelectedProjectIndex(null);
        setIsTableVisible(false);
    };

    const handleViewAllProjects = () => {
        setIsTableVisible(true);
    };

    return (
        <div className={`projectpage ${isVisible ? 'fade-in' : ''}`} id='projectpage'>
            {/* Animated Background */}
            <div className="animated-background">
                <div className="floating-shapes">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className={`shape shape-${i % 3}`}
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${4 + Math.random() * 4}s`
                            }}
                        ></div>
                    ))}
                </div>
            </div>

            {location.pathname !== '/Viewtablemat' && (
                <div className="handsonwork">
                    <div className="project_container" id="gotoproject">
                        {/* Header */}
                        <div className="project-header-section">
                            <span className="proj-badge">Projects</span>
                            <h2 className="proj-heading">
                                My <span className="proj-gradient">Work</span>
                            </h2>
                            <p className="title-word highlight">
                                A collection of projects showcasing modern web development
                            </p>
                        </div>

                        {/* Enhanced Project Grid */}
                        <div className="project_images">
                            {projects.map((project, index) => (
                                <div
                                    key={project.id}
                                    className={`project-item ${hoveredIndex === index ? 'hovered' : ''}`}
                                    onClick={() => handleImageClick(index)}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    style={{ animationDelay: `${index * 0.2}s` }}
                                >
                                    <div className="project-card">
                                        <div className="card-background"></div>
                                        <div className="card-content">
                                            <div className="project-image-container">
                                                <img
                                                    src={project.image}
                                                    className="project-image"
                                                    alt={`Project ${index + 1}`}
                                                />
                                                <div className="image-overlay">
                                                    <div className="overlay-content">
                                                        <div className="project-status">
                                                            <span className={`status-indicator ${project.status.toLowerCase().replace(' ', '-')}`}>
                                                                {project.status}
                                                            </span>
                                                        </div>
                                                        <div className="tech-preview">
                                                            {project.tech.slice(0, 2).map((tech, idx) => (
                                                                <span key={idx} className="tech-tag">{tech}</span>
                                                            ))}
                                                            {project.tech.length > 2 && (
                                                                <span className="tech-more">+{project.tech.length - 2}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="project-info">
                                                <div className="project-meta">
                                                    <span className="project-category">{project.category}</span>
                                                </div>
                                                <h3 className="project-title">{project.project_name}</h3>
                                                <p className="project-description">{project.label}</p>

                                                <div className="project-footer">
                                                    <button className="explore-btn">
                                                        <span>Explore</span>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover Effects */}
                                        <div className="card-glow"></div>
                                        <div className="card-shine"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="viewall-section">
                        <button
                            onClick={handleViewAllProjects}
                            className="viewall-button"
                        >
                            <span className="button-text">View All Projects</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    {/* Portalled modals — escape stacking context */}
                    {isTableVisible && ReactDOM.createPortal(
                        <ProjectTable onClose={handleClose} />,
                        document.body
                    )}

                    {selectedProjectIndex !== null && ReactDOM.createPortal(
                        <div className="pd-overlay">
                            <div className="pd-modal">
                                <button className="pd-close-btn" onClick={handleClose}>
                                    <CloseTwoToneIcon />
                                </button>
                                <div className="pd-scroll">
                                    <ProjectDetails selectedProjectIndex={selectedProjectIndex} />
                                </div>
                            </div>
                        </div>,
                        document.body
                    )}
                </div>
            )}
        </div>
    );
};

export default Projects;