import { useState, useRef } from 'react';
import './ExperienceComponent.css';

function Experience1() {
    const [experiences] = useState([
        {
            id: 1,
            title: 'Software Engineer – Frontend (Angular)',
            company: 'PowerSchool India',
            duration: '2024 - Present',
            location: 'Chennai, Tamil Nadu',
            description:
                'Developing and maintaining enterprise Angular applications for school education management, including Fee Portal and Admission Management systems.',
            technologies: [
                'Angular',
                'TypeScript',
                'JavaScript',
                'Angular Material',
                'Reactive Forms',
                'RxJS',
                'REST APIs',
                'SCSS',
                'Webpack Module Federation',
                'ExcelJS',
                'Git',
                'Jira'
            ],
            achievements: [
                'Developed and maintained the School Admission Management module covering enquiry, registration, follow-up, payments, settlements, and reporting',
                'Built reusable Angular components and Reactive Forms with dynamic validations, searchable tables, filtering, pagination, and bulk-selection',
                'Integrated REST APIs for student records, admission settings, payments, settlements, fee management, and reports',
                'Implemented configurable admission stages, workflows, quotas, fee settings, and academic-year settings',
                'Developed admission dashboards and reports with Excel/PDF export functionality',
                'Built communication workflows and templates supporting Email, SMS, WhatsApp, and Voice notifications',
                'Developed and maintained the Fee Portal covering fee configuration, student fee mapping, collection, direct billing, certificates, alerts, and reporting',
                'Contributed to a microfrontend architecture using Webpack Module Federation',
                'Implemented Excel report generation and export using ExcelJS',
                'Improved application performance and modularity using lazy-loaded routing, reusable components, and OnPush change detection',
                'Collaborated with backend, QA, UI/UX, and business teams to troubleshoot issues and deliver production-ready enhancements'
            ]
        },
        {
            id: 2,
            title: 'Associate Trainee – Frontend Developer (Angular)',
            company: 'Jaruls Software Solutions',
            duration: 'Dec 2022 - 2024',
            location: 'Chennai, Tamil Nadu',
            description:
                'Started my professional software development career working on Angular-based web application modules and building a strong foundation in frontend development.',
            technologies: [
                'Angular',
                'TypeScript',
                'JavaScript',
                'HTML5',
                'CSS3',
                'Bootstrap',
                'REST APIs',
                'Git'
            ],
            achievements: [
                'Developed and enhanced Angular-based web application modules using TypeScript, JavaScript, HTML5, CSS3, and Bootstrap',
                'Built reusable UI components and responsive interfaces based on functional and business requirements',
                'Integrated REST APIs and implemented form validation, routing, and data-driven UI workflows',
                'Worked on responsive frontend development and cross-browser compatible interfaces',
                'Collaborated with senior developers and cross-functional teams to troubleshoot issues and deliver application features',
                'Gained hands-on experience with Git-based development workflows and frontend application maintenance'
            ]
        }
    ]);

    const experienceRef = useRef(null);

    return (
        <div
            className="experiencepage"
            id="experience"
            ref={experienceRef}
        >
            <div className="experience-container">

                {/* Header */}
                <div className="experience-header">
                    <span className="section-badge">
                        💼 Experience
                    </span>

                    <h2 className="section-title">
                        Professional{' '}
                        <span className="title-highlight">
                            Experience
                        </span>
                    </h2>

                    <p className="section-description">
                        My journey in software development and the experience
                        I have gained building enterprise frontend applications.
                    </p>
                </div>

                {/* Experience Grid */}
                <div className="experience-grid">
                    {experiences.map((experience) => (
                        <div
                            key={experience.id}
                            className="experience-card"
                        >
                            <div className="card-header">
                                <div className="role-info">
                                    <h3 className="role-title">
                                        {experience.title}
                                    </h3>

                                    <div className="company-info">
                                        <span className="company-name">
                                            {experience.company}
                                        </span>

                                        <span className="location">
                                            {experience.location}
                                        </span>
                                    </div>
                                </div>

                                <div className="duration">
                                    {experience.duration}
                                </div>
                            </div>

                            <div className="card-content">

                                <p className="role-description">
                                    {experience.description}
                                </p>

                                <div className="achievements">
                                    <h4>Key Contributions</h4>

                                    <ul>
                                        {experience.achievements.map(
                                            (achievement, idx) => (
                                                <li key={idx}>
                                                    {achievement}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>

                                <div className="technologies">
                                    <h4>Technologies</h4>

                                    <div className="tech-tags">
                                        {experience.technologies.map(
                                            (tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className="tech-tag"
                                                >
                                                    {tech}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Experience1;