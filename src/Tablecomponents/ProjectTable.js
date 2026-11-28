import React, { useState } from 'react';
import './ProjectTable.css';
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';
import LaunchIcon from '@mui/icons-material/Launch';
import CodeIcon from '@mui/icons-material/Code';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BusinessIcon from '@mui/icons-material/Business';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  SiReact, SiNodedotjs, SiMongodb, SiStripe, SiVuedotjs, SiFirebase, SiTailwindcss,
  SiTypescript, SiNextdotjs, SiContentful, SiChartdotjs, SiMui, SiExpress, SiPython,
  SiFlask, SiPostgresql, SiD3Dotjs, SiSpringboot, SiMysql, SiRedis, SiAngular
} from 'react-icons/si';

const TECH_ICONS = {
  'React': SiReact,
  'Node.js': SiNodedotjs,
  'MongoDB': SiMongodb,
  'Stripe': SiStripe,
  'Vue.js': SiVuedotjs,
  'Firebase': SiFirebase,
  'Tailwind CSS': SiTailwindcss,
  'TypeScript': SiTypescript,
  'Next.js': SiNextdotjs,
  'Contentful': SiContentful,
  'Chart.js': SiChartdotjs,
  'Material-UI': SiMui,
  'Express': SiExpress,
  'Python': SiPython,
  'Flask': SiFlask,
  'PostgreSQL': SiPostgresql,
  'D3.js': SiD3Dotjs,
  'Spring Boot': SiSpringboot,
  'MySQL': SiMysql,
  'Redis': SiRedis,
  'Angular': SiAngular,
};

const renderTech = (tech) => {
  const Icon = TECH_ICONS[tech];
  return (
    <>
      {Icon && <Icon className="tech-icon" aria-hidden="true" />}
      <span>{tech}</span>
    </>
  );
};

const ProjectTable = ({ onClose }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const projects = [
    {
      year: 2024,
      project: 'E-Commerce Platform',
      madeAt: 'Freelance',
      builtWith: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: 'https://example-ecommerce.com',
      description: 'Full-stack e-commerce solution with payment integration',
      status: 'completed'
    },
    {
      year: 2024,
      project: 'Task Management App',
      madeAt: 'Personal Project',
      builtWith: ['Vue.js', 'Firebase', 'Tailwind CSS'],
      link: 'https://taskmanager-app.com',
      description: 'Collaborative task management with real-time updates',
      status: 'in-progress'
    },
    {
      year: 2023,
      project: 'Harvard Business School Site',
      madeAt: 'Upstatement',
      builtWith: ['React', 'TypeScript', 'Next.js', 'Contentful'],
      link: 'https://hbs.edu',
      description: 'Educational institution website with CMS integration',
      status: 'completed'
    },
    {
      year: 2023,
      project: 'Portfolio Dashboard',
      madeAt: 'Personal Project',
      builtWith: ['React', 'Chart.js', 'Material-UI', 'Express'],
      link: 'https://portfolio-dashboard.com',
      description: 'Interactive portfolio with analytics dashboard',
      status: 'completed'
    },
    {
      year: 2023,
      project: 'Weather Analytics App',
      madeAt: 'Tech Startup',
      builtWith: ['Python', 'Flask', 'PostgreSQL', 'D3.js'],
      link: 'https://weather-analytics.com',
      description: 'Weather data visualization and prediction platform',
      status: 'completed'
    },
    {
      year: 2022,
      project: 'Social Media Dashboard',
      madeAt: 'Digital Agency',
      builtWith: ['Angular', 'Spring Boot', 'MySQL', 'Redis'],
      link: 'https://social-dashboard.com',
      description: 'Real-time social media analytics and management platform',
      status: 'completed'
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status === filter;
    const matchesSearch = project.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.builtWith.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         project.madeAt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'in-progress': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✓';
      case 'in-progress': return '⚡';
      default: return '●';
    }
  };

  return (
    <div className='project-table-overlay' onClick={onClose}>
      <div className="project-table-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Section */}
        <div className="table-header">
          <div className="header-content">
            <h1 className="table-title">Project Portfolio</h1>
            <button 
              className="close-button" 
              onClick={onClose}
              aria-label="Close project table"
            >
              <CloseTwoToneIcon className="close-icon" />
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="table-content">
          {/* Desktop Table */}
          <div className="desktop-table">
            <div className="table-header-row">
              <div className="table-headers">
                <div className="header-cell year-header">
                  <CalendarTodayIcon className="header-icon" />
                  <span>YEAR</span>
                </div>
                <div className="header-cell project-header">
                  <CodeIcon className="header-icon" />
                  <span>PROJECT</span>
                </div>
                <div className="header-cell company-header">
                  <BusinessIcon className="header-icon" />
                  <span>COMPANY</span>
                </div>
                <div className="header-cell tech-header">
                  <span>TECHNOLOGIES</span>
                </div>
                <div className="header-cell status-header">
                  <span>STATUS</span>
                </div>
                <div className="header-cell live-header">
                  <VisibilityIcon className="header-icon" />
                  <span>LIVE</span>
                </div>
              </div>
            </div>

            <div className="table-body">
              {filteredProjects.map((project, index) => (
                <div key={index} className="project-row">
                  <div className="project-cell year-cell">
                    <div className="year-badge">{project.year}</div>
                  </div>
                  
                  <div className="project-cell project-info-cell">
                    <div className="project-info">
                      <h3 className="project-name">{project.project}</h3>
                      <p className="project-description">{project.description}</p>
                    </div>
                  </div>
                  
                  <div className="project-cell company-cell">
                    <span className="company-name">{project.madeAt}</span>
                  </div>
                  
                  <div className="project-cell tech-cell">
                    <div className="tech-container">
                      {project.builtWith.slice(0, 3).map((tech, i) => (
                        <span key={i} className="tech-chip">{renderTech(tech)}</span>
                      ))}
                      {project.builtWith.length > 3 && (
                        <span className="tech-more">+{project.builtWith.length - 3}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="project-cell status-cell">
                    <div 
                      className="status-indicator"
                      style={{ backgroundColor: getStatusColor(project.status) }}
                    >
                      <span className="status-icon">{getStatusIcon(project.status)}</span>
                      <span className="status-text">
                        {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="project-cell live-cell">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="live-button"
                    >
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="mobile-cards">
            {filteredProjects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="card-header">
                  <div className="card-year">{project.year}</div>
                  <div 
                    className="card-status"
                    style={{ backgroundColor: getStatusColor(project.status) }}
                  >
                    <span className="status-icon">{getStatusIcon(project.status)}</span>
                    <span>{project.status === 'in-progress' ? 'In Progress' : 'Completed'}</span>
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="card-title">{project.project}</h3>
                  <p className="card-description">{project.description}</p>
                  <p className="card-company">{project.madeAt}</p>
                  
                  <div className="card-tech">
                    {project.builtWith.map((tech, i) => (
                      <span key={i} className="tech-chip mobile">{renderTech(tech)}</span>
                    ))}
                  </div>
                  
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    <LaunchIcon className="launch-icon" />
                    View Project
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="table-footer">
          <span className="footer-text">
            Showing <strong>{filteredProjects.length}</strong> of <strong>{projects.length}</strong> projects
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectTable;