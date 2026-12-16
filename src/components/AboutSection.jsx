import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Trophy, Users } from "lucide-react";
import { eventData } from "../data/eventData";
import ProfessorModel3D from "./ProfessorModel3D";
import TextPressure from "./TextPressure";
import TypingText from "./TypingText";
import { animateRevealStagger, HEIST_MOTION } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const STAT_ICONS = {
  clock: Clock,
  users: Users,
  mapPin: MapPin,
  trophy: Trophy,
};

function formatInteger(value) {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
}

export default function AboutSection() {
  const { about } = eventData;
  const sectionRef = useRef(null);
  const metricValueRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const metricNodes = metricValueRefs.current.filter(Boolean);

    if (reduced) {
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
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-white/10 bg-[#070709]/65"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <header className="mb-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F59E0B] sm:text-xs">
                {about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-4 max-w-3xl text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-[#F4F4F5] sm:text-5xl lg:text-6xl"
              >
                <TextPressure text={about.heading} maxDistance={240} />
              </h2>
            </header>

            <div className="about-mission-copy">
              <p>
                <TypingText text={about.lead} delayMs={18} />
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

          <aside className="order-first lg:order-2 lg:col-span-5">
            <div className="about-blueprint-sticky">
              <div className="about-professor-stage" aria-hidden="true">
                <div className="about-professor-aura" />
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
