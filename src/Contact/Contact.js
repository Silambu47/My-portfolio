import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhone, FaPaperPlane, FaUser } from "react-icons/fa";

const Contactinfo = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    setIsVisible(true);
    // Initialize EmailJS
    emailjs.init("WywEyt1PfPkzRE8qm");
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (formErrors[e.target.name]) {
      setFormErrors({
        ...formErrors,
        [e.target.name]: "",
      });
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: "Silambu",
      to_email: "silambukural13@gmail.com",
    };

    emailjs
      .send(
        "service_rmvjah9",
        "template_mdd9kxu",
        templateParams,
        "WywEyt1PfPkzRE8qm"
      )
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        setPopupMessage(
          "🎉 Thank you for reaching out! I'll get back to you within 24 hours."
        );
        setPopupType("success");
        setShowPopup(true);
        setFormData({
          name: "",
          email: "",
          message: "",
        });
        setFormErrors({});
      })
      .catch((err) => {
        console.error("FAILED...", err);
        setPopupMessage(
          "❌ Oops! Something went wrong. Please try again or contact me directly at silambukural13@gmail.com"
        );
        setPopupType("error");
        setShowPopup(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className={`contact ${isVisible ? 'fade-in' : ''}`}>
      {/* Background with overlay */}
      <div className="contact-background">
        <div className="background-overlay"></div>
      </div>

      <div className="contact-container">
        {/* Main Title */}
        <div className="contact-header">
          <h1 className="main-title">SYNC PORTAL</h1>
        </div>

        <div className="contact-content">
          {/* Left Section - Contact Form */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2 className="form-title">GET IN TOUCH</h2>
              
              <form className="contact-form" onSubmit={sendEmail}>
                <div className="form-group">
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Username"
                      className={formErrors.name ? 'error' : ''}
                    />
                  </div>
                  {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                </div>

                <div className="form-group">
                  <div className="input-wrapper">
                    <FaEnvelope className="input-icon" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Youremail@email.com"
                      className={formErrors.email ? 'error' : ''}
                    />
                  </div>
                  {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                </div>

                <div className="form-group">
                  <div className="textarea-wrapper">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows="6"
                      className={formErrors.message ? 'error' : ''}
                    />
                  </div>
                  {formErrors.message && <span className="error-message">{formErrors.message}</span>}
                </div>

                <button
                  type="submit"
                  className={`submit-btn ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="spinner"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="btn-icon" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Section - Location & Social */}
          <div className="contact-info-section">
            {/* Location Card */}
            <div className="location-card">
              <div className="location-header">
                <h3>LOCATE US</h3>
              </div>
              
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.56865693654!2d80.07373311858407!3d13.08267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Chennai Location Map"
                ></iframe>
              </div>

              <div className="location-details">
                <div className="location-info">
                  <p className="address">CHENNAI, TAMIL NADU</p>
                  <p className="address-detail">INDIA</p>
                  <p className="phone">+91 XXX XXX XXXX</p>
                  <p className="email">silambukural13@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="social-section">
              <h3 className="social-title">CATCH ON SOCIAL</h3>
              <div className="social-links">
                <a href="#" className="social-icon facebook">
                  <span>f</span>
                </a>
                <a href="#" className="social-icon twitter">
                  <FaTwitter />
                </a>
                <a href="#" className="social-icon dribbble">
                  <span>●</span>
                </a>
                <a href="#" className="social-icon linkedin">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="contact-footer">
          <p>© 2025 Contact Approach Form . All rights reserved | Design by <span className="highlight">Silambarasan</span></p>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className={`popup-content ${popupType}`} onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <div className={`popup-icon ${popupType}`}>
                {popupType === 'success' ? '✓' : '✕'}
              </div>
            </div>
            <div className="popup-body">
              <h3>{popupType === 'success' ? 'Message Sent Successfully!' : 'Oops! Something went wrong'}</h3>
              <p>{popupMessage}</p>
            </div>
            <div className="popup-footer">
              <button onClick={closePopup} className="popup-btn">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contactinfo;