import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './ExperienceComponent.css';

gsap.registerPlugin(ScrollTrigger);

function Experience1() {
    const [experiences] = useState([
        {
            id: 1,
            title: 'Senior Frontend Developer',
            company: 'Tech Solutions Inc.',
            duration: '2022 - Present',
            location: 'Remote',
            description: 'Leading frontend development for enterprise applications using React, TypeScript, and modern web technologies. Collaborated with cross-functional teams to deliver scalable solutions.',
            technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL'],
            achievements: [
                'Improved application performance by 40%',
                'Led a team of 5 frontend developers',
                'Implemented responsive design system'
            ]
        },
        {
            id: 2,
            title: 'Frontend Developer',
            company: 'Innovation Labs',
            duration: '2020 - 2022',
            location: 'San Francisco, CA',
            description: 'Developed and maintained full-stack web applications. Built RESTful APIs and worked with databases to create comprehensive digital solutions.',
            technologies: ['Angular', 'JavaScript', 'HTML', 'CSS', 'PHP', 'SQL', 'React'],
            achievements: [
                'Built 15+ web applications from scratch',
                'Reduced server response time by 60%',
                'Implemented CI/CD pipelines'
            ]
        },
        {
            id: 3,
            title: 'Frontend Developer',
            company: 'StartupXYZ',
            duration: '2018 - 2020',
            location: 'New York, NY',
            description: 'Created responsive user interfaces and collaborated with design teams. Focused on user experience optimization and modern frontend frameworks.',
            technologies: ['JavaScript', 'Vue.js', 'Sass', 'Webpack', 'Firebase'],
            achievements: [
                'Increased user engagement by 35%',
                'Optimized loading speed by 50%',
                'Mentored 3 junior developers'
            ]
        }
    ]);

    const experienceRef = useRef(null);

    useEffect(() => {
        // Scroll-triggered animations
        gsap.fromTo(".experience-card",
            {
                opacity: 0,
                y: 60,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".experience-grid",
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return (
        <div className="experiencepage" id="experience" ref={experienceRef}>
            <div className="experience-container">
                {/* Header */}
                <div className="experience-header">
                    <span className="section-badge">
                        💼 Experience
                    </span>
                    <h2 className="section-title">
                        Professional <span className="title-highlight">Experience</span>
                    </h2>
                    <p className="section-description">
                        My journey in software development and the roles that shaped my expertise.
                    </p>
                </div>

                {/* Experience Grid */}
                <div className="experience-grid">
                    {experiences.map((experience) => (
                        <div key={experience.id} className="experience-card">
                            <div className="card-header">
                                <div className="role-info">
                                    <h3 className="role-title">{experience.title}</h3>
                                    <div className="company-info">
                                        <span className="company-name">{experience.company}</span>
                                        <span className="location">{experience.location}</span>
                                    </div>
                                </div>
                                <div className="duration">{experience.duration}</div>
                            </div>

                            <div className="card-content">
                                <p className="role-description">{experience.description}</p>

                                <div className="achievements">
                                    <h4>Key Achievements</h4>
                                    <ul>
                                        {experience.achievements.map((achievement, idx) => (
                                            <li key={idx}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="technologies">
                                    <h4>Technologies</h4>
                                    <div className="tech-tags">
                                        {experience.technologies.map((tech, idx) => (
                                            <span key={idx} className="tech-tag">{tech}</span>
                                        ))}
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