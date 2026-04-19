import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="section about">
      <div className="container">

        {/* TITLE */}
        <h2 className="section-title">About Me</h2>

        {/* TAGLINE */}
        <p className="about-tagline">
          Building scalable systems that solve real business problems.
        </p>

        {/* CONTENT CARD */}
        <div className="about-content">

          <p className="about-text">
            I am a Full Stack Developer focused on building scalable,
            high-performance web applications that solve real-world
            business problems. I specialize in designing and developing
            complete software solutions—from intuitive frontend interfaces
            to robust backend systems.
          </p>

          <p className="about-text">
            With hands-on experience in ERP, CRM, and LMS platforms,
            I translate complex requirements into efficient,
            production-ready systems using clean architecture and
            performance-focused design.
          </p>

          <p className="about-text">
            I build high-level platforms that are reliable, scalable,
            and aligned with business goals—ensuring long-term impact
            and usability.
          </p>

        </div>

      </div>
    </section>
  );
};

export default About;