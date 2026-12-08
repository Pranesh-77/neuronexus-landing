import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VaultIntroPreloader from "./components/VaultIntroPreloader";
import HeistCanvas from "./components/HeistCanvas";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import DomainsSection from "./components/DomainsSection";
import RulesSection from "./components/RulesSection";
import TimelineSection from "./components/TimelineSection";
import PrizesSection from "./components/PrizesSection";
import SponsorsSection from "./components/SponsorsSection";
import FaqSection from "./components/FaqSection";
import RegistrationSection from "./components/RegistrationSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [introRunId, setIntroRunId] = useState(0);
  const [introVisible, setIntroVisible] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const touchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;

    if (reducedMotion || touchDevice) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
      duration: 1.05,
      anchors: true,
    });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const tickLenis = (time) => lenis.raf(time * 1000);

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(tickLenis);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tickLenis);
      lenis.off("scroll", updateScrollTrigger);
      lenis.destroy();
    };
  }, []);

  // Expose window.replayHeistPreloader() for instant testing & replay
  useEffect(() => {
    window.replayHeistPreloader = () => {
      setIntroVisible(true);
      setIntroRunId((id) => id + 1);
    };
    return () => {
      delete window.replayHeistPreloader;
    };
  }, []);

  // Lightweight, 60 FPS IntersectionObserver section/card reveals (GPU transform + opacity, triggers once)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const targets = root.querySelectorAll(".js-reveal-header, .js-reveal-card");
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "140px 0px",
        threshold: 0.05,
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#070709] text-[#F8FAFC] flex flex-col">
      <HeistCanvas />
      <div className="cinematic-film-grain" aria-hidden="true" />
      <div className="cinematic-vignette" aria-hidden="true" />
      {introVisible && (
        <VaultIntroPreloader key={introRunId} onComplete={handleIntroComplete} />
      )}
      <Navbar />
      <main className="relative z-[10] flex-1">
        <div className="studio-grid-shell relative">
          <div className="studio-grid-lines" aria-hidden="true" />
          <div className="relative z-[1]">
            <HeroSection />
            <AboutSection />
            <DomainsSection />
          </div>
        </div>
        <RulesSection />
        <TimelineSection />
        <PrizesSection />
        <SponsorsSection />
        <FaqSection />
        <RegistrationSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
