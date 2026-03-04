import React, { useEffect, useState, useRef, useCallback } from "react";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import WorkIcon from "@mui/icons-material/Work";
import EmailIcon from "@mui/icons-material/Email";
import { FaBars, FaTimes } from "react-icons/fa";
import BK2 from "../images/bk2.jpg";
import LogoImg from "../images/logo1.png";
import "./sidebar.css";
import Logos from "../images/logos.png";

const navItems = [
  { id: "home", path: "#home", label: "Home", icon: <HomeIcon /> },
  { id: "about-me", path: "#about-me", label: "About Me", icon: <PersonIcon /> },
  { id: "project", path: "#project", label: "Projects", icon: <WorkIcon /> },
  { id: "experience", path: "#experience", label: "Experience", icon: <WorkIcon /> },
  { id: "contact", path: "#contact", label: "Contact", icon: <EmailIcon /> },
];

const Sidebar = ({ theme = "dark", activeSection, toggleTheme, open: openProp, setOpen: setOpenProp }) => {
  const [isMobile, setIsMobile] = useState(false);
  // If not controlled by parent, maintain our own open state
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof openProp === 'boolean' ? openProp : internalOpen;
  const setOpen = setOpenProp || setInternalOpen;
  const ref = useRef(null);

  // Detect mobile
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = (e) => {
      setIsMobile(e.matches);
      // Set initial state: closed on mobile, open on desktop
      if (e.matches) {
        setOpen(false); // closed on mobile
      } else {
        setOpen(true); // open on desktop
      }
    };
    apply(mq);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [setOpen]);

  // No top menu title on mobile

  // ESC closes when mobile & open
  useEffect(() => {
    if (!(isMobile && open)) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobile, open]);

  // Lock body scroll when mobile & open
  useEffect(() => {
    if (isMobile && open) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = orig; };
    }
  }, [isMobile, open]);

  const handleToggle = useCallback(() => {
    setOpen(o => !o);
  }, []);

  const handleNavClick = (e, path) => {
    e.preventDefault();
    const el = document.querySelector(path);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", path);
    if (isMobile) setOpen(false);
  };

  const classes = [
    "sidebar",
    isMobile ? "mobile" : "desktop",
    open ? "open" : "closed",
    theme
  ].join(" ");

  return (
    <>
      {/* Mobile topbar with logo (left) and menu button (right) */}
      {isMobile && (
        <div className="mobile-topbar">
          <div className="mobile-topbar__logo">
            <img src={LogoImg} alt="Logo" onError={(e) => { e.currentTarget.src = Logos; e.currentTarget.onerror = null; }} />
          </div>
          <button className="mobile-topbar__menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(o => !o)}>
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      )}
      {isMobile && open && (
        <div className="sidebar-overlay" onClick={() => setOpen(false)} />
      )}

      <aside
        ref={ref}
        className={classes}
        aria-label="Site navigation"
        aria-expanded={open}
      >
        {/* Only show sidebar toggle button on desktop */}
        {!isMobile && (
          <div className="sidebar-header">
            <button
              type="button"
              className="sidebar-toggle-btn"
              aria-label={open ? "Collapse menu" : "Expand menu"}
              aria-expanded={open}
              onClick={handleToggle}
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        )}

        <div className="sidebar-scrollable">
          {open && (
            <>
              {/* Only show profile block on desktop */}
              {!isMobile && (
                <div className="profile-block">
                  <div className="profile-image-large">
                    <img src={BK2} alt="Profile" />
                  </div>
                  <h2 className="profile-name">ST</h2>
                  <span className="profile-status">Available for work</span>
                </div>
              )}
              <nav className="nav-links">
                {navItems.map((item, i) => (
                  <a
                    key={item.id}
                    href={item.path}
                    className={`nav-item${activeSection === item.id ? " active" : ""}`}
                    onClick={e => handleNavClick(e, item.path)}
                    style={{ animationDelay: `${i * 0.06}s` }}
                    aria-current={activeSection === item.id ? "page" : undefined}
                  >
                    <div className="nav-icon">{item.icon}</div>
                    <span className="nav-label">{item.label}</span>
                  </a>
                ))}
              </nav>
              <div className="sidebar-footer">
                <button
                  type="button"
                  className="theme-toggle-btn"
                  onClick={toggleTheme}
                >
                  {theme === "dark" ? "Light Theme" : "Dark Theme"}
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;