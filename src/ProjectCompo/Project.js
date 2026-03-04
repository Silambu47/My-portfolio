import React, { useState, useEffect } from "react";
import Logo from "../images/logo1.png";
import Logo1 from "../images/logo2.png";
import Logo2 from "../images/logo3.png";
import Logo3 from "../images/logo4.png";
import "./Project.css";
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';
import ProjectDetails from "./Project_details";
import { Link, useLocation } from "react-router-dom";
import '../Tablecomponents/ProjectTable.css';
import ProjectTable from "../Tablecomponents/ProjectTable";
import "./Project_details.css";

const Projects = () => {
    const location = useLocation();
    const [projects] = useState([
        {
            id: 0,
            image: Logo,
            project_name: 'BookMyShow Clone',
            label: 'Cinema booking platform with seamless experience',
            category: 'Web Application',
            tech: ['React', 'JavaScript', 'CSS3'],
            status: 'Completed'
        },
        {
            id: 1,
            image: Logo1,
            project_name: 'Hospital Management',
            label: 'Revolutionary healthcare platform',
            category: 'Healthcare',
            tech: ['React', 'Node.js', 'MongoDB'],
            status: 'In Progress'
        },
        {
            id: 2,
            image: Logo2,
            project_name: 'E-Commerce Platform',
            label: 'Next-gen shopping experience',
            category: 'E-Commerce',
            tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
            status: 'Completed'
        },
        {
            id: 3,
            image: Logo3,
            project_name: 'AI Chat Assistant',
            label: 'Intelligent conversational AI platform',
            category: 'AI/ML',
            tech: ['Python', 'TensorFlow', 'FastAPI'],
            status: 'Beta'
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
                    {selectedProjectIndex === null && !isTableVisible ? (
                        <div className="project_container" id="gotoproject">
                            {/* Enhanced Header */}
                            <div className="project-header-section">
                                <p className="title-word highlight">
                                    Explore my collection of innovative projects showcasing modern web development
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
                    ) : isTableVisible ? (
                        <ProjectTable onClose={handleClose} />
                    ) : (
                        <div className="project-details-container">
                            <div className="details_abt_proj">
                                <div className="content-opener">
                                    <button className="close-button" onClick={handleClose}>
                                        <CloseTwoToneIcon />
                                        <span className="close-ripple"></span>
                                    </button>
                                    <div>
                                        <section className="projct_details">
                                            <div>
                                                <ProjectDetails selectedProjectIndex={selectedProjectIndex} />
                                            </div>
                                        </section>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!isTableVisible && selectedProjectIndex === null && (
                        <div className="viewall-section">
                            <button
                                onClick={handleViewAllProjects}
                                className="viewall-button"
                            >
                                <span className="button-text">View All Projects</span>
                                <div className="button-decoration">
                                    <div className="button-particles">
                                        {[...Array(6)].map((_, i) => (
                                            <div key={i} className="particle"></div>
                                        ))}
                                    </div>
                                </div>
                                <div className="button-glow"></div>
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Projects;