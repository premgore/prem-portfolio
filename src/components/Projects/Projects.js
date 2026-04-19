import React from "react";
import { ExternalLink } from "lucide-react";
import "./Projects.css";

const projectsData = [
  {
    id: 1,
    title: "ERP System",
    subtitle: "Business Management Platform",
    image: "/erp.jpeg", // ✅ lowercase
    problem:
      "Businesses struggled with managing accounts, billing, inventory, and GST calculations across multiple systems, leading to errors and inefficient operations.",
    solution:
      "Built an integrated ERP system that centralizes accounting, automates billing, manages inventory, and handles GST calculations seamlessly in one platform.",
    impact:
      "Reduced manual errors, improved operational efficiency, and streamlined overall business processes.",
  },
  {
    id: 2,
    title: "LMS Platform",
    subtitle: "Admin Dashboard",
    image: "/admin.jpeg",
    problem:
      "Managing platform operations, user data, and system workflows lacked a centralized interface, making monitoring and control inefficient.",
    solution:
      "Developed a comprehensive admin dashboard to manage users, monitor system activities, and control platform operations through a single, intuitive interface.",
    impact:
      "Improved operational visibility, streamlined management tasks, and enhanced overall system control.",
  },
  {
    id: 3,
    title: "CRM System",
    subtitle: "Mall Management",
    image: "/mallcrm.jpeg",
    problem:
      "Managing tenants, lease details, maintenance requests, and communication was inefficient and lacked a centralized system.",
    solution:
      "Developed a CRM system to manage tenant information, track maintenance requests, and streamline communication through a single platform.",
    impact:
      "Improved coordination, reduced manual work, and enhanced overall management efficiency.",
  },
  {
    id: 4,
    title: "CRM System",
    subtitle: "Car Service Company",
    image: "/carcrm.jpeg",
    problem:
      "Managing service schedules, customer reminders, technician allocation, and salary tracking was inefficient and often led to missed appointments and poor coordination.",
    solution:
      "Developed a centralized CRM system that automates service scheduling, sends timely customer reminders, manages technician assignments, and tracks salary based on work hours.",
    impact:
      "Improved operational efficiency, reduced missed services, and streamlined workforce management.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">

        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <div className="project-card" key={project.id}>

              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="overlay">
                  <ExternalLink size={20} />
                </div>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <span className="subtitle">{project.subtitle}</span>

                <div className="project-details">
                  <p><strong>Problem:</strong> {project.problem}</p>
                  <p><strong>Solution:</strong> {project.solution}</p>
                  <p><strong>Impact:</strong> {project.impact}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;