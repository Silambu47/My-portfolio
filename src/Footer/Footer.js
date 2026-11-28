import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const footerLinks = [
  { icon: <FaGithub color="#FFFFFF" />, href: "https://github.com/Silambutamizhl", label: "GitHub" },
  { icon: <FaLinkedin color="#0A66C2" />, href: "https://www.linkedin.com/in/silambukural/", label: "LinkedIn" },
  { icon: <FaInstagram color="#E4405F" />, href: "https://www.instagram.com/Silambutamizhi", label: "Instagram" },
  { icon: <SiGmail color="#EA4335" />, href: "mailto:silambukural13@gmail.com", label: "Email" },
];

const Footer = () => (
  <footer className="footer-v2">
    <div className="footer-inner">
      <div className="footer-socials">
        {footerLinks.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className="footer-social-link">
            {l.icon}
          </a>
        ))}
      </div>
      <p className="footer-copy">
        Built with <FaHeart className="footer-heart" /> by Silambarasan &middot; 2026
      </p>
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Silambarasan. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
