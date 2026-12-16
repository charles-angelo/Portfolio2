"use client";

import { useEffect, useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import MovingLinesBackground from "@/components/MovingLinesBackground";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

interface ClassicPortfolioProps {
  onEnterPixelRoom: () => void;
}

export default function ClassicPortfolio({ onEnterPixelRoom }: ClassicPortfolioProps) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 200;
      const sections = document.querySelectorAll("header[id], section[id], footer[id]");

      let current = sections[0]?.id || "home";
      sections.forEach((sec) => {
        if ((sec as HTMLElement).offsetTop <= scrollY) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SmoothScroll>
      <MovingLinesBackground />
      <Navbar activeSection={activeSection} />

      {/* Return to 2D Pixel Art Room Button */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50">
        <button
          type="button"
          onClick={onEnterPixelRoom}
          className="group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-900/90 dark:bg-[#162a31]/95 text-white border border-secondary/40 shadow-xl backdrop-blur-md hover:border-secondary hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
          aria-label="Switch to 2D Pixel Art Room view"
        >
          <span
            className="inline-block w-2.5 h-2.5 bg-secondary animate-pulse"
            aria-hidden="true"
          />
          <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-wider uppercase">
            Pixel Room
          </span>
        </button>
      </div>

      <main className="relative z-10 overflow-x-hidden">
        <Hero />
        <Summary />
        <Skills />
        <Experience />
        <Projects />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
