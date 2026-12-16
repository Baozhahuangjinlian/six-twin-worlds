// engine.js — game state: scenes, scoring, timer, hints, streaks.
// Pure logic with no DOM, so the self-test can play whole scenes headlessly.

import { SCENES } from "./scenes.js";

export const SCENE_TIME = 180; // seconds per scene
export const WRONG_COST = 5;   // seconds lost per wrong click
export const HINTS_PER_SCENE = 3;

export class Game {
  constructor() {
    this.score = 0;
    this.bestStreak = 0;
    this.completed = new Set();
    this.loadScene(0);
  }

  loadScene(index) {
    this.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
    this.scene = SCENES[this.sceneIndex];
    this.found = new Set();
    this.foundOrder = [];
    this.timeLeft = SCENE_TIME;
    this.hintsLeft = HINTS_PER_SCENE;
    this.streak = 0;
    this.misses = 0;
    this.state = "playing"; // playing | paused | cleared | timeup
    this.hintId = null;
    this.hintUntil = 0;
    this.lastFindAt = 0;
    this.message = "";
  }

  get left() {
    return this.scene.diffs.length - this.found.size;
  }

  // A guess at panel coordinates (either picture). Returns a result object.
  guess(x, y, now = performance.now()) {
    if (this.state !== "playing") return { kind: "ignored" };
    const hit = this.scene.diffs.find(
      (d) => !this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 14,
    );
    if (hit) {
      this.found.add(hit.id);
      this.foundOrder.push(hit);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const quick = now - this.lastFindAt < 6000 && this.lastFindAt > 0;
      const points = 100 + (this.streak - 1) * 25 + (quick ? 50 : 0);
      this.score += points;
      this.lastFindAt = now;
      if (this.hintId === hit.id) this.hintId = null;
      this.message = `Found: ${hit.label}! +${points}`;
      if (this.left === 0) {
        const bonus = Math.ceil(this.timeLeft) * 5;
        this.score += bonus;
        this.state = "cleared";
        this.completed.add(this.sceneIndex);
        return { kind: "cleared", diff: hit, points, bonus };
      }
      return { kind: "found", diff: hit, points };
    }
    // Clicking an already-found ring is not a miss.
    const already = this.scene.diffs.find(
      (d) => this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 14,
    );
    if (already) return { kind: "already", diff: already };
    this.misses += 1;
    this.streak = 0;
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_COST);
    this.message = `Nothing there — ${WRONG_COST} seconds gone. ${this.left} still hiding…`;
    if (this.timeLeft <= 0) this.state = "timeup";
    return { kind: "miss" };
  }

  useHint(now = performance.now()) {
    if (this.state !== "playing" || this.hintsLeft <= 0 || this.left === 0) return null;
    const remaining = this.scene.diffs.filter((d) => !this.found.has(d.id));
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - 40);
    this.hintId = pick.id;
    this.hintUntil = now + 2600;
    this.message = "The pulsing ring is hiding something…";
    return pick;
  }

  tick(dtSeconds) {
    if (this.state !== "playing") return;
    this.timeLeft -= dtSeconds;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.state = "timeup";
      this.message = "Time up — the twins keep their secrets this round.";
    }
  }

  togglePause() {
    if (this.state === "playing") this.state = "paused";
    else if (this.state === "paused") this.state = "playing";
    return this.state;
  }

  foundSentence() {
    if (this.foundOrder.length === 0) {
      return `Ten differences hide in the twin. Find them before the clock runs out.`;
    }
    const names = this.foundOrder.map((d) => d.label).join(" · ");
    return this.left > 0
      ? `Found so far: ${names} — ${this.left} still hiding…`
      : `Every difference found: ${names}.`;
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
