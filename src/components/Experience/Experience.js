import { useState } from "react";
import { Briefcase } from "lucide-react";
import "./Experience.css";

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const experiences = [
    {
      title: "Freelance Full Stack Developer",
      tag: "Freelance",
      date: "2022 - Present",
      desc: "Developed end-to-end business management solutions including ERP, CRM, and LMS platforms for various clients"
    },
    {
      title: "Full Stack Developer Intern",
      company: "Cipheren Technology",
      tag: "Internship",
      date: "2021 - 2022",
      desc: "Contributed to enterprise application development, focusing on scalable architecture and efficient workflows"
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>

        <div className="experience-container">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`experience-card ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="exp-header">
                <Briefcase size={20} className="exp-icon" />
                <h3>{exp.title}</h3>
              </div>

              {exp.company && (
                <span className="company">{exp.company}</span>
              )}

              <div className="meta">
                <span className="tag">{exp.tag}</span>
                <span className="date">{exp.date}</span>
              </div>

              <p>{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}