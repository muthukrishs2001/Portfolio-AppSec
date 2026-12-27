import React from "react";
import { appSecSkills, webBasicSkills } from "../data/portfolioData";
import { ShieldCheck, Code2 } from "lucide-react";

const SkillBrandIcon = ({ type, color }) => {
  switch (type) {
    case "bootstrap":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-white"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "12px" }}
        >
          B
        </span>
      );
    case "mongodb":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill={color}>
          <path d="M12 2C9.5 6.5 7 9.5 7 13.5C7 17.5 10 20 11.5 21V23H12.5V21C14 20 17 17.5 17 13.5C17 9.5 14.5 6.5 12 2Z" />
        </svg>
      );
    case "postman":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-circle text-white"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "10px" }}
        >
          PM
        </span>
      );
    case "burp":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-white"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "10px" }}
        >
          BS
        </span>
      );
    case "html":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-white"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "11px" }}
        >
          5
        </span>
      );
    case "css":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-white"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "11px" }}
        >
          3
        </span>
      );
    case "js":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-dark"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "11px" }}
        >
          JS
        </span>
      );
    case "linux":
      return (
        <span
          className="fw-bold d-inline-flex align-items-center justify-content-center rounded-2 text-dark"
          style={{ width: "22px", height: "22px", backgroundColor: color, fontSize: "11px" }}
        >
          $_
        </span>
      );
    case "owasp":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill={color}>
          <path d="M12 2L4 5V11C4 16.55 7.4 21.74 12 23C16.6 21.74 20 16.55 20 11V5L12 2Z" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-3 py-md-4 scroll-reveal">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="d-flex align-items-center gap-3 mb-3">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-4 text-white"
            style={{
              background: "linear-gradient(145deg, #ff6b6f, #f43f5e)",
              width: "40px",
              height: "40px",
              boxShadow: "0 6px 14px rgba(244, 63, 94, 0.3)",
            }}
          >
            <ShieldCheck size={20} />
          </span>
          <h3 className="h5 fw-bold text-uppercase mb-0" style={{ letterSpacing: "0.03em" }}>
            TECHNICAL SKILLS
          </h3>
        </div>

        <div className="row g-4">
          {/* Card 1: Application Security Skills */}
          <div className="col-12 col-lg-6">
            <div className="clay-card-coral p-4 h-100">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3 text-white"
                  style={{
                    backgroundColor: "var(--clay-coral)",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <ShieldCheck size={17} />
                </span>
                <h4 className="h6 fw-bold text-uppercase mb-0 font-mono-code">
                  Application Security Skills
                </h4>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {appSecSkills.map((skill) => (
                  <div key={skill.name} className="clay-skill-pill">
                    <SkillBrandIcon type={skill.iconType} color={skill.color} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Web Development & Tools */}
          <div className="col-12 col-lg-6">
            <div className="clay-card-teal p-4 h-100">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-3 text-white"
                  style={{
                    backgroundColor: "var(--clay-teal)",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <Code2 size={17} />
                </span>
                <h4 className="h6 fw-bold text-uppercase mb-0 font-mono-code">
                  Web Development &amp; Tools
                </h4>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {webBasicSkills.map((skill) => (
                  <div key={skill.name} className="clay-skill-pill">
                    <SkillBrandIcon type={skill.iconType} color={skill.color} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;