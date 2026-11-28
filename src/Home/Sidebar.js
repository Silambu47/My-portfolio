import React, { useEffect, useState, useRef, useCallback } from "react";
import profileImage from "../images/Profile_DP.png";
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { HiHome, HiUser, HiCode, HiBriefcase, HiMail } from "react-icons/hi";
import "./sidebar.css";

const navItems = [
  { id: "home", path: "#home", label: "Home", icon: <HiHome /> },
  { id: "about-me", path: "#about-me", label: "About", icon: <HiUser /> },
  { id: "project", path: "#project", label: "Projects", icon: <HiCode /> },
  { id: "experience", path: "#experience", label: "Experience", icon: <HiBriefcase /> },
  { id: "contact", path: "#contact", label: "Contact", icon: <HiMail /> },
];

const socialLinks = [
  { icon: <FaGithub color="#FFFFFF" />, href: "https://github.com/Silambutamizhl", label: "GitHub" },
  { icon: <FaLinkedin color="#0A66C2" />, href: "https://www.linkedin.com/in/silambukural/", label: "LinkedIn" },
  { icon: <FaInstagram color="#E4405F" />, href: "https://www.instagram.com/Silambutamizhi", label: "Instagram" },
  { icon: <SiGmail color="#EA4335" />, href: "mailto:silambukural13@gmail.com", label: "Email" },
];

const Sidebar = ({ activeSection, setActiveSection, open: openProp, setOpen: setOpenProp }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof openProp === "boolean" ? openProp : internalOpen;
  const setOpen = setOpenProp || setInternalOpen;
  const ref = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = (e) => {
      setIsMobile(e.matches);
      setOpen(!e.matches);
    };
    apply(mq);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [setOpen]);

  useEffect(() => {
    if (!(isMobile && open)) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobile, open, setOpen]);

  useEffect(() => {
    if (isMobile && open) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = orig; };
    }
  }, [isMobile, open]);

  const handleNavClick = useCallback((e, path) => {
    e.preventDefault();
    const el = document.querySelector(path);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", path);
    if (isMobile) setOpen(false);
  }, [isMobile, setOpen]);

  const classes = ["sidebar-v2", isMobile ? "mobile" : "desktop", open ? "open" : "closed"].join(" ");

  return (
    <>
      {isMobile && (
        <div className="mobile-topbar-v2">
          <span className="topbar-name">Silambarasan</span>
          <button className="topbar-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      )}

      {isMobile && open && <div className="sidebar-overlay-v2" onClick={() => setOpen(false)} />}

      <aside ref={ref} className={classes} aria-label="Navigation">
        <div className="sb-profile">
          <div className="sb-avatar">
            <img src={profileImage} alt="Silambarasan T" />
            <span className="sb-status-dot" />
          </div>
          <h2 className="sb-name">Silambarasan</h2>
          <span className="sb-role">Full Stack Developer</span>
        </div>

        <nav className="sb-nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className={`sb-nav-item${activeSection === item.id ? " active" : ""}`}
              onClick={(e) => handleNavClick(e, item.path)}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <span className="sb-nav-icon">{item.icon}</span>
              <span className="sb-nav-label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sb-footer">
          <div className="sb-socials">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} className="sb-social-link" target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
          <span className="sb-copyright">&copy; 2026 ST</span>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;