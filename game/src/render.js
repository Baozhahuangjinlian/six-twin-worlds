// render.js — paints both panels: scene art, found rings, hint pulse,
// mirrored crosshair, magnifier lens and wrong-click marks.

export const PANEL_W = 800;
export const PANEL_H = 720;

export class Renderer {
  constructor(canvasA, canvasB) {
    this.canvases = [canvasA, canvasB];
    this.ctxs = this.canvases.map((c) => c.getContext("2d"));
    this.offscreen = [document.createElement("canvas"), document.createElement("canvas")];
    for (const o of this.offscreen) { o.width = PANEL_W; o.height = PANEL_H; }
    this.sceneIndex = -1;
  }

  paintScenes(game) {
    if (this.sceneIndex === game.sceneIndex) return;
    this.sceneIndex = game.sceneIndex;
    const all = new Set(game.scene.diffs.map((d) => d.id));
    game.scene.paint(this.offscreen[0].getContext("2d"), () => false);
    game.scene.paint(this.offscreen[1].getContext("2d"), (id) => all.has(id));
  }

  draw(game, view, now) {
    this.paintScenes(game);
    for (let side = 0; side < 2; side++) {
      const ctx = this.ctxs[side];
      ctx.clearRect(0, 0, PANEL_W, PANEL_H);
      ctx.drawImage(this.offscreen[side], 0, 0);
      this.drawFoundRings(ctx, game, now);
      this.drawHint(ctx, game, now);
      this.drawMissMarks(ctx, view, side, now);
      if (view.pointer && view.lens) this.drawLens(ctx, side, view.pointer);
      if (view.pointer) this.drawCrosshair(ctx, view.pointer, side === view.pointer.side);
      if (game.state === "paused") this.drawVeil(ctx, "PAUSED");
    }
  }

  drawFoundRings(ctx, game, now) {
    for (const d of game.scene.diffs) {
      if (!game.found.has(d.id)) continue;
      const fresh = game.foundOrder[game.foundOrder.length - 1] === d;
      const pulse = fresh ? 1 + Math.sin(now / 160) * 0.05 : 1;
      const r = (d.r + 12) * pulse;
      ctx.strokeStyle = "rgba(30,26,16,0.55)";
      ctx.lineWidth = 11;
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#ffd75e";
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
      // green check badge at the ring's shoulder
      const bx = d.x + r * 0.72, by = d.y - r * 0.72;
      ctx.fillStyle = "#2fae62";
      ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bx - 8, by + 1); ctx.lineTo(bx - 2, by + 7); ctx.lineTo(bx + 9, by - 7);
      ctx.stroke();
    }
  }

  drawHint(ctx, game, now) {
    if (!game.hintId || now > game.hintUntil) return;
    const d = game.scene.diffs.find((x) => x.id === game.hintId);
    if (!d) return;
    for (let i = 0; i < 3; i++) {
      const phase = ((now / 700) + i / 3) % 1;
      ctx.strokeStyle = `rgba(255,215,94,${0.95 - phase * 0.8})`;
      ctx.lineWidth = 7 - phase * 4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r + 12 + phase * 30, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  drawMissMarks(ctx, view, side, now) {
    view.misses = view.misses.filter((m) => now - m.at < 900);
    for (const m of view.misses) {
      if (m.side !== side) continue;
      const fade = 1 - (now - m.at) / 900;
      ctx.strokeStyle = `rgba(255,90,80,${fade})`;
      ctx.lineWidth = 8; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x - 20, m.y - 20); ctx.lineTo(m.x + 20, m.y + 20);
      ctx.moveTo(m.x + 20, m.y - 20); ctx.lineTo(m.x - 20, m.y + 20);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,90,80,${fade * 0.6})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(m.x, m.y, 30, 0, Math.PI * 2); ctx.stroke();
    }
  }

  drawCrosshair(ctx, pointer, active) {
    const { x, y } = pointer;
    ctx.strokeStyle = active ? "rgba(255,215,94,0.95)" : "rgba(255,255,255,0.55)";
    ctx.lineWidth = active ? 4 : 3;
    ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 38, y); ctx.lineTo(x - 14, y);
    ctx.moveTo(x + 14, y); ctx.lineTo(x + 38, y);
    ctx.moveTo(x, y - 38); ctx.lineTo(x, y - 14);
    ctx.moveTo(x, y + 14); ctx.lineTo(x, y + 38);
    ctx.stroke();
    ctx.fillStyle = active ? "#ffd75e" : "rgba(255,255,255,0.7)";
    ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill();
  }

  drawLens(ctx, side, pointer) {
    const { x, y } = pointer;
    const R = 100, zoom = 2.1, src = (R * 2) / zoom;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = "#10131f";
    ctx.fillRect(x - R, y - R, R * 2, R * 2);
    ctx.drawImage(this.offscreen[side], x - src / 2, y - src / 2, src, src, x - R, y - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(20,16,8,0.6)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R + 5, 0, Math.PI * 2); ctx.stroke();
    // handle
    ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 17; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + R * 0.7, y + R * 0.7);
    ctx.lineTo(x + R * 0.7 + 56, y + R * 0.7 + 56);
    ctx.stroke();
  }

  drawVeil(ctx, label) {
    ctx.fillStyle = "rgba(12,10,24,0.62)";
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = "#ffd75e";
    ctx.font = "bold 64px Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(label, PANEL_W / 2, PANEL_H / 2);
  }
}
