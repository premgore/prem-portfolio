import React, { useEffect } from "react";

import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Projects from "../components/Projects/Projects";
import WhatIBring from "../components/WhatIBring/WhatIBring";
import Experience from "../components/Experience/Experience";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

import "../styles/Portfolio.css";

const Portfolio = () => {
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />

     <main>
  <section id="hero" className="fade-in-section">
  <Hero />
</section>

<section id="about" className="fade-in-section">
  <About />
</section>

<section id="projects" className="fade-in-section">
  <Projects />
</section>

<section id="whatibring" className="fade-in-section">
  <WhatIBring />
</section>

<section id="experience" className="fade-in-section">
  <Experience />
</section>

<section id="contact" className="fade-in-section">
  <Contact />
</section>
</main>

      <Footer />
    </>
  );
};

export default Portfolio;