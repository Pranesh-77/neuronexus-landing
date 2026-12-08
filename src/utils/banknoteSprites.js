/**
 * Pre-renders lightweight Money Heist banknote bitmaps (150x76) and a gold coin bitmap (36x36)
 * ONCE onto offscreen <canvas> elements at initialization for fast 60 FPS ctx.drawImage().
 */

export const NOTE_VARIANTS = ["professor", "dali", "mint"];

function bakeSingleBanknoteBitmap(variant) {
  const w = 150;
  const h = 76;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const c = off.getContext("2d");
  if (!c) return off;

  const isMint = variant === "mint";
  const isDali = variant === "dali";

  const bg = isMint ? "#181209" : isDali ? "#14080b" : "#100f15";
  const border = isMint ? "#F59E0B" : "#E50914";
  const accent = isMint ? "#F59E0B" : "#FF1E27";
  const ink = isMint ? "#FDE68A" : "#D4D4D8";
  const denom = isMint ? "500" : "100";
  const serial = isMint ? "RM-2027" : isDali ? "LC-SVCE" : "NN-2027";

  // Base substrate & guilloché border
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  c.strokeStyle = border;
  c.lineWidth = 2;
  c.strokeRect(1.5, 1.5, w - 3, h - 3);

  c.strokeStyle = "rgba(212, 212, 216, 0.38)";
  c.lineWidth = 0.8;
  c.strokeRect(5, 5, w - 10, h - 10);

  c.setLineDash([3, 2]);
  c.strokeStyle = border;
  c.globalAlpha = 0.55;
  c.strokeRect(8, 8, w - 16, h - 16);
  c.setLineDash([]);
  c.globalAlpha = 1;

  // Holographic foil strip
  c.fillStyle = isMint ? "rgba(245, 158, 11, 0.16)" : "rgba(255, 30, 39, 0.16)";
  c.fillRect(52, 5, 4, h - 10);

  // Corner denomination & ₹ medallions
  const drawBadge = (cx, cy, label, col) => {
    c.fillStyle = "#060608";
    c.beginPath();
    c.arc(cx, cy, 8, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = col;
    c.lineWidth = 1;
    c.stroke();
    c.fillStyle = col;
    c.font = 'bold 7.5px "JetBrains Mono", monospace';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(label, cx, cy + 0.5);
  };

  drawBadge(15, 15, denom, "#F8FAFC");
  drawBadge(w - 15, 15, "₹", accent);
  drawBadge(15, h - 15, "€", accent);
  drawBadge(w - 15, h - 15, denom, "#F8FAFC");

  // Header & serial
  c.fillStyle = ink;
  c.font = 'bold 6.8px "Oswald", sans-serif';
  c.textAlign = "center";
  c.fillText("MONEY HEIST // NEU₹ONEXUS", w / 2, 14);

  c.fillStyle = accent;
  c.font = '600 5.5px "JetBrains Mono", monospace';
  c.fillText(serial, 31, 56);

  // Left infinity watermark
  c.strokeStyle = "rgba(212, 212, 216, 0.72)";
  c.lineWidth = 1.4;
  c.beginPath();
  c.ellipse(26, 39, 5.5, 4, 0, 0, Math.PI * 2);
  c.ellipse(36, 39, 5.5, 4, 0, 0, Math.PI * 2);
  c.stroke();

  // Right portrait / Mint engraving
  c.strokeStyle = border;
  c.globalAlpha = 0.5;
  c.beginPath();
  c.ellipse(104, 41, 21, 18, 0, 0, Math.PI * 2);
  c.stroke();
  c.globalAlpha = 1;

  if (isMint) {
    // Royal Mint facade lines
    c.strokeStyle = ink;
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(85, 36);
    c.lineTo(104, 26);
    c.lineTo(123, 36);
    c.closePath();
    c.moveTo(85, 53);
    c.lineTo(123, 53);
    c.stroke();
    [91, 98, 104, 110, 117].forEach((x) => {
      c.fillStyle = x === 104 ? accent : "rgba(212,212,216,0.65)";
      c.fillRect(x - 1, 38, 2, 14);
    });
  } else if (isDali) {
    // Dalí mask portrait
    c.strokeStyle = ink;
    c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(104, 41, 11, 14, 0, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = accent;
    c.fillRect(97, 37, 4, 2);
    c.fillRect(107, 37, 4, 2);
    c.beginPath();
    c.moveTo(95, 44);
    c.quadraticCurveTo(104, 48, 113, 44);
    c.stroke();
  } else {
    // Professor glasses portrait
    c.strokeStyle = ink;
    c.lineWidth = 1.1;
    c.beginPath();
    c.ellipse(104, 41, 11, 14, 0, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#F8FAFC";
    c.strokeRect(94, 36, 8, 5.5);
    c.strokeRect(106, 36, 8, 5.5);
    c.strokeStyle = accent;
    c.beginPath();
    c.moveTo(102, 38.5);
    c.lineTo(106, 38.5);
    c.stroke();
  }

  return off;
}

function bakeGoldCoinBitmap() {
  const size = 36;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const c = off.getContext("2d");
  if (!c) return off;

  const r = 15;
  const cx = size / 2;
  const cy = size / 2;

  const grad = c.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, r);
  grad.addColorStop(0, "#FEF3C7");
  grad.addColorStop(0.5, "#F59E0B");
  grad.addColorStop(1, "#92400E");

  c.fillStyle = grad;
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = "#FDE68A";
  c.lineWidth = 1.5;
  c.stroke();

  c.fillStyle = "#451A03";
  c.font = 'bold 15px "JetBrains Mono", monospace';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("₹", cx, cy + 1);

  return off;
}

export function createHeistBitmapCache() {
  const bills = {};
  NOTE_VARIANTS.forEach((variant) => {
    bills[variant] = bakeSingleBanknoteBitmap(variant);
  });
  return {
    bills,
    coin: bakeGoldCoinBitmap(),
  };
}
