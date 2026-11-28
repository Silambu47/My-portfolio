import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa";

const Contactinfo = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    emailjs.init("kIjok76CBsb4t9sXS");
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Email is invalid";
    if (!formData.message.trim()) errors.message = "Message is required";
    else if (formData.message.trim().length < 10) errors.message = "Message must be at least 10 characters";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: "New message from " + formData.name,
      time: new Date().toLocaleString(),
      to_email: "silambukural13@gmail.com"
    };

    emailjs
      .send("service_c7s01xg", "template_ey1f4zh", templateParams, "kIjok76CBsb4t9sXS")
      .then(() => {
        setPopupMessage("Thank you for reaching out! I'll get back to you within 24 hours.");
        setPopupType("success");
        setShowPopup(true);
        setFormData({ name: "", email: "", message: "" });
        setFormErrors({});
        
        // Auto close popup after 3 seconds
        setTimeout(() => {
          setShowPopup(false);
        }, 3000);
      })
      .catch(() => {
        setPopupMessage("Something went wrong. Please try again or email me directly.");
        setPopupType("error");
        setShowPopup(true);
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <section className="ct-section">
      <div className="ct-container">
        {/* Section Header */}
        <div className="ct-header">
          <span className="ct-badge">Contact</span>
          <h2 className="ct-title">
            Let's <span className="ct-gradient-text">Connect</span>
          </h2>
          <p className="ct-subtitle">
            Have a project in mind or want to collaborate? Drop me a message.
          </p>
        </div>

        <div className="ct-grid">
          {/* Left — Form */}
          <div className="ct-form-card">
            <form className="ct-form" onSubmit={sendEmail}>
              <div className="ct-field">
                <label className="ct-label">Your Name</label>
                <div className="ct-input-wrap">
                  <FaUser className="ct-input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={formErrors.name ? "ct-input ct-input-error" : "ct-input"}
                  />
                </div>
                {formErrors.name && <span className="ct-error">{formErrors.name}</span>}
              </div>

              <div className="ct-field">
                <label className="ct-label">Email Address</label>
                <div className="ct-input-wrap">
                  <FaEnvelope className="ct-input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={formErrors.email ? "ct-input ct-input-error" : "ct-input"}
                  />
                </div>
                {formErrors.email && <span className="ct-error">{formErrors.email}</span>}
              </div>

              <div className="ct-field">
                <label className="ct-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  className={formErrors.message ? "ct-textarea ct-input-error" : "ct-textarea"}
                />
                {formErrors.message && <span className="ct-error">{formErrors.message}</span>}
              </div>

              <button
                type="submit"
                className={`ct-submit ${isLoading ? "ct-submit-loading" : ""}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="ct-spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right — Info Cards */}
          <div className="ct-info">
            {/* Map */}
            <div className="ct-map-card">
              <div className="ct-map-header">
                <FaMapMarkerAlt />
                <span>Location</span>
              </div>
              <div className="ct-map-wrap">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d80.2083087!3d12.9771019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d9260bc6d35%3A0x3d2fdd35036385bb!2sSterling%20Sri%20Vedasri%20Apartments!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                  width="100%"
                  height="180"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Chennai Location"
                />
              </div>
              <p className="ct-map-label">Chennai, Tamil Nadu, India</p>
            </div>

            <div className="ct-info-card">
              <div className="ct-info-icon">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="ct-info-title">Email</h4>
                <a href="mailto:silambukural13@gmail.com" className="ct-info-link">
                  silambukural13@gmail.com
                </a>
              </div>
            </div>

            <div className="ct-info-card">
              <div className="ct-info-icon">
                <FaWhatsapp color="#25D366" />
              </div>
              <div>
                <h4 className="ct-info-title">WhatsApp</h4>
                <a
                  href="https://wa.me/919751782017"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-info-link"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="ct-info-card">
              <div className="ct-info-icon">
                <FaLinkedin color="#0A66C2" />
              </div>
              <div>
                <h4 className="ct-info-title">LinkedIn</h4>
                <a
                  href="https://www.linkedin.com/in/silambukural/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-info-link"
                >
                  View profile
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="ct-popup-overlay" onClick={() => setShowPopup(false)}>
          <div className={`ct-popup ${popupType}`} onClick={(e) => e.stopPropagation()}>
            <div className={`ct-popup-icon ${popupType}`}>
              {popupType === "success" ? "✓" : "✕"}
            </div>
            <h3 className="ct-popup-title">
              {popupType === "success" ? "Message Sent!" : "Something Went Wrong"}
            </h3>
            <p className="ct-popup-text">{popupMessage}</p>
            <button onClick={() => setShowPopup(false)} className="ct-popup-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contactinfo;