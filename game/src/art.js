// art.js — tiny canvas painting kit shared by every scene.
// All coordinates live in the panel's 800x720 logical space.

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 800, 720);
}

export function rect(ctx, x, y, w, h, color, r = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 6) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 5) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = "center", font = "Georgia, serif", weight = "bold") {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 52 * s, 24 * s, color);
  ellipse(ctx, x - 38 * s, y + 8 * s, 36 * s, 18 * s, color);
  ellipse(ctx, x + 40 * s, y + 8 * s, 38 * s, 19 * s, color);
  ellipse(ctx, x + 2 * s, y - 16 * s, 34 * s, 20 * s, color);
}

export function gull(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 13 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 13 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function lantern(ctx, x, y, r, color, glow = true) {
  if (glow) circ(ctx, x, y, r * 1.9, "rgba(255,190,80,0.16)");
  ellipse(ctx, x, y, r * 0.82, r, color);
  ctx.strokeStyle = "rgba(90,40,10,0.45)";
  ctx.lineWidth = 2.5;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r * 0.82 + 2, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r - 7, r * 0.68, 9, "#7a4a1e", 3);
  rect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 9, "#7a4a1e", 3);
  line(ctx, x, y + r + 7, x, y + r + 26, "#d94f3d", 4);
}

export function pine(ctx, x, y, s, color, trunk = "#5a3d24") {
  rect(ctx, x - 7 * s, y - 26 * s, 14 * s, 30 * s, trunk, 3);
  tri(ctx, x - 52 * s, y - 20 * s, x + 52 * s, y - 20 * s, x, y - 110 * s, color);
  tri(ctx, x - 42 * s, y - 74 * s, x + 42 * s, y - 74 * s, x, y - 152 * s, color);
  tri(ctx, x - 30 * s, y - 120 * s, x + 30 * s, y - 120 * s, x, y - 188 * s, color);
}

export function cat(ctx, x, y, s, body, patch) {
  ellipse(ctx, x, y, 44 * s, 30 * s, body);                       // body
  circ(ctx, x - 40 * s, y - 26 * s, 24 * s, body);                // head
  tri(ctx, x - 60 * s, y - 40 * s, x - 50 * s, y - 64 * s, x - 38 * s, y - 46 * s, body);
  tri(ctx, x - 34 * s, y - 48 * s, x - 24 * s, y - 66 * s, x - 16 * s, y - 42 * s, body);
  ctx.strokeStyle = body;                                          // tail
  ctx.lineWidth = 11 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 40 * s, y - 6 * s);
  ctx.quadraticCurveTo(x + 78 * s, y - 30 * s, x + 66 * s, y - 66 * s);
  ctx.stroke();
  if (patch) ellipse(ctx, x + 8 * s, y - 8 * s, 18 * s, 13 * s, patch);
  circ(ctx, x - 48 * s, y - 28 * s, 3.4 * s, "#22222e");          // eyes
  circ(ctx, x - 32 * s, y - 28 * s, 3.4 * s, "#22222e");
  tri(ctx, x - 44 * s, y - 18 * s, x - 36 * s, y - 18 * s, x - 40 * s, y - 12 * s, "#e88ca0");
}

export function fish(ctx, x, y, s, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 34, 17, color);
  tri(ctx, 30, 0, 56, -20, 56, 20, color);
  circ(ctx, -18, -4, 4, "#14202e");
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-4, 0, 13, -1.1, 1.1);
  ctx.stroke();
  ctx.restore();
}

export function bottle(ctx, x, y, w, h, color, label = "#f3ead2") {
  rect(ctx, x - w / 2, y - h, w, h, color, 7);
  rect(ctx, x - w * 0.22, y - h - 20, w * 0.44, 24, color, 4);
  rect(ctx, x - w * 0.3, y - h - 30, w * 0.6, 12, "#8a5a2b", 3);
  rect(ctx, x - w * 0.36, y - h * 0.62, w * 0.72, h * 0.34, label, 3);
}

export function jar(ctx, x, y, w, h, contents, lid = "#b8573f") {
  rect(ctx, x - w / 2, y - h, w, h, "rgba(220,235,240,0.85)", 8);
  rect(ctx, x - w / 2 + 5, y - h * 0.72, w - 10, h * 0.72 - 5, contents, 6);
  rect(ctx, x - w / 2 - 3, y - h - 12, w + 6, 14, lid, 4);
}

export function bookRow(ctx, x, y, widths, colors, h = 74) {
  let cx = x;
  widths.forEach((w, i) => {
    rect(ctx, cx, y - h + (i % 3) * 5, w, h - (i % 3) * 5, colors[i % colors.length], 3);
    rect(ctx, cx + 4, y - h + 14 + (i % 3) * 5, w - 8, 5, "rgba(255,255,255,0.5)");
    cx += w + 5;
  });
  return cx;
}

export function crate(ctx, x, y, s, color = "#a9743f") {
  rect(ctx, x - 40 * s, y - 64 * s, 80 * s, 64 * s, color, 4);
  ctx.strokeStyle = "rgba(70,40,15,0.55)";
  ctx.lineWidth = 4 * s;
  ctx.strokeRect(x - 40 * s, y - 64 * s, 80 * s, 64 * s);
  line(ctx, x - 40 * s, y - 64 * s, x + 40 * s, y, "rgba(70,40,15,0.4)", 4 * s);
  line(ctx, x + 40 * s, y - 64 * s, x - 40 * s, y, "rgba(70,40,15,0.4)", 4 * s);
}

export function clockFace(ctx, x, y, r, hourAngle, minuteAngle) {
  circ(ctx, x, y, r, "#f7efda");
  ring(ctx, x, y, r, "#6b4a26", 7);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8,
      x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92, "#6b4a26", 3.5);
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, "#33303e", 7);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.78, y - Math.cos(minuteAngle) * r * 0.78, "#33303e", 5);
  circ(ctx, x, y, 6, "#c0392b");
}

export function flagString(ctx, x1, y1, x2, y2, sag, colors, n = 9, flagColors = null) {
  ctx.strokeStyle = "rgba(40,30,20,0.65)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const color = flagColors && flagColors[i] ? flagColors[i] : colors[i % colors.length];
    if (color) tri(ctx, x - 17, y, x + 17, y, x, y + 38, color);
  }
}

export function waves(ctx, y, color, n = 14, seed = 0) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = 30 + ((i * 173 + seed * 61) % 740);
    const yy = y + ((i * 37 + seed * 19) % 90);
    ctx.beginPath();
    ctx.arc(x, yy, 17, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
}
