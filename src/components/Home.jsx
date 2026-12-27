import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { profileData } from "../data/portfolioData";
import { ArrowRight, ShieldCheck, Bug, Globe, Layers } from "lucide-react";

const Home = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".home-animate", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".clay-float-badge", {
        y: -8,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: "sine.inOut",
      });
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={homeRef} className="pt-3 pt-md-4 pb-4">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="row align-items-center g-4">
          {/* Left Column */}
          <div className="col-12 col-md-7 text-center text-md-start">
            <div className="mb-3 home-animate">
              <span className="clay-role-pill font-mono-code">{profileData.tagline}</span>
            </div>

            <h1 className="clay-hero-title home-animate mb-2">
              MUTHU
              <br />
              KRISHNAN
            </h1>

            <h2
              className="h5 fw-bold text-uppercase mb-3 home-animate"
              style={{ color: "var(--clay-teal)", letterSpacing: "0.03em" }}
            >
              {profileData.role}
            </h2>

            <p
              className="mb-4 home-animate mx-auto mx-md-0"
              style={{ maxWidth: "510px", color: "var(--text-muted)", lineHeight: 1.65 }}
            >
              Securing web applications and REST APIs through HTTP traffic inspection,
              OWASP Top 10 vulnerability testing, and clean code remediation.
            </p>

            {/* Clean CTAs (Get in Touch + Explore Skills) */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-start home-animate">
              <a href="#contact" className="btn-clay-coral">
                Get in Touch <ArrowRight size={18} />
              </a>
              <a href="#skills" className="btn-clay-neutral">
                <Layers size={18} /> View AppSec Skills
              </a>
            </div>
          </div>

          {/* Right Column: Profile Cutout + 3D Clay Badges */}
          <div className="col-12 col-md-5 home-animate">
            <div className="clay-profile-stage">
              <div
                className="clay-float-badge badge-clay-amber"
                style={{ top: "14%", left: "-4%" }}
              >
                <Bug size={15} /> Burp Suite
              </div>

              <div
                className="clay-float-badge badge-clay-mint"
                style={{ top: "45%", right: "-4%" }}
              >
                <ShieldCheck size={15} /> OWASP Top 10
              </div>

              <div
                className="clay-float-badge badge-clay-rose"
                style={{ bottom: "12%", left: "-2%" }}
              >
                <Globe size={15} /> Web VAPT
              </div>

              <img
                src={`${import.meta.env.BASE_URL}images/profile.png`}
                alt="Muthu Krishnan Application Security Engineer"
                className="clay-profile-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;