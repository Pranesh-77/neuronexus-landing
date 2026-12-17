import React from "react";
import { eventData } from "../data/eventData";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";

const GALLERY_STREAM_IMAGES = [
  { src: "/images/gallery/memory-01.jpeg", alt: "NEURONEXUS 1.0 event memory 01 at SVCE" },
  { src: "/images/gallery/memory-02.jpeg", alt: "NEURONEXUS 1.0 event memory 02 at SVCE" },
  { src: "/images/gallery/memory-03.jpeg", alt: "NEURONEXUS 1.0 event memory 03 at SVCE" },
  { src: "/images/gallery/memory-04.jpeg", alt: "NEURONEXUS 1.0 event memory 04 at SVCE" },
  { src: "/images/gallery/memory-05.jpeg", alt: "NEURONEXUS 1.0 event memory 05 at SVCE" },
  { src: "/images/gallery/memory-06.jpeg", alt: "NEURONEXUS 1.0 event memory 06 at SVCE" },
  { src: "/images/gallery/memory-07.jpeg", alt: "NEURONEXUS 1.0 event memory 07 at SVCE" },
  { src: "/images/gallery/memory-08.jpeg", alt: "NEURONEXUS 1.0 event memory 08 at SVCE" },
  { src: "/images/gallery/memory-09.jpeg", alt: "NEURONEXUS 1.0 event memory 09 at SVCE" },
  { src: "/images/gallery/memory-10.jpeg", alt: "NEURONEXUS 1.0 event memory 10 at SVCE" },
  { src: "/images/gallery/memory-11.jpeg", alt: "NEURONEXUS 1.0 event memory 11 at SVCE" },
  { src: "/images/gallery/memory-12.jpeg", alt: "NEURONEXUS 1.0 event memory 12 at SVCE" },
  { src: "/images/gallery/memory-13.jpeg", alt: "NEURONEXUS 1.0 event memory 13 at SVCE" },
  { src: "/images/gallery/memory-14.jpeg", alt: "NEURONEXUS 1.0 event memory 14 at SVCE" },
  { src: "/images/gallery/memory-15.jpeg", alt: "NEURONEXUS 1.0 event memory 15 at SVCE" },
  { src: "/images/gallery/memory-16.jpeg", alt: "NEURONEXUS 1.0 event memory 16 at SVCE" },
];

/**
 * NEURONEXUS 1.0 Event Gallery (#gallery) powered by ImageStreamHero 3D perspective corridor.
 */
export default function MemoriesSection() {
  const { memories } = eventData;

  return (
    <section
      id="gallery"
      aria-label="NEURONEXUS 1.0 Event Memories"
      className="relative border-y border-white/10 bg-[#070709] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1440px] mx-auto">
        <ImageStreamHero
          images={GALLERY_STREAM_IMAGES}
          cards={9}
          speed={18}
          axis={55}
          className="h-[580px] sm:h-[640px] lg:h-[680px] w-full rounded-2xl border border-white/12 bg-[#070709] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
        >
          {/* Radial crimson-obsidian scrim so mirrored 3D stream glows while center copy stays crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(7, 7, 9, 0.78) 0%, rgba(7, 7, 9, 0.34) 48%, rgba(7, 7, 9, 0.88) 100%)",
            }}
          />

          <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 sm:py-14 px-6 text-center pointer-events-none">
            {/* Top Center Header */}
            <div className="flex flex-col items-center">
              <div className="inline-flex items-baseline font-tight text-[16px] sm:text-[19px] leading-none tracking-[-0.02em]">
                <span className="font-bold text-white">NEU</span>
                <span className="font-bold text-[#FF1E27]">R</span>
                <span className="font-bold text-white">ONEXUS</span>
                <span className="ml-1.5 font-normal text-[#A1A1AA]">1.0</span>
              </div>

              <h2 className="mt-3 font-tight text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)]">
                Event Memories Archive
              </h2>

              <p className="mt-2.5 font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.22em] text-[#F59E0B]">
                Last Year at SVCE • Photos &amp; Live Event Reels
              </p>
            </div>

            {/* Bottom Center Summary */}
            <div className="flex flex-col items-center max-w-2xl">
              <p className="text-balance text-sm sm:text-base lg:text-[17px] text-[#E4E4E7] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {memories.subheading}
              </p>
            </div>
          </div>
        </ImageStreamHero>
      </div>
    </section>
  );
}
