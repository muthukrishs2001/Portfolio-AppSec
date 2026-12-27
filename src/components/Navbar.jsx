import React from "react";
import { Sun, Moon } from "lucide-react";

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="navbar navbar-expand-md sticky-top clay-navbar py-3">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="clay-nav-shell w-100 d-flex flex-wrap align-items-center justify-content-between">
          {/* Brand */}
          <a href="#home" className="clay-brand font-mono-code">
            &lt;MUTHU.SEC/&gt;
          </a>

          {/* Right Controls: Open to Work + Light/Dark Toggle + Mobile Menu */}
          <div className="d-flex align-items-center gap-2 order-md-3">
            <span className="clay-status-badge d-none d-sm-inline-flex align-items-center gap-1">
              <span
                className="rounded-circle d-inline-block"
                style={{ width: "8px", height: "8px", backgroundColor: "#10b981" }}
              ></span>
              OPEN TO WORK
            </span>

            <button
              onClick={toggleTheme}
              className="clay-icon-btn"
              aria-label="Toggle Light and Dark Mode"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} style={{ color: "#fbbf24" }} />
              )}
            </button>

            <button
              className="clay-icon-btn d-md-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNav"
              aria-controls="mainNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span style={{ fontSize: "1.1rem", fontWeight: 800 }}>☰</span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="collapse navbar-collapse justify-content-center order-md-2" id="mainNav">
            <ul className="navbar-nav gap-1 gap-md-2 text-center pt-3 pt-md-0">
              <li className="nav-item">
                <a className="nav-link clay-nav-link" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link clay-nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link clay-nav-link" href="#skills">
                  Skills
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link clay-nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;