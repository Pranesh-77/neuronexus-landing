import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/heistMotion";

const VERTEX_SHADER_SRC = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Shared GLSL preamble: hashed value noise, 6-octave fbm, and 2-level domain-warp helper
const GLSL_SHARED_PREAMBLE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_intensity;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    value += amp * vnoise(p);
    p = rot * p * 2.02 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return value;
}

vec2 domainWarp(vec2 p, float t, float amount) {
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0) + t * 0.07),
    fbm(p + vec2(5.2, 1.3) - t * 0.06)
  );
  vec2 r = vec2(
    fbm(p + 1.45 * q + vec2(1.7, 9.2) + t * 0.05),
    fbm(p + 1.45 * q + vec2(8.3, 2.8) - t * 0.04)
  );
  return p + amount * (r - 0.5);
}
`;

// Plasma shader body: four summed sines (x, y, x + y, distance) with light warp folded through a fifth
const FRAGMENT_SHADER_SRC = `
${GLSL_SHARED_PREAMBLE}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Subtle clock + smoothed pointer energy lift
  float t = u_time * 0.42;
  float pointerBoost = clamp(u_intensity, 0.0, 1.0);

  // Very light domain warp so plasma sine bands organically shimmer without dissolving
  vec2 wp = domainWarp(p * 1.35, t, 0.14 + 0.11 * pointerBoost);

  // 1) sin(x), 2) sin(y), 3) sin(x + y), 4) sin(distance from fixed focus)
  vec2 focus = vec2(-0.24, 0.16);
  float s1 = sin(wp.x * 5.2 + t * 1.15);
  float s2 = sin(wp.y * 4.8 - t * 0.92);
  float s3 = sin((wp.x + wp.y) * 3.85 + t * 0.74);
  float s4 = sin(length(wp - focus) * 7.4 - t * 1.32);

  float sumSines = (s1 + s2 + s3 + s4) * 0.25;

  // Fold summed sines through a fifth sine
  float folded = sin(sumSines * 3.14159265 * 1.65 + t * 0.48 + pointerBoost * 0.65);

  // Clean normalized energy + pointer proximity halo
  float band = 0.5 + 0.5 * folded;
  float ridge = pow(clamp(band, 0.0, 1.0), 1.85 - 0.35 * pointerBoost);

  vec2 m = (u_pointer - 0.5) * vec2(aspect, 1.0);
  float cursorDist = length(p - m);
  float cursorGlow = exp(-cursorDist * cursorDist * 4.2) * pointerBoost;

  // Committed Money Heist Crimson palette matching the footer CTA (#070203 ground, #8B0000 oxblood, #E50914 crimson)
  vec3 cGround   = vec3(0.0275, 0.0078, 0.0118); // #070203
  vec3 cOxblood  = vec3(0.5451, 0.0000, 0.0314); // #8B0008
  vec3 cCrimson  = vec3(0.8980, 0.0353, 0.0784); // #E50914
  vec3 cScarlet  = vec3(1.0000, 0.1450, 0.1650); // #FF252A hot crest

  // Keep palette strictly in deep obsidian -> oxblood -> #E50914 crimson (zero pink/purple wash)
  float oxbloodMix = smoothstep(0.18, 0.62, ridge + cursorGlow * 0.25);
  float crimsonMix = smoothstep(0.48, 0.90, ridge + cursorGlow * 0.38);
  float hotMix     = smoothstep(0.84, 0.99, ridge + cursorGlow * 0.50);

  vec3 col = mix(cGround, cOxblood, oxbloodMix * (0.72 + 0.22 * pointerBoost));
  col = mix(col, cCrimson, crimsonMix * (0.78 + 0.20 * pointerBoost));
  col = mix(col, cScarlet, hotMix * (0.45 + 0.38 * pointerBoost));

  // Subtle edge depth toward dark obsidian ground
  float radial = length(p);
  float edgeShade = smoothstep(1.36, 0.22, radial);
  col = mix(cGround, col, 0.48 + 0.52 * edgeShade);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function PlasmaShaderBackdrop({ pointerStateRef }) {
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const fallbackEl = fallbackRef.current;
    if (!canvas) return undefined;

    const showFallback = () => {
      canvas.hidden = true;
      if (fallbackEl) {
        fallbackEl.hidden = false;
        fallbackEl.classList.add("is-visible");
      }
    };

    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) ||
      canvas.getContext("experimental-webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
      });

    if (!gl) {
      showFallback();
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      showFallback();
      return undefined;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      showFallback();
      return undefined;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      showFallback();
      return undefined;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPointer = gl.getUniformLocation(program, "u_pointer");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");

    const syncSize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.floor(canvas.clientHeight || window.innerHeight));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    syncSize();
    window.addEventListener("resize", syncSize, { passive: true });

    const reducedMotion = prefersReducedMotion();
    const startMs = performance.now();
    let smoothedIntensity = 0;
    let smoothedX = 0.5;
    let smoothedY = 0.5;
    let rafId = 0;

    const draw = (nowMs) => {
      const state = pointerStateRef?.current;
      const targetIntensity = state?.active ? state.intensity : 0;
      const targetX = state?.active ? state.x : 0.5;
      const targetY = state?.active ? state.y : 0.5;

      // Smoothed pointer-intensity + slow relaxation when pointer leaves or pauses
      smoothedIntensity += (targetIntensity - smoothedIntensity) * 0.08;
      smoothedX += (targetX - smoothedX) * 0.09;
      smoothedY += (targetY - smoothedY) * 0.09;
      if (state && state.active) {
        state.intensity = Math.max(0.18, state.intensity * 0.965);
      }

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, reducedMotion ? 2.4 : (nowMs - startMs) * 0.001);
      gl.uniform2f(uPointer, smoothedX, 1.0 - smoothedY);
      gl.uniform1f(uIntensity, reducedMotion ? 0.12 : smoothedIntensity);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    if (reducedMotion) {
      // Single-frame reduced-motion path: draw once with zero continuous rAF loop
      draw(startMs);
    } else {
      // Render frame 0 synchronously on mount so WebGL plasma is visible immediately with zero blank flash
      draw(startMs);
      const loop = (now) => {
        draw(now);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncSize);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [pointerStateRef]);

  return (
    <>
      {/* Hidden No-WebGL Fallback Panel behind the full-bleed canvas */}
      <div
        ref={fallbackRef}
        hidden
        className="plasma-fallback-panel"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="plasma-shader-canvas"
        aria-hidden="true"
      />
    </>
  );
}
