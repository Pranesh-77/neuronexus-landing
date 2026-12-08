import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive Three.js WebGL 3D Vault Core, Neural Particle Field & Laser Matrix.
 * Reacts smoothly to cursor movement and page scroll.
 */
export default function VaultCanvas3D({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070709, 0.045);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 120);
    camera.position.set(0, 0.2, 13.5);

    // Lighting — metallic silver rim + crimson laser key lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const crimsonLight = new THREE.PointLight(0xff1e27, 45, 35);
    crimsonLight.position.set(6, 4, 7);
    scene.add(crimsonLight);

    const silverLight = new THREE.PointLight(0xe4e4e7, 28, 35);
    silverLight.position.set(-7, -3, 8);
    scene.add(silverLight);

    const topRimLight = new THREE.DirectionalLight(0xe50914, 1.8);
    topRimLight.position.set(0, 10, -5);
    scene.add(topRimLight);

    // Central 3D Vault Sculpture Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Twisted Chrome-Silver TorusKnot (lightweight segment count for smooth 60 FPS)
    const knotGeo = new THREE.TorusKnotGeometry(2.15, 0.42, 108, 18, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x3a0408,
      emissiveIntensity: 0.45,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // Wireframe crimson circuit overlay around the knot
    const knotWireGeo = new THREE.TorusKnotGeometry(2.22, 0.45, 64, 12, 2, 3);
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0xff1e27,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const knotWireMesh = new THREE.Mesh(knotWireGeo, knotWireMat);
    coreGroup.add(knotWireMesh);

    // 2. Concentric Vault Gyroscope Rings
    const ring1Geo = new THREE.TorusGeometry(3.85, 0.035, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xe50914,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.35;
    coreGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(4.55, 0.025, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI * 0.42;
    coreGroup.add(ring2);

    // 3. Floating 3D Wireframe Shards (capped for 60 FPS)
    const shardGeos = [];
    const shardMats = [];
    const shards = [];
    const shardCount = isMobile ? 6 : 10;
    for (let i = 0; i < shardCount; i += 1) {
      const geo =
        i % 2 === 0
          ? new THREE.OctahedronGeometry(0.28 + (i % 3) * 0.12, 0)
          : new THREE.BoxGeometry(0.36, 0.36, 0.36);
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xff1e27 : 0xd4d4d8,
        metalness: 0.8,
        roughness: 0.25,
        wireframe: i % 2 === 1,
        transparent: true,
        opacity: 0.72,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = (i / shardCount) * Math.PI * 2;
      const radius = 5.2 + (i % 4) * 1.1;
      mesh.position.set(
        Math.cos(angle) * radius,
        ((i % 5) - 2) * 1.45,
        Math.sin(angle) * radius * 0.65 - 1.5
      );
      mesh.userData = {
        baseY: mesh.position.y,
        speed: 0.4 + (i % 4) * 0.18,
        phase: i * 0.7,
      };
      shardGeos.push(geo);
      shardMats.push(mat);
      shards.push(mesh);
      scene.add(mesh);
    }

    // 4. 3D Neural Starfield Particles (capped for 60 FPS)
    const particleCount = isMobile ? 90 : 220;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorCrimson = new THREE.Color(0xff1e27);
    const colorSilver = new THREE.Color(0xd4d4d8);

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 32;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 22 - 3;

      const c = i % 3 === 0 ? colorCrimson : colorSilver;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
    });
    const particlePoints = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlePoints);

    // 5. Perspective Vault Floor Grid (Tron / Heist blueprint floor)
    const gridHelper = new THREE.GridHelper(36, 36, 0xe50914, 0x26080c);
    gridHelper.position.y = -4.6;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.42;
    scene.add(gridHelper);

    // Pointer & Scroll state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e) => {
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, window.innerHeight * 1.2);
      scrollFactor = Math.min(1.5, window.scrollY / maxScroll);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      if (!prefersReducedMotion) {
        coreGroup.rotation.y = elapsed * 0.24 + currentPointer.x * 0.55;
        coreGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.18 - currentPointer.y * 0.35;
        coreGroup.position.z = -scrollFactor * 3.2;
        coreGroup.position.y = scrollFactor * 1.2;

        ring1.rotation.z = elapsed * 0.32;
        ring2.rotation.x = elapsed * -0.22;
        ring2.rotation.z = elapsed * 0.16;

        shards.forEach((s) => {
          s.rotation.x += 0.008 * s.userData.speed;
          s.rotation.y += 0.01 * s.userData.speed;
          s.position.y =
            s.userData.baseY + Math.sin(elapsed * s.userData.speed + s.userData.phase) * 0.35;
        });

        particlePoints.rotation.y = elapsed * 0.03 + currentPointer.x * 0.08;
        particlePoints.rotation.x = -currentPointer.y * 0.05;
      }

      camera.position.x = currentPointer.x * 0.9;
      camera.position.y = 0.2 - currentPointer.y * 0.55;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      knotGeo.dispose();
      knotMat.dispose();
      knotWireGeo.dispose();
      knotWireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      shardGeos.forEach((g) => g.dispose());
      shardMats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
