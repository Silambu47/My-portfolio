import React, { useEffect, useState, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Particles from "react-tsparticles";
import { FaCode, FaRocket, FaDownload, FaPlay } from "react-icons/fa";
import { BiCodeAlt } from "react-icons/bi";
import Experience1 from "../Experience/Experience";
import Projects from "../ProjectCompo/Project";
import Contactinfo from "../Contact/Contact";
import AboutMe from "../Aboutme/about";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

gsap.registerPlugin(ScrollTrigger);

const Navelement = () => {
  const [theme, setTheme] = useState("dark");
  const [typedText, setTypedText] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(false);
  const mainRef = useRef(null);
  const cursorRef = useRef(null);

  const roles = ["Frontend Developer", "Problem Solver"];

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Media query listener
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Typing effect
  useEffect(() => {
    let roleIndex = 0, charIndex = 0, isDeleting = false;
    let timeout;
    const type = () => {
      const current = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      } else {
        charIndex++;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          setTimeout(() => { isDeleting = true; }, 1700);
        }
      }
      const speed = isDeleting ? 50 : 140;
      timeout = setTimeout(type, speed);
    };
    type();
    return () => clearTimeout(timeout);
  }, [roles]);

  // GSAP entrance
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      mainRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }
    );
    tl.fromTo(
      ".nav-item",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power2.out" },
      "-=0.6"
    );
  }, []);

  const stats = [
    { number: "10+", label: "Projects", icon: <FaCode /> },
    { number: "2+", label: "Years Exp", icon: <FaRocket /> },
    { number: "100%", label: "Success Rate", icon: <BiCodeAlt /> }
  ];

  return (
    <div className={`portfolio-container ${theme}`} ref={mainRef}>
      <div className={`main-content ${theme}`}>
        <Particles
          className="particles-bg"
          options={{
            particles: {
              number: { value: 60 },
              size: { value: { min: 1, max: 3 } },
              move: { speed: 0.3, random: true },
              opacity: { value: 0.2 },
              links: {
                enable: true,
                distance: 120,
                opacity: 0.1,
                color: theme === "dark" ? "#fff" : "#000",
              }
            },
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" }
              }
            }
          }}
        />

        <section id="home" className="content-section hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <div className="hero-badge">
                <FaCode className="badge-icon" />
                <span>Available for work</span>
              </div>
              <h1 className="hero-title">
                <span className="title-line">Hi, I'm</span>
                <span className="title-name">ST</span>
              </h1>
              <div className="hero-subtitle">
                <span className="typed-text">{typedText}</span>
                <span className="cursor" ref={cursorRef}>|</span>
              </div>
              <p className="hero-description">
                Passionate about creating exceptional digital experiences through
                clean code, innovative design, and cutting-edge technology.
                Let's build something amazing together.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">
                  <FaPlay /><span>View My Work</span>
                </button>
                <button className="btn btn-secondary">
                  <FaDownload /><span>Download CV</span>
                </button>
              </div>
              <div className="hero-stats">
                {stats.map(stat => (
                  <div key={stat.label} className="stat-item">
                    <div className="stat-icon">{stat.icon}</div>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <div className="code-window">
                <div className="window-header">
                  <div className="window-controls">
                    <span className="control close"></span>
                    <span className="control minimize"></span>
                    <span className="control maximize"></span>
                  </div>
                  <div className="window-title">portfolio.js</div>
                </div>
                <div className="code-content">
                  <div className="code-line">
                    <span className="keyword">const</span>
                    <span className="variable"> developer</span>
                    <span className="operator"> = </span>
                    <span className="string">"Hi, I'm"</span>
                  </div>
                  <div className="code-line">
                    <span className="keyword">const</span>
                    <span className="variable"> skills</span>
                    <span className="operator"> = </span>
                    <span className="bracket">[</span>
                  </div>
                  <div className="code-line indent"><span className="string">"React"</span><span className="comma">,</span></div>
                  <div className="code-line indent"><span className="string">"JavaScript"</span><span className="comma">,</span></div>
                  <div className="code-line indent"><span className="string">"Angular"</span><span className="comma">,</span></div>
                  <div className="code-line indent"><span className="string">"Html"</span><span className="comma">,</span></div>
                  <div className="code-line indent"><span className="string">"CSS"</span><span className="comma">,</span></div>
                  <div className="code-line indent"><span className="string">"PHP"</span></div>
                  <div className="code-line"><span className="bracket">]</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-indicator">
            <div className="scroll-line"></div>
            <div className="scroll-text">Scroll Down</div>
          </div>
        </section>

        <section id="about-me" className="content-section"><AboutMe /></section>
        <section id="project" className="content-section"><Projects /></section>
        <section id="experience" className="content-section"><Experience1 /></section>
        <section id="contact" className="content-section"><Contactinfo /></section>
      </div>
    </div>
  );
};

export default Navelement;