import React, { useEffect, useRef } from "react";

/**
 * Canvas-based FuzzyText glitch renderer adapted for React 19 + NEURONEXUS 2.0.
 * Supports multi-color text segments, DPR sharpness, IntersectionObserver pausing,
 * and prefers-reduced-motion fallback.
 */
export function FuzzyText({
  children,
  segments = null,
  fontSize = "clamp(2rem, 8vw, 8rem)",
  fontWeight = 900,
  fontFamily = "inherit",
  color = "#fff",
  enableHover = true,
  baseIntensity = 0.18,
  hoverIntensity = 0.5,
  fuzzRange = 22,
  fps = 60,
  direction = "horizontal",
  transitionDuration = 180,
  clickEffect = true,
  glitchMode = false,
  glitchInterval = 3200,
  glitchDuration = 180,
  gradient = null,
  letterSpacing = 0,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let animationFrameId = 0;
    let isCancelled = false;
    let glitchTimeoutId = 0;
    let glitchEndTimeoutId = 0;
    let clickTimeoutId = 0;
    let inView = true;
    let observer = null;
    let cleanupListeners = null;

    const reducedMotion = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    );

    const init = async () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const computedFontFamily =
        fontFamily === "inherit"
          ? window.getComputedStyle(canvas).fontFamily || "sans-serif"
          : fontFamily;
      const fontSizeStr = typeof fontSize === "number" ? `${fontSize}px` : fontSize;
      const fontString = `${fontWeight} ${fontSizeStr} ${computedFontFamily}`;

      try {
        await document.fonts.load(fontString);
      } catch {
        await document.fonts.ready;
      }

      if (isCancelled) return;

      let numericFontSize;
      if (typeof fontSize === "number") {
        numericFontSize = fontSize;
      } else {
        const temp = document.createElement("span");
        temp.style.fontSize = fontSize;
        temp.style.fontFamily = computedFontFamily;
        temp.style.fontWeight = String(fontWeight);
        temp.style.position = "absolute";
        temp.style.visibility = "hidden";
        document.body.appendChild(temp);
        numericFontSize = parseFloat(window.getComputedStyle(temp).fontSize) || 64;
        document.body.removeChild(temp);
      }

      const resolvedSegments =
        Array.isArray(segments) && segments.length > 0
          ? segments
          : [{ text: React.Children.toArray(children).join(""), color }];

      const fullText = resolvedSegments.map((s) => s.text).join("");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const drawFont = `${fontWeight} ${numericFontSize}px ${computedFontFamily}`;
      offCtx.font = drawFont;
      offCtx.textBaseline = "alphabetic";

      let totalWidth = 0;
      if (letterSpacing !== 0) {
        for (const char of fullText) {
          totalWidth += offCtx.measureText(char).width + letterSpacing;
        }
        totalWidth -= letterSpacing;
      } else {
        totalWidth = offCtx.measureText(fullText).width;
      }

      const metrics = offCtx.measureText(fullText);
      const actualLeft = Math.max(0, metrics.actualBoundingBoxLeft ?? 0);

      // Measure cumulative width using the exact same segment/character loop as fillText
      let measuredAdvanceW = 0;
      let lastSegMetrics = metrics;
      for (const seg of resolvedSegments) {
        if (letterSpacing !== 0) {
          for (const char of seg.text) {
            const cm = offCtx.measureText(char);
            measuredAdvanceW += cm.width + letterSpacing;
            lastSegMetrics = cm;
          }
        } else {
          const sm = offCtx.measureText(seg.text);
          measuredAdvanceW += sm.width;
          lastSegMetrics = sm;
        }
      }
      if (letterSpacing !== 0 && fullText.length > 0) {
        measuredAdvanceW -= letterSpacing;
      }

      const fullRightEdge =
        actualLeft + (metrics.actualBoundingBoxRight ?? metrics.width);
      const segRightEdge =
        actualLeft +
        measuredAdvanceW +
        Math.max(0, (lastSegMetrics.actualBoundingBoxRight ?? 0) - (lastSegMetrics.width ?? 0));

      const actualAscent = metrics.actualBoundingBoxAscent ?? numericFontSize * 0.85;
      const actualDescent = metrics.actualBoundingBoxDescent ?? numericFontSize * 0.16;
      const textBoundingWidth = Math.ceil(Math.max(totalWidth, fullRightEdge, segRightEdge));
      const topBuffer = 4;
      const bottomBuffer = 8;
      const tightHeight = Math.ceil(actualAscent + actualDescent) + topBuffer + bottomBuffer;

      const xOffset = 10;
      const extraRightBuffer = 18;
      const extraWidthBuffer = xOffset + extraRightBuffer;
      const logicalOffW = textBoundingWidth + extraWidthBuffer;
      const logicalOffH = tightHeight;

      offscreen.width = Math.ceil(logicalOffW * dpr);
      offscreen.height = Math.ceil(logicalOffH * dpr);
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.font = drawFont;
      offCtx.textBaseline = "alphabetic";

      let cursorX = letterSpacing !== 0 ? xOffset : xOffset + actualLeft;
      const baselineY = actualAscent + topBuffer;

      if (gradient && Array.isArray(gradient) && gradient.length >= 2) {
        const grad = offCtx.createLinearGradient(0, 0, logicalOffW, 0);
        gradient.forEach((c, i) => grad.addColorStop(i / (gradient.length - 1), c));
        offCtx.fillStyle = grad;
        for (const seg of resolvedSegments) {
          if (letterSpacing !== 0) {
            for (const char of seg.text) {
              offCtx.fillText(char, cursorX, baselineY);
              cursorX += offCtx.measureText(char).width + letterSpacing;
            }
          } else {
            offCtx.fillText(seg.text, cursorX, baselineY);
            cursorX += offCtx.measureText(seg.text).width;
          }
        }
      } else {
        for (const seg of resolvedSegments) {
          offCtx.fillStyle = seg.color || color;
          if (letterSpacing !== 0) {
            for (const char of seg.text) {
              offCtx.fillText(char, cursorX, baselineY);
              cursorX += offCtx.measureText(char).width + letterSpacing;
            }
          } else {
            offCtx.fillText(seg.text, cursorX, baselineY);
            cursorX += offCtx.measureText(seg.text).width;
          }
        }
      }

      const horizontalMargin = Math.ceil(fuzzRange * 0.65) + 8;
      const verticalMargin =
        direction === "vertical" || direction === "both"
          ? Math.ceil(fuzzRange * 0.4) + 6
          : 4;

      const logicalCanvasW = logicalOffW + horizontalMargin * 2;
      const logicalCanvasH = logicalOffH + verticalMargin * 2;

      canvas.width = Math.ceil(logicalCanvasW * dpr);
      canvas.height = Math.ceil(logicalCanvasH * dpr);
      canvas.style.width = `${logicalCanvasW}px`;
      canvas.style.height = `${logicalCanvasH}px`;
      canvas.style.marginLeft = `-${horizontalMargin + xOffset}px`;
      canvas.style.maxWidth = `calc(100% + ${horizontalMargin * 2 + extraWidthBuffer}px)`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(horizontalMargin, verticalMargin);

      if (reducedMotion) {
        ctx.drawImage(
          offscreen,
          0,
          0,
          offscreen.width,
          offscreen.height,
          0,
          0,
          logicalOffW,
          logicalOffH
        );
        return;
      }

      const interactiveLeft = horizontalMargin + xOffset;
      const interactiveTop = verticalMargin;
      const interactiveRight = interactiveLeft + textBoundingWidth;
      const interactiveBottom = interactiveTop + logicalOffH;

      let isHovering = false;
      let isClicking = false;
      let isGlitching = false;
      let currentIntensity = baseIntensity;
      let targetIntensity = baseIntensity;
      let lastFrameTime = 0;
      const frameDuration = 1000 / fps;

      const scheduleGlitch = () => {
        if (!glitchMode || isCancelled) return;
        glitchTimeoutId = window.setTimeout(() => {
          if (isCancelled) return;
          isGlitching = true;
          glitchEndTimeoutId = window.setTimeout(() => {
            isGlitching = false;
            scheduleGlitch();
          }, glitchDuration);
        }, glitchInterval);
      };

      if (glitchMode) scheduleGlitch();

      const run = (timestamp) => {
        animationFrameId = 0;
        if (isCancelled || !inView) return;

        if (timestamp - lastFrameTime < frameDuration) {
          animationFrameId = window.requestAnimationFrame(run);
          return;
        }
        lastFrameTime = timestamp;

        ctx.clearRect(
          -horizontalMargin,
          -verticalMargin,
          logicalCanvasW,
          logicalCanvasH
        );

        if (isClicking || isGlitching) {
          targetIntensity = 0.85;
        } else if (isHovering) {
          targetIntensity = hoverIntensity;
        } else {
          targetIntensity = baseIntensity;
        }

        if (transitionDuration > 0) {
          const step = 1 / Math.max(1, transitionDuration / frameDuration);
          if (currentIntensity < targetIntensity) {
            currentIntensity = Math.min(currentIntensity + step, targetIntensity);
          } else if (currentIntensity > targetIntensity) {
            currentIntensity = Math.max(currentIntensity - step, targetIntensity);
          }
        } else {
          currentIntensity = targetIntensity;
        }

        // Draw horizontal scanline slices with GPU-fast strip blit
        for (let j = 0; j < logicalOffH; j += 2) {
          let dx = 0;
          let dy = 0;
          if (direction === "horizontal" || direction === "both") {
            dx = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange);
          }
          if (direction === "vertical" || direction === "both") {
            dy = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange * 0.45);
          }
          const sliceH = Math.min(2, logicalOffH - j);
          ctx.drawImage(
            offscreen,
            0,
            j * dpr,
            offscreen.width,
            sliceH * dpr,
            dx,
            j + dy,
            logicalOffW,
            sliceH
          );
        }

        animationFrameId = window.requestAnimationFrame(run);
      };

      const startLoop = () => {
        if (!isCancelled && inView && !animationFrameId) {
          animationFrameId = window.requestAnimationFrame(run);
        }
      };

      observer = new IntersectionObserver(
        ([entry]) => {
          inView = Boolean(entry?.isIntersecting);
          if (inView) {
            startLoop();
          } else if (animationFrameId) {
            window.cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
      startLoop();

      const isInsideTextArea = (x, y) =>
        x >= interactiveLeft &&
        x <= interactiveRight &&
        y >= interactiveTop &&
        y <= interactiveBottom;

      const handleMouseMove = (e) => {
        if (!enableHover) return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = rect.width ? logicalCanvasW / rect.width : 1;
        const scaleY = rect.height ? logicalCanvasH / rect.height : 1;
        isHovering = isInsideTextArea(
          (e.clientX - rect.left) * scaleX,
          (e.clientY - rect.top) * scaleY
        );
      };

      const handleMouseLeave = () => {
        isHovering = false;
      };

      const handleClick = () => {
        if (!clickEffect) return;
        isClicking = true;
        window.clearTimeout(clickTimeoutId);
        clickTimeoutId = window.setTimeout(() => {
          isClicking = false;
        }, 160);
      };

      if (enableHover) {
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseleave", handleMouseLeave);
      }
      if (clickEffect) {
        canvas.addEventListener("click", handleClick);
      }

      cleanupListeners = () => {
        if (enableHover) {
          canvas.removeEventListener("mousemove", handleMouseMove);
          canvas.removeEventListener("mouseleave", handleMouseLeave);
        }
        if (clickEffect) {
          canvas.removeEventListener("click", handleClick);
        }
      };
    };

    init();

    return () => {
      isCancelled = true;
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(glitchTimeoutId);
      window.clearTimeout(glitchEndTimeoutId);
      window.clearTimeout(clickTimeoutId);
      observer?.disconnect();
      cleanupListeners?.();
    };
  }, [
    children,
    segments,
    fontSize,
    fontWeight,
    fontFamily,
    color,
    enableHover,
    baseIntensity,
    hoverIntensity,
    fuzzRange,
    fps,
    direction,
    transitionDuration,
    clickEffect,
    glitchMode,
    glitchInterval,
    glitchDuration,
    gradient,
    letterSpacing,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`block select-none ${clickEffect ? "cursor-pointer" : ""} ${className}`}
    />
  );
}

export default FuzzyText;
