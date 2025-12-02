"use client";
import { useEffect, useRef, useState } from "react";

import LeftNav from "@/components/LeftNav";
import { DimOverlay } from "@/components/DimOverlay";

import Home from "@/components/Home";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import ContactSection from "@/components/Contact";
import Fireflies from "@/components/FireFlies";

export default function Page() {
  const [ready, setReady] = useState(false);

  const sections = ["home", "about", "education", "experience", "projects", "contact"];

  const refs = sections.reduce((acc: any, sec) => {
    acc[sec] = useRef<HTMLDivElement>(null);
    return acc;
  }, {});

  const [activeSection, setActiveSection] = useState<string>("home");

  // Delay sebelum IntersectionObserver aktif
  useEffect(() => {
    const timeout = setTimeout(() => {
      setReady(true);
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  // Force scroll ke atas saat refresh
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const scrollTo = (id: string) => {
    const target = refs[id];
    if (target?.current) {
      target.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // IntersectionObserver — hanya berjalan saat ready === true
  useEffect(() => {
    if (!ready) return; // ⬅ FIX PENTING

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((sec) => {
      if (refs[sec].current) observer.observe(refs[sec].current);
    });

    return () => observer.disconnect();
  }, [ready]); // ⬅ hanya aktif setelah layout stabil

  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <Fireflies />

      {activeSection !== "home" && (
        <LeftNav
          sections={["Home", "About", "Education", "Experience", "Projects", "Contact"]}
          active={activeSection}
          scrollTo={(label: string) => scrollTo(label.toLowerCase())}
        />
      )}

      <DimOverlay active={activeSection === "home"} />

      <section id="home" ref={refs.home} className="min-h-screen">
        <Home isActive={activeSection === "home"} />
      </section>

      <section id="about" ref={refs.about} className="min-h-screen">
        <About />
      </section>

      <section id="education" ref={refs.education} className="min-h-screen">
        <Education />
      </section>

      <section id="experience" ref={refs.experience} className="min-h-screen">
        <Experience />
      </section>

      <section id="projects" ref={refs.projects} className="min-h-screen">
        <Projects />
      </section>

      <section id="contact" ref={refs.contact} className="min-h-screen">
        <ContactSection />
      </section>
    </main>
  );
}