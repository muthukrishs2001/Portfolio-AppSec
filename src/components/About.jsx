import React from "react";
import { Terminal } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-3 py-md-4 scroll-reveal">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="clay-card-teal p-4 p-md-5">
          <div className="d-flex align-items-center gap-3 mb-3">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-4 text-white"
              style={{
                background: "linear-gradient(145deg, #14b8a6, #0d9488)",
                width: "40px",
                height: "40px",
                boxShadow: "0 6px 14px rgba(13, 148, 136, 0.3)",
              }}
            >
              <Terminal size={20} />
            </span>
            <h3 className="h5 fw-bold text-uppercase mb-0" style={{ letterSpacing: "0.03em" }}>
              ABOUT ME
            </h3>
          </div>

          <p className="mb-0" style={{ lineHeight: 1.75, fontSize: "0.98rem" }}>
            Aspiring <strong>Application Security Engineer</strong> with web development
            foundations (<strong>HTML, CSS, JS, Bootstrap 5, MongoDB</strong>) and a strong
            focus on security testing. Actively practicing HTTP/HTTPS request interception
            with <strong>Burp Suite</strong>, REST API testing with <strong>Postman</strong>,
            and mitigating <strong>OWASP Top 10</strong> vulnerabilities — hardworking
            fresher ready to hunt bugs and secure modern web applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;