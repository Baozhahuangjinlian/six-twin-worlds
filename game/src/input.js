// input.js — mouse and keyboard play. The pointer is mirrored on both
// pictures, so comparing the twins is a glance, not a memory test.

import { PANEL_W, PANEL_H } from "./render.js";

export function attachInput(canvases, view, handlers) {
  canvases.forEach((canvas, side) => {
    const toPanel = (event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        side,
        x: Math.min(PANEL_W, Math.max(0, ((event.clientX - rect.left) / rect.width) * PANEL_W)),
        y: Math.min(PANEL_H, Math.max(0, ((event.clientY - rect.top) / rect.height) * PANEL_H)),
      };
    };
    canvas.addEventListener("pointermove", (event) => { view.pointer = toPanel(event); });
    canvas.addEventListener("pointerleave", () => {
      if (view.pointer && view.pointer.side === side && !view.keyboard) view.pointer = null;
    });
    canvas.addEventListener("pointerdown", (event) => {
      view.pointer = toPanel(event);
      view.keyboard = false;
      handlers.guess(view.pointer);
    });
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    const ensurePointer = () => {
      if (!view.pointer) view.pointer = { side: 1, x: PANEL_W / 2, y: PANEL_H / 2 };
      view.keyboard = true;
      return view.pointer;
    };
    if (key.startsWith("arrow")) {
      const p = ensurePointer();
      if (key === "arrowleft") p.x = Math.max(0, p.x - step);
      if (key === "arrowright") p.x = Math.min(PANEL_W, p.x + step);
      if (key === "arrowup") p.y = Math.max(0, p.y - step);
      if (key === "arrowdown") p.y = Math.min(PANEL_H, p.y + step);
      event.preventDefault();
    } else if (key === "enter" || key === " ") {
      handlers.guess(ensurePointer());
      event.preventDefault();
    } else if (key === "tab") {
      const p = ensurePointer();
      p.side = p.side === 0 ? 1 : 0;
      event.preventDefault();
    } else if (key === "h") handlers.hint();
    else if (key === "l") handlers.lens();
    else if (key === "p") handlers.pause();
    else if (key === "r") handlers.restart();
    else if (key === "m") handlers.mute();
    else if (key >= "1" && key <= "6") handlers.scene(Number(key) - 1);
  });
}
