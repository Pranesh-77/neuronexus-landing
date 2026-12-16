/**
 * Procedural 16:10 archival placeholder generator for NEURONEXUS 1.0 Event Memories.
 * Produces cohesive Money Heist dark-and-crimson photography/video reel placeholders
 * with zero external dependencies until official event media URLs are supplied in eventData.js.
 */

function drawMotif(ctx, motif, w, h) {
  const cx = w * 0.5;
  const cy = h * 0.48;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (motif === "mask") {
    // Stylized Dalí mask contour silhouette
    ctx.strokeStyle = "rgba(229, 9, 20, 0.72)";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 115);
    ctx.bezierCurveTo(cx + 84, cy - 112, cx + 88, cy - 18, cx + 68, cy + 48);
    ctx.bezierCurveTo(cx + 46, cy + 106, cx + 18, cy + 125, cx, cy + 128);
    ctx.bezierCurveTo(cx - 18, cy + 125, cx - 46, cy + 106, cx - 68, cy + 48);
    ctx.bezierCurveTo(cx - 88, cy - 18, cx - 84, cy - 112, cx, cy - 115);
    ctx.stroke();

    // Signature upturned mustache
    ctx.strokeStyle = "rgba(248, 250, 252, 0.86)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy + 32);
    ctx.quadraticCurveTo(cx - 46, cy + 54, cx - 62, cy - 8);
    ctx.moveTo(cx + 6, cy + 32);
    ctx.quadraticCurveTo(cx + 46, cy + 54, cx + 62, cy - 8);
    ctx.stroke();

    // Eyes
    ctx.strokeStyle = "rgba(245, 158, 11, 0.85)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx - 28, cy - 32, 16, 10, -0.14, 0, Math.PI * 2);
    ctx.ellipse(cx + 28, cy - 32, 16, 10, 0.14, 0, Math.PI * 2);
    ctx.stroke();
  } else if (motif === "professor") {
    // Minimalist round spectacles
    ctx.strokeStyle = "rgba(248, 250, 252, 0.88)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 52, cy - 8, 38, 0, Math.PI * 2);
    ctx.arc(cx + 52, cy - 8, 38, 0, Math.PI * 2);
    ctx.moveTo(cx - 14, cy - 8);
    ctx.quadraticCurveTo(cx, cy - 22, cx + 14, cy - 8);
    ctx.stroke();

    ctx.strokeStyle = "rgba(229, 9, 20, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 52, cy - 8, 48, 0.4, 2.5);
    ctx.arc(cx + 52, cy - 8, 48, 0.6, 2.7);
    ctx.stroke();
  } else if (motif === "circuit") {
    // Glowing PCB / AI neural lattice
    ctx.strokeStyle = "rgba(229, 9, 20, 0.65)";
    ctx.lineWidth = 2.4;
    const nodes = [
      [cx - 140, cy - 45],
      [cx - 55, cy - 80],
      [cx + 45, cy - 60],
      [cx + 140, cy - 25],
      [cx - 90, cy + 45],
      [cx + 10, cy + 25],
      [cx + 105, cy + 68],
    ];
    for (let i = 0; i < nodes.length - 1; i += 1) {
      ctx.beginPath();
      ctx.moveTo(nodes[i][0], nodes[i][1]);
      ctx.lineTo(nodes[i + 1][0], nodes[i + 1][1]);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(nodes[0][0], nodes[0][1]);
    ctx.lineTo(nodes[4][0], nodes[4][1]);
    ctx.lineTo(nodes[5][0], nodes[5][1]);
    ctx.lineTo(nodes[2][0], nodes[2][1]);
    ctx.stroke();

    nodes.forEach(([nx, ny], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? "#FF1E27" : "#F59E0B";
      ctx.beginPath();
      ctx.arc(nx, ny, 6, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (motif === "crane") {
    // Crimson origami paper bird
    ctx.strokeStyle = "rgba(229, 9, 20, 0.9)";
    ctx.fillStyle = "rgba(229, 9, 20, 0.16)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 110, cy + 12);
    ctx.lineTo(cx - 18, cy - 75);
    ctx.lineTo(cx + 26, cy - 12);
    ctx.lineTo(cx + 115, cy - 52);
    ctx.lineTo(cx + 38, cy + 48);
    ctx.lineTo(cx - 32, cy + 72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (motif === "trophy") {
    // Stylized vault gold bullion prism
    ctx.strokeStyle = "#F59E0B";
    ctx.fillStyle = "rgba(245, 158, 11, 0.14)";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx - 95, cy + 48);
    ctx.lineTo(cx - 65, cy - 48);
    ctx.lineTo(cx + 65, cy - 48);
    ctx.lineTo(cx + 95, cy + 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(229, 9, 20, 0.7)";
    ctx.beginPath();
    ctx.moveTo(cx - 58, cy - 22);
    ctx.lineTo(cx + 58, cy - 22);
    ctx.stroke();
  } else {
    // Vault calibration crosshair rings (blueprint / vault / sprint)
    ctx.strokeStyle = "rgba(229, 9, 20, 0.68)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(245, 158, 11, 0.72)";
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy);
    ctx.lineTo(cx + 120, cy);
    ctx.moveTo(cx, cy - 110);
    ctx.lineTo(cx, cy + 110);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Renders an editorial NEURONEXUS 1.0 placeholder poster directly onto a 2D canvas.
 */
export function renderMemoryPosterCanvas(canvas, item, index) {
  const w = 960;
  const h = 600;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep obsidian + subtle radial crimson wash
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#09090d");
  bg.addColorStop(0.55, "#110608");
  bg.addColorStop(1, "#060608");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.52, h * 0.46, 20, w * 0.52, h * 0.46, w * 0.46);
  glow.addColorStop(0, "rgba(229, 9, 20, 0.22)");
  glow.addColorStop(0.55, "rgba(245, 158, 11, 0.06)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Blueprint hairline grid
  ctx.strokeStyle = "rgba(212, 212, 216, 0.06)";
  ctx.lineWidth = 1;
  for (let gx = 96; gx < w; gx += 192) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 120; gy < h; gy += 120) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Central heist silhouette artwork
  drawMotif(ctx, item.motif, w, h);

  // Archival top bar
  ctx.fillStyle = "#F59E0B";
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(item.code || `ARCHIVE 0${index + 1}`, 42, 54);

  const badgeLabel =
    item.mediaType === "video" ? "VIDEO PLACEHOLDER // MP4 SLOT" : "PHOTO PLACEHOLDER // IMG SLOT";
  ctx.font = '600 16px "JetBrains Mono", monospace';
  const badgeW = ctx.measureText(badgeLabel).width + 28;
  ctx.fillStyle = "rgba(229, 9, 20, 0.18)";
  ctx.strokeStyle = "rgba(229, 9, 20, 0.72)";
  ctx.lineWidth = 1.5;
  ctx.fillRect(w - badgeW - 42, 28, badgeW, 34);
  ctx.strokeRect(w - badgeW - 42, 28, badgeW, 34);
  ctx.fillStyle = "#F8FAFC";
  ctx.fillText(badgeLabel, w - badgeW - 28, 51);

  // Subtle corner frame marks
  ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(22, 50);
  ctx.lineTo(22, 22);
  ctx.lineTo(50, 22);
  ctx.moveTo(w - 50, h - 22);
  ctx.lineTo(w - 22, h - 22);
  ctx.lineTo(w - 22, h - 50);
  ctx.stroke();

  // Bottom vignette for crisp typography
  const footFade = ctx.createLinearGradient(0, h * 0.56, 0, h);
  footFade.addColorStop(0, "rgba(7, 7, 9, 0)");
  footFade.addColorStop(1, "rgba(7, 7, 9, 0.94)");
  ctx.fillStyle = footFade;
  ctx.fillRect(0, h * 0.56, w, h * 0.44);

  // Title & Timestamp
  ctx.fillStyle = "#F8FAFC";
  ctx.font = '700 46px "Oswald", "Inter Tight", sans-serif';
  ctx.fillText((item.title || "").toUpperCase(), 42, h - 72);

  ctx.fillStyle = "#D4D4D8";
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(`${item.timestamp || "NEURONEXUS 1.0"}  •  SVCE VAULT`, 42, h - 36);

  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.font = '700 22px "Oswald", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText("NEU₹ONEXUS 1.0", w - 42, h - 36);
  ctx.textAlign = "left";
}

const posterUrlCache = new Map();

export function getMemoryPosterDataUrl(item, index) {
  const key = `${item.id}-${item.motif}-${item.title}`;
  if (posterUrlCache.has(key)) return posterUrlCache.get(key);
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  renderMemoryPosterCanvas(canvas, item, index);
  const url = canvas.toDataURL("image/jpeg", 0.88);
  posterUrlCache.set(key, url);
  return url;
}
