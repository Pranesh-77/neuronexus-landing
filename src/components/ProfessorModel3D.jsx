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

const MODEL_PATH = "/models/mastermind-bust.glb";
const BASE_YAW = -0.32; // Angled slightly left toward the briefing text
const MAX_YAW_OFFSET = (15 * Math.PI) / 180; // ±15°
const MAX_PITCH_OFFSET = (8 * Math.PI) / 180; // ±8°

class BustErrorBoundary extends Component {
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

function BustMesh({ pointerRef, reducedMotion }) {
  const { scene } = useGLTF(MODEL_PATH, true);
  const rootGroupRef = useRef(null);

  // Auto-center and normalize scale via Box3 bounding box
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const targetSize = 2.45;
    const uniformScale = targetSize / maxDim;

    return {
      scale: uniformScale,
      offset: [
        -center.x * uniformScale,
        -center.y * uniformScale,
        -center.z * uniformScale,
      ],
    };
  }, [scene]);

  // Dispose GPU geometries and materials cleanly on unmount
  useEffect(() => {
    return () => {
      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose?.();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat) => mat?.dispose?.());
          } else {
            obj.material?.dispose?.();
          }
        }
      });
    };
  }, [scene]);

  useFrame((state, delta) => {
    const group = rootGroupRef.current;
    if (!group || reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const lerpAlpha = 1 - Math.exp(-5.5 * dt);

    const targetYaw = BASE_YAW + pointerRef.current.x * MAX_YAW_OFFSET;
    const targetPitch = -pointerRef.current.y * MAX_PITCH_OFFSET;
    const floatY = Math.sin(elapsed * 1.25) * 0.045;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetYaw, lerpAlpha);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetPitch, lerpAlpha);
    group.position.y = THREE.MathUtils.lerp(group.position.y, floatY, lerpAlpha);
  });

  return (
    <group ref={rootGroupRef} rotation={[0, BASE_YAW, 0]}>
      <group position={offset} scale={scale}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

/**
 * Isolated 3D Professor / Mastermind Bust Canvas for AboutSection's right blueprint column.
 * - Zero setState on mousemove; ref-based lerp (±15° Y, ±8° X)
 * - Pauses frameloop when off-screen via IntersectionObserver
 * - Respects prefers-reduced-motion, caps DPR, Suspense + ErrorBoundary SVG fallback
 */
const ProfessorModel3D = React.memo(function ProfessorModel3D({ fallback = null }) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [inView, setInView] = useState(true);
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || isMobile) return undefined;
    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!finePointer) return undefined;

    const onMove = (e) => {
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

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative z-[1] h-full w-full"
    >
      <BustErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            shadows={false}
            dpr={isMobile ? 1 : [1, 1.5]}
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            camera={{ position: [0, 0.05, 4.1], fov: 36, near: 0.1, far: 30 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
            style={{ pointerEvents: "none" }}
          >
            {/* Low ambient + #D4D4D8 key, #E50914 rim, #F59E0B gold accent */}
            <ambientLight intensity={0.38} color="#101015" />
            <directionalLight position={[2.8, 3.5, 4]} intensity={1.85} color="#D4D4D8" />
            <pointLight position={[-3.2, 2.2, -1.8]} intensity={20} distance={14} color="#E50914" />
            <pointLight position={[2.6, -1.2, 2.2]} intensity={10} distance={12} color="#F59E0B" />

            <BustMesh pointerRef={pointerRef} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </BustErrorBoundary>
    </div>
  );
});

useGLTF.preload(MODEL_PATH);

export default ProfessorModel3D;
