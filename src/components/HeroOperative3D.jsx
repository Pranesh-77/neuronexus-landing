import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RedJumpsuitOperativeSVG } from "./HeistCharacters";

gsap.registerPlugin(ScrollTrigger);

const MODEL_PATH = "/models/hero-operative-web.glb";

/**
 * Fallback Error Boundary so WebGL or network issues gracefully render the crisp inline SVG operative.
 */
class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Inner 3D Operative Mesh wrapped in Box3 auto-centering & scaling.
 * Reads pointer & scroll refs directly inside useFrame (zero React setState).
 */
function OperativeModel({ pointerRef, scrollProgressRef, reducedMotion }) {
  const { scene } = useGLTF(MODEL_PATH, false);
  const rootGroupRef = useRef(null);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  // Auto-center and normalize scale via Box3 bounding box
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const targetHeight = 3.15;
    const uniformScale = targetHeight / maxDim;

    return {
      scale: uniformScale,
      offset: [
        -center.x * uniformScale,
        -center.y * uniformScale,
        -center.z * uniformScale,
      ],
    };
  }, [scene]);

  // Note: Do NOT dispose cached useGLTF scene geometries/materials on unmount,
  // as React StrictMode double-mounts in dev and drei's cache reuses the same scene.

  useFrame((state, delta) => {
    const group = rootGroupRef.current;
    if (!group || reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const scrollP = scrollProgressRef.current;
    const targetRotY = pointerRef.current.x * 0.38 + scrollP * 0.65;
    const targetRotX = -pointerRef.current.y * 0.16 + scrollP * 0.12;
    const idleFloatY = Math.sin(elapsed * 1.35) * 0.06;

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetRotY + Math.sin(elapsed * 0.55) * 0.08,
      1 - Math.exp(-5.5 * dt)
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotX,
      1 - Math.exp(-5.5 * dt)
    );
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      idleFloatY - scrollP * 0.25,
      1 - Math.exp(-5.5 * dt)
    );
  });

  return (
    <group ref={rootGroupRef}>
      <group position={offset} scale={scale}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

/**
 * Isolated 3D Hero Operative Canvas Component.
 * - Independent from HeroSection's 1-second countdown ticks
 * - Pauses rendering when off-screen via IntersectionObserver
 * - Caps DPR (1 mobile, [1, 1.5] desktop), shadows={false}, zero heavy bloom
 */
const HeroOperative3D = React.memo(function HeroOperative3D({ triggerSelector = "#hero" }) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const [inView, setInView] = useState(true);
  const inViewRef = useRef(true);
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      : false
  );

  // Pause R3F rendering when off-screen via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        inViewRef.current = visible;
        setInView(visible);
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Zero-setState desktop pointer tracking (paused offscreen)
  useEffect(() => {
    if (reducedMotion || isMobile) return undefined;
    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!finePointer) return undefined;

    const onMove = (e) => {
      if (!inViewRef.current) return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [isMobile, reducedMotion]);

  // Subtle GSAP ScrollTrigger scroll sync inside gsap.context()
  useEffect(() => {
    if (reducedMotion) return undefined;
    const triggerEl = document.querySelector(triggerSelector);
    if (!triggerEl) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, triggerSelector]);

  const fallbackSvg = (
    <div className="flex h-full w-full items-center justify-center opacity-50">
      <RedJumpsuitOperativeSVG className="h-[min(52vh,440px)] w-auto" />
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none h-[340px] w-[320px] sm:h-[460px] sm:w-[440px] lg:h-[540px] lg:w-[520px]"
    >
      <ModelErrorBoundary fallback={fallbackSvg}>
        <Suspense fallback={null}>
          <Canvas
            shadows={false}
            dpr={isMobile ? 1 : [1, 1.25]}
            frameloop={inView ? (reducedMotion ? "demand" : "always") : "never"}
            camera={{ position: [0, 0.1, 4.8], fov: 38, near: 0.1, far: 40 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
            style={{ pointerEvents: "none" }}
          >
            {/* Red & Black Studio Lighting */}
            <ambientLight intensity={0.45} color="#101015" />
            <hemisphereLight args={["#D4D4D8", "#060608", 0.55]} />
            <directionalLight position={[3, 4, 4]} intensity={1.75} color="#D4D4D8" />
            <pointLight position={[-3.4, 2.2, -1.8]} intensity={20} distance={14} color="#E50914" />
            <pointLight position={[2.8, -1.0, 2.4]} intensity={10} distance={12} color="#F59E0B" />
            <spotLight
              position={[-2.6, 3.2, 2.4]}
              intensity={12}
              angle={0.55}
              penumbra={0.85}
              color="#FF1E27"
            />

            <OperativeModel
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      </ModelErrorBoundary>
    </div>
  );
});

useGLTF.preload(MODEL_PATH, false);

export default HeroOperative3D;
