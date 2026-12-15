import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VaultPreloader from "./components/VaultPreloader/VaultPreloader";
import { HEIST_INTRO_OPEN_EVENT } from "./utils/heistEvents";
import HeistCanvas from "./components/HeistCanvas";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import DomainsSection from "./components/DomainsSection";
import RulesSection from "./components/RulesSection";
import TimelineSection from "./components/TimelineSection";
import PrizesSection from "./components/PrizesSection";
import ArchiveGallerySection from "./components/ArchiveGallerySection";
import SponsorsSection from "./components/SponsorsSection";
import FaqSection from "./components/FaqSection";
import RegistrationSection from "./components/RegistrationSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";
import Phase1RegistrationDrawer from "./components/Phase1RegistrationDrawer";
import { createRevealBatch, HEIST_MOTION } from "./utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const PRELOADER_SEEN_KEY = "nn2_preloader_seen";

function shouldShowPreloader() {
  if (typeof window === "undefined") return true;
  if (window.location.pathname === "/preloader") return true;
  return window.sessionStorage.getItem(PRELOADER_SEEN_KEY) !== "1";
}

export default function App() {
  const rootRef = useRef(null);
  const [introRunId, setIntroRunId] = useState(0);
  const [introVisible, setIntroVisible] = useState(shouldShowPreloader);
  const [regDrawerOpen, setRegDrawerOpen] = useState(false);
  const [preselectedDomain, setPreselectedDomain] = useState("");

  const openRegisterDrawer = useCallback((domainTitle = "") => {
    setPreselectedDomain(domainTitle || "");
    setRegDrawerOpen(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    if (typeof window !== "undefined" && window.location.pathname !== "/preloader") {
      window.sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
    }
    setIntroVisible(false);
  }, []);

  // Mark preloader as seen as soon as it mounts on '/' so reloading mid-animation won't replay it
  useEffect(() => {
    if (!introVisible) {
      window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));
    } else if (window.location.pathname !== "/preloader") {
      window.sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
    }
  }, [introVisible]);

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

  // Cohesive 60 FPS editorial reveals via shared GSAP defaults wrapped in gsap.context()
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      createRevealBatch({
        root,
        selector: ".js-reveal-header",
        y: HEIST_MOTION.yHeader,
        duration: HEIST_MOTION.headerDuration,
        stagger: HEIST_MOTION.headerStagger,
        start: HEIST_MOTION.scrollStart,
      });

      createRevealBatch({
        root,
        selector: ".js-reveal-card",
        y: HEIST_MOTION.yCard,
        duration: HEIST_MOTION.cardDuration,
        stagger: HEIST_MOTION.stagger,
        start: HEIST_MOTION.scrollStart,
      });
    }, root);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#070709] text-[#F8FAFC] flex flex-col">
      <HeistCanvas />
      <div className="cinematic-film-grain" aria-hidden="true" />
      <div className="cinematic-vignette" aria-hidden="true" />
      {introVisible && (
        <VaultPreloader key={introRunId} onComplete={handleIntroComplete} />
      )}
      <Navbar />
      <main id="hero-reveal-wrapper" className="relative z-[10] flex-1">
        <div className="studio-grid-shell relative">
          <div className="studio-grid-lines" aria-hidden="true" />
          <div className="relative z-[1]">
            <HeroSection />
            <AboutSection />
            <DomainsSection onOpenRegister={openRegisterDrawer} />
          </div>
        </div>
        <RulesSection onOpenRegister={openRegisterDrawer} />
        <TimelineSection />
        <PrizesSection />
        <ArchiveGallerySection />
        <SponsorsSection />
        <FaqSection />
        <RegistrationSection />
        <ContactSection />
      </main>
      <FooterSection />
      <Phase1RegistrationDrawer
        isOpen={regDrawerOpen}
        onClose={() => setRegDrawerOpen(false)}
        preselectedDomain={preselectedDomain}
      />
    </div>
  );
}
