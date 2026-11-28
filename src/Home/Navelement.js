import React, { useEffect, useState, useRef } from "react";
import {
  FaCode,
  FaRocket,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { SiAngular, SiReact, SiTypescript } from "react-icons/si";

import Experience1 from "../Experience/Experience";
import Projects from "../ProjectCompo/Project";
import Contactinfo from "../Contact/Contact";
import AboutMe from "../Aboutme/about";
import Footer from "../Footer/Footer";

import profileImage from "../images/profile_img.png";

import "./Navbar.css";

const roles = [
  "Full Stack Developer",
  "Angular Developer",
  "UI Engineer",
];

const Navelement = ({ setActiveSection }) => {
  const [typedText, setTypedText] = useState("");
  const mainRef = useRef(null);

  /* =========================================
     TYPING EFFECT
  ========================================= */

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    const type = () => {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;

        setTypedText(
          currentRole.slice(0, charIndex)
        );

        if (charIndex === currentRole.length) {
          isDeleting = true;

          timeout = setTimeout(type, 2000);
          return;
        }
      } else {
        charIndex--;

        setTypedText(
          currentRole.slice(0, charIndex)
        );

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex =
            (roleIndex + 1) % roles.length;
        }
      }

      timeout = setTimeout(
        type,
        isDeleting ? 45 : 100
      );
    };

    type();

    return () => clearTimeout(timeout);
  }, []);

  /* =========================================
     ACTIVE SECTION OBSERVER
  ========================================= */

  useEffect(() => {
    if (!setActiveSection) return;

    const sectionIds = [
      "home",
      "about-me",
      "project",
      "experience",
      "contact",
    ];

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(
                entry.target.id
              );
            }
          });
        },
        {
          rootMargin:
            "-40% 0px -55% 0px",
          threshold: 0,
        }
      );

    sectionIds.forEach((id) => {
      const element =
        document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  /* =========================================
     STATS
  ========================================= */

  const stats = [
    {
      number: "3+",
      label: "Years Experience",
      icon: <FaCode />,
    },
    {
      number: "2",
      label: "Enterprise Projects",
      icon: <FaRocket />,
    },
    {
      number: "10+",
      label: "Technologies",
      icon: <FaCode />,
    },
  ];

  return (
    <div
      className="portfolio-root"
      ref={mainRef}
    >
      <div className="main-content-v2">

        {/* =========================================
            HERO
        ========================================= */}

        <section
          id="home"
          className="section-block hero-v2"
        >
          <div className="hero-grid">

            {/* =====================================
                LEFT CONTENT
            ===================================== */}

            <div
              className="hero-left"
              style={{
                animation:
                  "slideInLeft 0.8s var(--ease-out) both",
              }}
            >

              {/* AVAILABLE BADGE */}

              <div className="hero-badge-v2">
                <span className="badge-pulse-dot" />

                <HiSparkles />

                <span>
                  Available for work
                </span>
              </div>

              {/* NAME */}

              <h1 className="hero-heading">

                <span className="hero-greeting">
                  Hi, I'm
                </span>

                <span className="hero-name-gradient">
                  Silambarasan
                </span>

              </h1>

              {/* ROLE */}

              <div className="hero-typed-row">

                <span className="typed-role">
                  {typedText}
                </span>

                <span className="typed-cursor">
                  |
                </span>

              </div>

              {/* DESCRIPTION */}

              <p className="hero-desc">Full Stack Developer specializing in Angular, TypeScript & React.</p>

              {/* ACTIONS */}

              <div className="hero-actions">

                <a
                  href="#project"
                  className="btn-v2 btn-gradient"
                >
                  <span>
                    View Projects
                  </span>

                  <FaArrowRight />
                </a>

                <a
                  href="#contact"
                  className="btn-v2 btn-outline"
                >
                  <FaEnvelope />

                  <span>
                    Get In Touch
                  </span>
                </a>

              </div>

              {/* STATS */}

              <div className="hero-stats-row">

                {stats.map((stat) => (
                  <div
                    className="stat-card-v2"
                    key={stat.label}
                  >

                    <span className="stat-icon-v2">
                      {stat.icon}
                    </span>

                    <span className="stat-num-v2">
                      {stat.number}
                    </span>

                    <span className="stat-lbl-v2">
                      {stat.label}
                    </span>

                  </div>
                ))}

              </div>
            </div>

            {/* =====================================
                RIGHT VISUAL
            ===================================== */}

            <div
              className="hero-right"
              style={{
                animation:
                  "slideInRight 0.8s var(--ease-out) 0.15s both",
              }}
            >

              <div className="profile-showcase">

                {/* GLOWING CIRCLE */}

                <div className="profile-orbit" />

                <div className="profile-orbit profile-orbit-two" />

                {/* PROFILE IMAGE */}

                <div className="profile-image-container">

                  <img
                    src={profileImage}
                    alt="Silambarasan - Full Stack Developer"
                    className="profile-image"
                  />

                </div>

                {/* ANGULAR */}

                <div className="tech-badge tech-angular">
                  <SiAngular color="#DD0031" />
                </div>

                {/* TYPESCRIPT */}

                <div className="tech-badge tech-typescript">
                  <SiTypescript color="#3178C6" />
                </div>

                {/* REACT */}

                <div className="tech-badge tech-react">
                  <SiReact color="#61DAFB" />
                </div>

                {/* SIDE TAGLINE */}
                <div className="portfolio-tagline">
                  <span>BUILD</span>
                  <span>LEARN</span>
                  <span>IMPROVE</span>
                  <span>REPEAT</span>

                  <div className="tagline-line" />
                </div>

              </div>

            </div>
          </div>

          {/* SCROLL */}

          <div className="scroll-hint">
            <div className="scroll-pill" />

            <span>
              Scroll
            </span>
          </div>

        </section>

        {/* =========================================
            ABOUT
        ========================================= */}

        <section
          id="about-me"
          className="section-block"
        >
          <AboutMe />
        </section>

        {/* =========================================
            PROJECTS
        ========================================= */}

        <section
          id="project"
          className="section-block"
        >
          <Projects />
        </section>

        {/* =========================================
            EXPERIENCE
        ========================================= */}

        <section
          id="experience"
          className="section-block"
        >
          <Experience1 />
        </section>

        {/* =========================================
            CONTACT
        ========================================= */}

        <section
          id="contact"
          className="section-block"
        >
          <Contactinfo />
        </section>

        <Footer />

      </div>
    </div>
  );
};

export default Navelement;