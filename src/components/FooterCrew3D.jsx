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

const OPERATIVE_MODEL_PATH = "/models/hero-operative-web.glb";
const PROFESSOR_MODEL_PATH = "/models/mastermind-bust.glb";

const OPERATIVE_SLOTS = [
  {
    id: "outer-left",
    x: -3.35,
    y: -0.68,
    z: -0.55,
    targetSize: 2.22,
    baseYaw: 0.34,
    hoverTiltZ: 0.07,
    phase: 0.4,
    staggerDelay: 0.22,
    desktopOnly: true,
  },
  {
    id: "inner-left",
    x: -1.8,
    y: -0.44,
    z: -0.12,
    targetSize: 2.58,
    baseYaw: 0.2,
    hoverTiltZ: 0.045,
    phase: 1.7,
    staggerDelay: 0.1,
    desktopOnly: false,
  },
  {
    id: "inner-right",
    x: 1.8,
    y: -0.44,
    z: -0.12,
    targetSize: 2.58,
    baseYaw: -0.2,
    hoverTiltZ: -0.045,
    phase: 3.1,
    staggerDelay: 0.1,
    desktopOnly: false,
  },
  {
    id: "outer-right",
    x: 3.35,
    y: -0.68,
    z: -0.55,
    targetSize: 2.22,
    baseYaw: -0.34,
    hoverTiltZ: -0.07,
    phase: 4.4,
    staggerDelay: 0.22,
    desktopOnly: true,
  },
];

class CrewErrorBoundary extends Component {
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

function normalizeSceneMetrics(scene, targetSize) {
  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = targetSize / maxDim;

  return {
    scale,
    offset: [-center.x * scale, -center.y * scale, -center.z * scale],
  };
}

function OperativeActor({
  templateScene,
  slot,
  pointerRef,
  cardHoveredRef,
  enteredRef,
  reducedMotion,
  visible,
}) {
  const groupRef = useRef(null);
  const enterTimerRef = useRef(0);

  const clonedScene = useMemo(() => templateScene.clone(true), [templateScene]);
  const metrics = useMemo(
    () => normalizeSceneMetrics(clonedScene, slot.targetSize),
    [clonedScene, slot.targetSize]
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || !visible) return;

    if (reducedMotion) {
      group.position.set(slot.x, slot.y, slot.z);
      group.rotation.set(0, slot.baseYaw, 0);
      return;
    }

    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-6.5 * dt);
    const elapsed = state.clock.elapsedTime;

    if (enteredRef.current) {
      enterTimerRef.current = Math.min(2, enterTimerRef.current + dt);
    }

    const activeElapsed = Math.max(0, enterTimerRef.current - slot.staggerDelay);
    const springProgress = enteredRef.current
      ? Math.min(1, activeElapsed / 0.55)
      : 0;
    // Slight overshoot pop-up curve matching the Money Heist poster reveal
    const easedPop =
      springProgress >= 1
        ? 1
        : 1 - Math.pow(1 - springProgress, 3) + Math.sin(springProgress * Math.PI) * 0.08;

    const hoverPeekY = cardHoveredRef.current ? 0.16 : 0;
    const hoverRollZ = cardHoveredRef.current ? slot.hoverTiltZ : 0;
    const bobY = Math.sin(elapsed * 1.45 + slot.phase) * 0.048;

    const targetY =
      (1 - easedPop) * (slot.y - 2.35) + easedPop * (slot.y + bobY + hoverPeekY);
    const targetYaw =
      slot.baseYaw +
      pointerRef.current.x * 0.24 +
      Math.sin(elapsed * 0.65 + slot.phase) * 0.11;
    const targetPitch = -pointerRef.current.y * 0.1;

    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, alpha);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetYaw, alpha);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetPitch, alpha);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, hoverRollZ, alpha);
  });

  return (
    <group
      ref={groupRef}
      visible={visible}
      position={[slot.x, reducedMotion ? slot.y : slot.y - 2.35, slot.z]}
      rotation={[0, slot.baseYaw, 0]}
    >
      <group position={metrics.offset} scale={metrics.scale}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

function ProfessorCenterpiece({
  templateScene,
  pointerRef,
  cardHoveredRef,
  enteredRef,
  reducedMotion,
}) {
  const groupRef = useRef(null);
  const enterTimerRef = useRef(0);

  const clonedScene = useMemo(() => templateScene.clone(true), [templateScene]);
  const metrics = useMemo(
    () => normalizeSceneMetrics(clonedScene, 2.95),
    [clonedScene]
  );

  const baseY = -0.24;
  const baseZ = 0.62;
  const baseYaw = -0.1;

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (reducedMotion) {
      group.position.set(0, baseY, baseZ);
      group.rotation.set(0, baseYaw, 0);
      return;
    }

    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-5.8 * dt);
    const elapsed = state.clock.elapsedTime;

    if (enteredRef.current) {
      enterTimerRef.current = Math.min(2, enterTimerRef.current + dt);
    }

    const springProgress = enteredRef.current
      ? Math.min(1, enterTimerRef.current / 0.62)
      : 0;
    const easedDrop =
      springProgress >= 1 ? 1 : 1 - Math.pow(1 - springProgress, 3);

    const floatY = Math.sin(elapsed * 1.25) * 0.05;
    const hoverLift = cardHoveredRef.current ? 0.1 : 0;

    const targetY =
      (1 - easedDrop) * (baseY + 1.85) + easedDrop * (baseY + floatY + hoverLift);
    const targetYaw =
      baseYaw +
      pointerRef.current.x * 0.28 +
      Math.sin(elapsed * 0.55) * 0.06;
    const targetPitch = -pointerRef.current.y * 0.14 + (cardHoveredRef.current ? 0.05 : 0);

    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, alpha);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetYaw, alpha);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetPitch, alpha);
  });

  return (
    <group
      ref={groupRef}
      position={[0, reducedMotion ? baseY : baseY + 1.85, baseZ]}
      rotation={[0, baseYaw, 0]}
    >
      <group position={metrics.offset} scale={metrics.scale}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

function FooterCrewScene({
  pointerRef,
  cardHoveredRef,
  enteredRef,
  reducedMotion,
  isNarrow,
}) {
  const { scene: operativeScene } = useGLTF(OPERATIVE_MODEL_PATH, false);
  const { scene: professorScene } = useGLTF(PROFESSOR_MODEL_PATH, false);

  return (
    <>
      <ambientLight intensity={0.48} color="#101015" />
      <hemisphereLight args={["#D4D4D8", "#060608", 0.65]} />
      <directionalLight position={[2.8, 4.2, 4.5]} intensity={1.95} color="#D4D4D8" />
      <pointLight position={[-4.5, 2.4, -1.4]} intensity={24} distance={18} color="#E50914" />
      <pointLight position={[4.5, 2.2, -1.4]} intensity={22} distance={18} color="#E50914" />
      <pointLight position={[0, -1.1, 3.0]} intensity={14} distance={12} color="#F59E0B" />
      <pointLight position={[0, 1.6, 2.8]} intensity={7} distance={10} color="#FF1E27" />

      {OPERATIVE_SLOTS.map((slot) => (
        <OperativeActor
          key={slot.id}
          templateScene={operativeScene}
          slot={slot}
          pointerRef={pointerRef}
          cardHoveredRef={cardHoveredRef}
          enteredRef={enteredRef}
          reducedMotion={reducedMotion}
          visible={slot.desktopOnly ? !isNarrow : true}
        />
      ))}

      <ProfessorCenterpiece
        templateScene={professorScene}
        pointerRef={pointerRef}
        cardHoveredRef={cardHoveredRef}
        enteredRef={enteredRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

/**
 * Unified 3D Crew Stage for FooterSection using cached Hero & About GLB models.
 * - Single shared R3F Canvas prevents multi-context overhead
 * - Pauses frameloop off-screen via IntersectionObserver
 * - Caps DPR (1 mobile, [1, 1.5] desktop), shadows={false}
 */
const FooterCrew3D = React.memo(function FooterCrew3D({
  cardHovered = false,
  fallback = null,
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cardHoveredRef = useRef(false);
  const enteredRef = useRef(false);

  const [inView, setInView] = useState(false);
  const inViewRef = useRef(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [isNarrow, setIsNarrow] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      : false
  );

  useEffect(() => {
    cardHoveredRef.current = Boolean(cardHovered);
  }, [cardHovered]);

  useEffect(() => {
    const syncViewport = () => {
      setIsMobile(window.innerWidth < 768);
      setIsNarrow(window.innerWidth < 640);
    };
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      enteredRef.current = true;
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        inViewRef.current = visible;
        setInView(visible);
        if (visible) {
          enteredRef.current = true;
        }
      },
      { rootMargin: "220px 0px", threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  return (
    <div
      ref={containerRef}
      className="footer-crew-3d-stage"
      aria-hidden="true"
    >
      <CrewErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            shadows={false}
            dpr={1}
            frameloop={inView ? (reducedMotion ? "demand" : "always") : "never"}
            camera={{ position: [0, 0.22, 6.2], fov: 34, near: 0.1, far: 30 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
            style={{ pointerEvents: "none" }}
          >
            <FooterCrewScene
              pointerRef={pointerRef}
              cardHoveredRef={cardHoveredRef}
              enteredRef={enteredRef}
              reducedMotion={reducedMotion}
              isNarrow={isNarrow}
            />
          </Canvas>
        </Suspense>
      </CrewErrorBoundary>
    </div>
  );
});

export default FooterCrew3D;
