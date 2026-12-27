import React, { useState } from "react";
import { profileData } from "../data/portfolioData";
import { Shield, Send, Mail, Copy, Check, CheckCircle2 } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profileData.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New AppSec Portfolio Message from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        window.location.href = `mailto:${profileData.email}?subject=Portfolio%20Message%20from%20${encodeURIComponent(
          formData.name
        )}&body=${encodeURIComponent(formData.message)}`;
        setStatus("idle");
      }
    } catch {
      window.location.href = `mailto:${profileData.email}?subject=Portfolio%20Message%20from%20${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message)}`;
      setStatus("idle");
    }
  };

  return (
    <section id="contact" className="py-3 py-md-4 scroll-reveal">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="clay-card clay-card-hover p-4 p-md-5">
          {/* Header */}
          <div className="d-flex align-items-center gap-3 mb-1">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-4 text-white"
              style={{
                background: "linear-gradient(145deg, #14b8a6, #0d9488)",
                width: "40px",
                height: "40px",
                boxShadow: "0 6px 14px rgba(13, 148, 136, 0.3)",
              }}
            >
              <Shield size={20} />
            </span>
            <h3 className="h5 fw-bold text-uppercase mb-0">SECURE CONNECT</h3>
          </div>
          <p className="small mb-4" style={{ color: "var(--text-muted)" }}>
            Let&apos;s collaborate or discuss AppSec fresher opportunities! Send a message directly to my inbox:
          </p>

          {status === "sent" ? (
            <div
              className="p-4 rounded-4 text-center mb-4"
              style={{
                backgroundColor: "var(--clay-teal-soft)",
                boxShadow: "var(--clay-shadow-sm)",
              }}
            >
              <CheckCircle2 size={38} style={{ color: "var(--clay-teal)" }} className="mb-2" />
              <h4 className="h6 fw-bold mb-1">Message Sent Successfully!</h4>
              <p className="small mb-3" style={{ color: "var(--text-muted)" }}>
                Thank you for reaching out. Muthu Krishnan will reply to your email soon.
              </p>
              <button onClick={() => setStatus("idle")} className="btn-clay-teal btn-sm">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mb-4">
              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="form-control clay-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    className="form-control clay-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    rows="3"
                    required
                    placeholder="Write your message or interview inquiry..."
                    className="form-control clay-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-clay-coral w-100"
              >
                {status === "sending" ? "Sending Message..." : "Send Message"}
                <Send size={16} />
              </button>
            </form>
          )}

          {/* Direct Links Row: Email + GitHub + LinkedIn */}
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 pt-3 border-top border-secondary-subtle">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-clay-neutral py-2 px-3 small"
              title="Copy Email Address"
            >
              <Mail size={16} style={{ color: "var(--clay-coral)" }} />
              <span>{profileData.email}</span>
              {copied ? (
                <Check size={15} className="text-success" />
              ) : (
                <Copy size={14} style={{ color: "var(--text-muted)" }} />
              )}
            </button>

            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="btn-clay-neutral py-2 px-3 small"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-clay-neutral py-2 px-3 small"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;