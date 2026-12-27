import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import DinoFooter from "./components/DinoFooter";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [theme, setTheme] = useState("light");
  const appRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".scroll-reveal").forEach((section) => {
        gsap.from(section, {
          y: 36,
          scale: 0.98,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow-1">
        <Home />
        <About />
        <Skills />
        <Contact />
      </main>
      <DinoFooter />
    </div>
  );
}

export default App;