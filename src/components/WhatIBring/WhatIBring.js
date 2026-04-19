import React from "react";
import { CheckCircle2 } from "lucide-react";
import "./WhatIBring.css";

const strengths = [
  "Ability to build complete applications independently",
  "Experience solving real business problems",
  "Strong backend and system design thinking",
  "Focus on scalability and performance",
  "Practical understanding of workflows and automation",
];

const WhatIBring = () => {
  return (
    <section id="what-i-bring" className="section">
      <div className="container">

        <h2 className="section-title">What I Bring</h2>

        <div className="strengths-grid">
          {strengths.map((item, index) => (
            <div className="card strength-card" key={index}>
              <CheckCircle2 size={20} className="icon" />
              <p>{item}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatIBring;