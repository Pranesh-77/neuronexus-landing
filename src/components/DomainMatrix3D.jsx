import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const DOMAIN_GEOMETRIES = [
  "icosahedron",
  "octahedron",
  "dodecahedron",
  "box",
  "torusKnot",
];

function HolographicPolyhedron({ domainIndex, isHovered }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    const speed = isHovered ? 1.15 : 0.45;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * speed;
      outerRef.current.rotation.x += delta * speed * 0.45;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * speed * 0.8;
      innerRef.current.rotation.z += delta * speed * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.25 + 1.1;
    }
  });

  const shape = DOMAIN_GEOMETRIES[domainIndex % DOMAIN_GEOMETRIES.length];

  const renderShape = () => {
    switch (shape) {
      case "octahedron":
        return <octahedronGeometry args={[1.45, 0]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[1.35, 0]} />;
      case "box":
        return <boxGeometry args={[1.85, 1.85, 1.85]} />;
      case "torusKnot":
        return <torusKnotGeometry args={[0.95, 0.28, 72, 12]} />;
      case "icosahedron":
      default:
        return <icosahedronGeometry args={[1.45, 0]} />;
    }
  };

  return (
    <group>
      {/* Outer glowing crimson wireframe */}
      <mesh ref={outerRef}>
        {renderShape()}
        <meshBasicMaterial
          color="#E50914"
          wireframe
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Inner solid matte obsidian core */}
      <mesh ref={innerRef} scale={0.62}>
        {renderShape()}
        <meshStandardMaterial
          color="#0B0B0D"
          roughness={0.35}
          metalness={0.85}
          emissive="#E50914"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Orbital targeting ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.05, 0.018, 8, 64]} />
        <meshBasicMaterial color="#E50914" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function DomainMatrix3D({ activeDomain, activeIndex, isHovered }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const targetCode = activeDomain?.codename || `TARGET_0${(activeIndex || 0) + 1}`;
  const securityTier = `TIER-${String(((activeIndex || 0) % 4) + 1).padStart(2, "0")} // CLASSIFIED`;

  return (
    <div
      ref={containerRef}
      className="relative bg-[#0B0B0D] border-2 border-[#26262C] p-4 sm:p-5 flex flex-col justify-between min-h-[420px] lg:min-h-[480px]"
      style={{ boxShadow: "6px 6px 0px #E50914" }}
    >
      {/* Riveted Corner Brackets */}
      <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#E50914]" aria-hidden="true" />
      <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#E50914]" aria-hidden="true" />
      <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#E50914]" aria-hidden="true" />
      <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#E50914]" aria-hidden="true" />

      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between border-b border-[#26262C] pb-3 z-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E50914]">
            HOLOGRAPHIC VAULT MATRIX
          </p>
          <p className="font-mono text-xs sm:text-sm font-bold text-[#F8FAFC] uppercase tracking-[0.12em] mt-0.5">
            {targetCode} // {activeDomain?.title || "SELECT TARGET"}
          </p>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#22C55E]">
            <span className="w-2 h-2 bg-[#22C55E] inline-block animate-pulse" />
            ROTATION ACTIVE
          </span>
          <p className="font-mono text-[10px] text-[#A1A1AA] uppercase tracking-[0.14em] mt-0.5">
            {securityTier}
          </p>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="relative flex-1 w-full min-h-[280px] my-2 bg-[#070709] border border-[#1E1E24]">
        <Canvas
          dpr={[1, 2]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[4, 4, 4]} intensity={1.8} color="#E50914" />
          <pointLight position={[-4, -3, 2]} intensity={0.8} color="#ffffff" />
          <HolographicPolyhedron domainIndex={activeIndex || 0} isHovered={isHovered} />
        </Canvas>
      </div>

      {/* Bottom Telemetry Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#26262C] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
        <span>RENDER: {inView ? "60FPS WEBGL" : "PAUSED (OFFSCREEN)"}</span>
        <span className="text-[#F8FAFC]">
          CLICK ANY SLAB TO OPEN CLASSIFIED DOSSIER ↗
        </span>
      </div>
    </div>
  );
}
