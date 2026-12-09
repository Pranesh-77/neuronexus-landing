import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Trophy, Users } from "lucide-react";
import { eventData } from "../data/eventData";
import { OrigamiBirdSVG } from "./HeistCharacters";
import ProfessorModel3D from "./ProfessorModel3D";
import { animateRevealStagger, HEIST_MOTION } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const STAT_ICONS = {
  clock: Clock,
  users: Users,
  mapPin: MapPin,
  trophy: Trophy,
};

function getWordTone(word) {
  if (/know-i|vault/i.test(word)) return "about-word-gold";
  if (/hackathon|heist|crew|sprint/i.test(word)) return "about-word-red";
  return "";
}

function formatInteger(value) {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
}

export default function AboutSection() {
  const { about, eventMeta } = eventData;
  const sectionRef = useRef(null);
  const missionRef = useRef(null);
  const telemetryRef = useRef(null);
  const metricValueRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const words = section.querySelectorAll(".about-word-ink");
    const metricNodes = metricValueRefs.current.filter(Boolean);
    const latitude = eventMeta.vaultCoordinates.split("·")[0].trim();

    if (reduced) {
      gsap.set(words, { opacity: 1 });
      metricNodes.forEach((node) => {
        node.textContent = node.dataset.finalValue;
      });
      return undefined;
    }

    const context = gsap.context(() => {
      const headerItems = section.querySelectorAll("header > *");
      animateRevealStagger({
        targets: headerItems,
        trigger: section,
        y: HEIST_MOTION.yHeader,
        duration: HEIST_MOTION.headerDuration,
        stagger: HEIST_MOTION.headerStagger,
        start: "top 82%",
      });

      const briefNotes = section.querySelectorAll(".about-brief-note");
      animateRevealStagger({
        targets: briefNotes,
        trigger: briefNotes[0] || section,
        y: HEIST_MOTION.yCard,
        duration: HEIST_MOTION.cardDuration,
        stagger: HEIST_MOTION.stagger,
        start: HEIST_MOTION.scrollStart,
      });

      gsap.fromTo(
        words,
        { opacity: 0 },
        {
          opacity: 1,
          stagger: 0.028,
          ease: "none",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 78%",
            end: "bottom 48%",
            scrub: 0.7,
          },
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (!telemetryRef.current) return;
          const depth = String(Math.round(self.progress * 100)).padStart(2, "0");
          telemetryRef.current.textContent =
            `LAT ${latitude} // VAULT_DEPTH ${depth}%`;
        },
      });

      metricNodes.forEach((node, index) => {
        const finalValue = node.dataset.finalValue;
        const match = finalValue.match(/^([^\d]*)([\d,]+)(.*)$/);
        if (!match) return;

        const [, prefix, rawNumber, suffix] = match;
        const target = Number(rawNumber.replace(/,/g, ""));
        const counter = { value: 0 };

        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              value: target,
              duration: 1.15,
              delay: index * 0.08,
              ease: "power2.out",
              onUpdate: () => {
                node.textContent =
                  `${prefix}${formatInteger(counter.value)}${suffix}`;
              },
              onComplete: () => {
                node.textContent = finalValue;
              },
            });
          },
        });
      });
    }, section);

    return () => context.revert();
  }, [eventMeta.vaultCoordinates]);

  const words = about.lead.split(/(\s+)/);
  const latitude = eventMeta.vaultCoordinates.split("·")[0].trim();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-white/10 bg-[#070709]/65"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <header className="mb-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F59E0B] sm:text-xs">
                {about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-4 max-w-3xl font-display text-4xl uppercase leading-[0.98] tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl lg:text-6xl"
              >
                {about.heading}
              </h2>
            </header>

            <div ref={missionRef} className="about-mission-copy">
              <p>
                <span className="sr-only">{about.lead}</span>
                {words.map((word, index) => {
                  if (/^\s+$/.test(word)) return word;
                  return (
                    <span
                      key={`${word}-${index}`}
                      className={`about-word-wrapper ${getWordTone(word)}`}
                      aria-hidden="true"
                    >
                      <span className="about-word-base">{word}</span>
                      <span className="about-word-ink">{word}</span>
                    </span>
                  );
                })}
              </p>
            </div>

            <div className="mt-12 border-t border-white/15">
              {about.cards.map((card) => (
                <article
                  key={card.code}
                  className="about-brief-note grid gap-3 border-b border-white/10 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF1E27]">
                    {card.code}
                  </span>
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-[#F4F4F5]">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="relative lg:col-span-5">
            <div className="about-blueprint-sticky">
              <div className="about-blueprint-frame">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#A1A1AA] sm:px-5">
                  <span>{eventMeta.operationCode}</span>
                  <span className="text-[#E50914]">{eventMeta.collegeShort}</span>
                </div>
                <div className="about-blueprint-art" aria-hidden="true">
                  <div className="blueprint-crosshair blueprint-crosshair-one" />
                  <div className="blueprint-crosshair blueprint-crosshair-two" />
                  <ProfessorModel3D
                    fallback={
                      <svg
                        viewBox="0 0 360 260"
                        className="about-professor-glasses"
                        fill="none"
                      >
                        <path
                          d="M56 104h33l12 12h80l12-12h111"
                          stroke="#D4D4D8"
                          strokeWidth="2"
                        />
                        <path
                          d="M66 110c0-25 16-39 40-39s39 14 39 39-12 42-39 42-40-17-40-42Zm148 0c0-25 16-39 40-39s39 14 39 39-12 42-39 42-40-17-40-42Z"
                          stroke="#D4D4D8"
                          strokeWidth="2"
                        />
                        <path
                          d="M89 111c10-8 22-8 34 0m113 0c10-8 22-8 34 0"
                          stroke="#E50914"
                          strokeWidth="2"
                        />
                        <path
                          d="M115 183c29 13 83 13 112 0"
                          stroke="#F59E0B"
                          strokeOpacity=".7"
                          strokeWidth="1.5"
                        />
                        <circle cx="180" cy="112" r="95" stroke="#D4D4D8" strokeOpacity=".17" />
                      </svg>
                    }
                  />
                  <div className="about-origami-float z-[2]">
                    <OrigamiBirdSVG className="h-14 w-14 sm:h-16 sm:w-16" />
                  </div>
                  <span className="blueprint-coordinate blueprint-coordinate-top">
                    01 / CSE
                  </span>
                  <span className="blueprint-coordinate blueprint-coordinate-bottom">
                    KNOW-I × SVCE
                  </span>
                </div>
                <div className="border-t border-white/10 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.13em] text-[#D4D4D8] sm:px-5 sm:text-[10px]">
                  <span ref={telemetryRef}>
                    LAT {latitude} // VAULT_DEPTH 00%
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="about-metric-strip mt-16 grid grid-cols-2 border-l border-t border-white/15 sm:mt-24 lg:grid-cols-4">
          {about.highlights.map((stat, index) => {
            const Icon = STAT_ICONS[stat.icon] || Trophy;
            const isPrize = stat.icon === "trophy";
            return (
              <article
                key={stat.label}
                className={`about-metric-cell group relative border-b border-r border-white/15 px-4 py-5 sm:px-6 sm:py-7 ${
                  isPrize ? "about-prize-metric" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1AA] sm:text-[10px]">
                    {stat.label}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${isPrize ? "text-[#F59E0B]" : "text-[#E50914]"}`}
                    aria-hidden="true"
                  />
                </div>
                <strong
                  ref={(node) => {
                    metricValueRefs.current[index] = node;
                  }}
                  data-final-value={stat.value}
                  className={`about-metric-value mt-5 block font-display text-2xl font-semibold uppercase leading-none tracking-tight sm:text-3xl lg:text-[2rem] ${
                    isPrize ? "text-[#F59E0B]" : "text-[#F4F4F5]"
                  }`}
                >
                  {stat.value}
                </strong>
                <span className="mt-2 block font-mono text-[9px] leading-relaxed text-[#A1A1AA] sm:text-[10px]">
                  {stat.detail}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
