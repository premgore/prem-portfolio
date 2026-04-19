import React from "react";
import { Mail, Linkedin, Github, Phone } from "lucide-react"; // ✅ added Phone
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-wrapper">

        <h2 className="section-title center">Get In Touch</h2>

        <p className="contact-subtitle">
          Let's discuss how I can help solve your business challenges
        </p>

        {/* CONTACT CARDS */}
        <div className="contact-links">

          {/* EMAIL */}
          <a href="mailto:premgore063@gmail.com" className="contact-card">
            <Mail size={20} />
            <span>premgore063@gmail.com</span>
          </a>

          {/* PHONE ✅ NEW */}
          <a href="tel:7666760842" className="contact-card">
            <Phone size={20} />
            <span>+91 76667 60842</span>
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/prem-gore-411294297/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <Linkedin size={20} />
            <span>View LinkedIn Profile</span>
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <Github size={20} />
            <span>GitHub Profile</span>
          </a>

        </div>

        {/* BUTTON */}
        <a
          href="mailto:premgore063@gmail.com"
          className="btn-primary contact-btn"
        >
          Send Email
        </a>

      </div>
    </section>
  );
};

export default Contact;