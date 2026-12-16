import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { renderMemoryPosterCanvas } from "../utils/memoryTextures";

const FOV = 35;
const PH0 = -1.5;
const PH1 = Math.PI * 2 + 1.35;
const SAMPLES = 1200;
const CARD_W = 2.1;
const CARD_H = 1.32;
const GAP = 0.03;
const STEP = CARD_W + GAP;
const NX = 28;
const NY = 3;
const GZ = 8;
const RIB_A = 0.14;
const RIB_B = 0.63;

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D map;
  uniform vec2 cover;
  uniform float aspect, ready, radius, hover;
  varying vec2 vUv;

  void main() {
    vec2 q = (abs(vUv - 0.5) - 0.5) * vec2(aspect, 1.0) + radius;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float px = fwidth(d);
    float a = 1.0 - smoothstep(-px, px, d);
    if (a < 0.01) discard;

    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;

    vec3 c = mix(vec3(0.075), texture2D(map, (uv - 0.5) * cover + 0.5).rgb, ready);
    float edge = smoothstep(-0.012 - px, -0.012, d);
    vec3 edgeColor = mix(vec3(1.0), vec3(0.95, 0.12, 0.16), hover);
    gl_FragColor = vec4(mix(c, edgeColor, edge * (0.12 + hover * 0.45)), a);
  }
`;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const out = (t) => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));

function buildRibbonTable() {
  const pts = [];
  for (let i = 0; i <= 160; i += 1) {
    const t = i / 160;
    const ph = mix(PH0, PH1, t);
    const cs = Math.cos(ph);
    const u = 2 * t - 1;
    // Shallow arc close to camera, then long runs far behind it
    const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
    const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
    pts.push(
      new THREE.Vector3(
        edge * Math.sin(ph) * depth * 0.561,
        0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
        -depth
      )
    );
  }

  const path = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  path.arcLengthDivisions = 1500;
  const pathLength = path.getLength();
  const pathP = [];
  const pathT = [];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const u = i / SAMPLES;
    pathP.push(path.getPointAt(u));
    pathT.push(path.getTangentAt(u));
  }

  return { pathLength, pathP, pathT };
}

function sampleAt(table, s, op, ot) {
  const f = clamp(s / table.pathLength) * SAMPLES;
  const i = Math.min(SAMPLES - 1, Math.floor(f));
  const k = f - i;
  op.lerpVectors(table.pathP[i], table.pathP[i + 1], k);
  ot.lerpVectors(table.pathT[i], table.pathT[i + 1], k).normalize();
}

/**
 * Exact Vante 3D Video Ribbon implementation adapted cleanly for React, NEURONEXUS 1.0 media,
 * off-screen IntersectionObserver pausing, and WebGL disposal.
 */
export default function MemoriesRibbonCanvas({
  items,
  wrapperRef,
  hudRefs,
  reducedMotion,
  onSelectItem,
  onGridActiveChange,
}) {
  const canvasRef = useRef(null);
  const gridActiveRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper || reducedMotion) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    const rail = buildRibbonTable();

    const disposables = [];
    const videos = [];
    const cardAspect = CARD_W / CARD_H;

    const cards = items.map((item, i) => {
      const posterCanvas = document.createElement("canvas");
      renderMemoryPosterCanvas(posterCanvas, item, i);
      const posterTex = new THREE.CanvasTexture(posterCanvas);
      posterTex.colorSpace = THREE.NoColorSpace;
      posterTex.minFilter = THREE.LinearFilter;
      posterTex.magFilter = THREE.LinearFilter;
      posterTex.generateMipmaps = false;
      disposables.push(posterTex);

      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      disposables.push(geo);

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          map: { value: posterTex },
          cover: { value: new THREE.Vector2(1, 1) },
          aspect: { value: cardAspect },
          ready: { value: 1 },
          radius: { value: 0.018 },
          hover: { value: 0 },
        },
      });
      disposables.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);

      const card = { i, title: item.title, v: null, geo, mat, mesh, rect: null };

      if (item.mediaUrl && item.mediaType === "video") {
        const v = document.createElement("video");
        Object.assign(v, {
          crossOrigin: "anonymous",
          muted: true,
          loop: true,
          playsInline: true,
          preload: "auto",
          src: item.mediaUrl,
        });
        v.setAttribute("playsinline", "");
        card.v = v;
        videos.push(v);

        const videoTex = new THREE.VideoTexture(v);
        videoTex.colorSpace = THREE.NoColorSpace;
        videoTex.minFilter = THREE.LinearFilter;
        videoTex.magFilter = THREE.LinearFilter;
        videoTex.generateMipmaps = false;
        disposables.push(videoTex);

        v.addEventListener("loadeddata", () => {
          if (v.videoWidth && v.videoHeight) {
            const va = v.videoWidth / v.videoHeight;
            mat.uniforms.cover.value.set(va > cardAspect ? cardAspect / va : 1, va > cardAspect ? 1 : va / cardAspect);
            mat.uniforms.map.value = videoTex;
            mat.uniforms.ready.value = 1;
          }
        });
      } else if (item.mediaUrl && item.mediaType === "image") {
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin("anonymous");
        loader.load(item.mediaUrl, (imgTex) => {
          imgTex.colorSpace = THREE.NoColorSpace;
          imgTex.minFilter = THREE.LinearFilter;
          imgTex.magFilter = THREE.LinearFilter;
          imgTex.generateMipmaps = false;
          disposables.push(imgTex);
          if (imgTex.image?.width && imgTex.image?.height) {
            const ia = imgTex.image.width / imgTex.image.height;
            mat.uniforms.cover.value.set(ia > cardAspect ? cardAspect / ia : 1, ia > cardAspect ? 1 : ia / cardAspect);
          }
          mat.uniforms.map.value = imgTex;
          mat.uniforms.ready.value = 1;
        });
      }

      return card;
    });

    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = 2;
    let tanH = 0.3153;

    let inView = false;
    let rafId = 0;
    let p = 0;
    let initialized = false;
    let hoveredCardIdx = -1;

    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();

    const gridLayout = (i) => {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      const gw = vw * (cols === 3 ? 0.74 : 0.88);
      const gap = gw * 0.017;
      const cw = (gw - gap * (cols - 1)) / cols;
      const ch = cw / cardAspect;
      const gh = ch * rows + gap * 1.6 * (rows - 1);
      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: -gw / 2 + cw / 2 + c * (cw + gap),
        y: gh / 2 - ch / 2 - r * (ch + gap * 1.6) - vh * 0.032,
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    };

    const poseRibbon = (c, head) => {
      const pos = c.geo.attributes.position;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy += 1) {
        for (let ix = 0; ix <= NX; ix += 1) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          sampleAt(rail, centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    };

    const poseGrid = (c, q) => {
      const g = gridLayout(c.i);
      const pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2;
      const dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q);
      const oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q);
      const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);

      for (let iy = 0; iy <= NY; iy += 1) {
        for (let ix = 0; ix <= NX; ix += 1) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * g.w;
          const y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(
            k,
            g.x + ox + x * cs - y * sn,
            g.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI)
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = g;
    };

    const readTarget = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      return clamp(-rect.top / scrollable);
    };

    const isWrapperInViewport = () => {
      const rect = wrapper.getBoundingClientRect();
      return rect.bottom > -120 && rect.top < window.innerHeight + 120;
    };

    const renderFrame = (pp) => {
      const rise = 1 - out(span(pp, 0, 0.12));
      const run = mix(-50, 76, span(pp, 0, 0.58));

      if (hudRefs.lineLeft?.current) {
        hudRefs.lineLeft.current.style.transform = `translate3d(${run}vw, ${rise * 34}vh, 0)`;
      }
      if (hudRefs.lineRight?.current) {
        hudRefs.lineRight.current.style.transform = `translate3d(${-run}vw, ${rise * 34}vh, 0)`;
      }
      if (hudRefs.caption?.current) {
        const enterA = ease(span(pp, 0.03, 0.12));
        const exitA = 1 - ease(span(pp, 0.60, 0.70));
        const capA = enterA * exitA;
        hudRefs.caption.current.style.opacity = String(capA);
        hudRefs.caption.current.style.transform = `translate3d(-50%, ${(1 - enterA) * 14}px, 0)`;
      }

      const intro = 1 - span(pp, 0, 0.05);
      if (hudRefs.introGlow?.current) hudRefs.introGlow.current.style.opacity = String(intro);
      if (hudRefs.crosshair?.current) hudRefs.crosshair.current.style.opacity = String(intro);

      if (hudRefs.rowDivider?.current) {
        hudRefs.rowDivider.current.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
      }

      if (hudRefs.gridHeader?.current) {
        const ghAlpha = ease(span(pp, 0.72, 0.85));
        hudRefs.gridHeader.current.style.opacity = String(ghAlpha);
        hudRefs.gridHeader.current.style.transform = `translate3d(0, ${(1 - ghAlpha) * 14}px, 0)`;
      }

      if (hudRefs.gridTitle?.current) {
        const wghtT = ease(span(pp, 0.72, 0.88));
        const wght = Math.round(400 + 400 * wghtT);
        hudRefs.gridTitle.current.style.fontWeight = String(wght);
        hudRefs.gridTitle.current.style.fontVariationSettings = `'wght' ${wght}`;
      }

      if (hudRefs.progressFill?.current) {
        hudRefs.progressFill.current.style.transform = `scaleX(${pp.toFixed(4)})`;
      }

      const nextGridActive = pp >= 0.86;
      if (nextGridActive !== gridActiveRef.current) {
        gridActiveRef.current = nextGridActive;
        onGridActiveChange?.(nextGridActive);
      }

      // Ribbon, then the grid
      const pr = span(pp, RIB_A, RIB_B);
      const head = mix(0, rail.pathLength + cards.length * STEP, pr);

      for (const c of cards) {
        const s = head - c.i * STEP;
        const end = rail.pathLength - CARD_W;
        const hoverTarget = gridActiveRef.current && hoveredCardIdx === c.i ? 1 : 0;
        c.mat.uniforms.hover.value += (hoverTarget - c.mat.uniforms.hover.value) * 0.18;

        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (rail.pathLength + cards.length * STEP));
          const q = out(span(pp, st, st + 0.13));
          c.mesh.visible = q > 0.001;
          if (c.mesh.visible) poseGrid(c, q);
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }

        if (c.v) {
          if (inView && c.mesh.visible && c.v.paused) c.v.play().catch(() => {});
          else if ((!inView || !c.mesh.visible) && !c.v.paused) c.v.pause();
        }
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = 0;
      if (!inView) return;

      const target = readTarget();
      if (!initialized) {
        p = target;
        initialized = true;
      } else {
        p += (target - p) * 0.09;
        if (Math.abs(target - p) < 0.00005) p = target;
      }

      renderFrame(p);
      rafId = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      W = Math.max(1, Math.round(rect?.width || window.innerWidth));
      H = Math.max(1, Math.round(rect?.height || window.innerHeight));
      asp = W / H;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, W < 768 ? 1 : 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = asp < 0.9 ? 3 : 2;

      inView = isWrapperInViewport();
      if (initialized) {
        p = readTarget();
        renderFrame(p);
      }
      if (inView && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const hitTest = (clientX, clientY) => {
      if (p <= 0.86) return -1;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return -1;
      const nx = (clientX - rect.left) / rect.width - 0.5;
      const ny = 0.5 - (clientY - rect.top) / rect.height;

      for (const c of cards) {
        const g = c.rect;
        if (!g) continue;
        const x = nx * g.vw;
        const y = ny * g.vh;
        if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) {
          return c.i;
        }
      }
      return -1;
    };

    const onPointerMove = (e) => {
      const hitIdx = hitTest(e.clientX, e.clientY);
      hoveredCardIdx = hitIdx;
      const pillEl = hudRefs.cursorPill?.current;
      if (pillEl) {
        pillEl.style.opacity = hitIdx >= 0 ? "1" : "0";
        if (hitIdx >= 0) {
          pillEl.textContent = `${cards[hitIdx].title.toUpperCase()} ↗`;
          pillEl.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 16}px)`;
        }
      }
      canvas.style.cursor = hitIdx >= 0 ? "pointer" : "default";
    };

    const onClick = (e) => {
      const hitIdx = hitTest(e.clientX, e.clientY);
      if (hitIdx >= 0) {
        onSelectItem?.(hitIdx);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        inView = visible;
        if (visible) {
          if (!rafId) rafId = window.requestAnimationFrame(tick);
        } else {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          videos.forEach((v) => {
            if (!v.paused) v.pause();
          });
        }
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(wrapper);

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const onScrollWake = () => {
      if (isWrapperInViewport() && !inView) inView = true;
      if (inView && !rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScrollWake, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("click", onClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollWake);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("click", onClick);
      observer.disconnect();
      resizeObserver.disconnect();
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [items, wrapperRef, hudRefs, reducedMotion, onSelectItem, onGridActiveChange]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />;
}
