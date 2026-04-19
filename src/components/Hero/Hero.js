import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import "./Hero.css";

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero section">
      <div className="container hero-grid">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <h1 className="hero-title">
            Building scalable systems that solve real business problems
          </h1>

          <p className="hero-subtitle">
            Full Stack Developer experienced in delivering ERP, LMS, and CRM
            solutions used in real-world workflows.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => scrollToSection("projects")}
            >
              View Projects <ArrowRight size={18} />
            </button>

            <button
  className="btn-primary"
  onClick={() => scrollToSection("contact")}
>
  <Mail size={18} /> Contact Me
</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <div className="image-wrapper">
            <img
              src="/profile.jpeg"
              alt="Prem Gore"
              className="hero-img"  /* 🔥 VERY IMPORTANT */
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;