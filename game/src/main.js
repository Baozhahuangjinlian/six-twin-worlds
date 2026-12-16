// main.js — boot, HUD wiring, scene chips, overlays, screenshot poses
// and a headless self-test (?test=1) that plays every scene end to end.

import { Game, formatTime } from "./engine.js";
import { Renderer } from "./render.js";
import { attachInput } from "./input.js";
import { SCENES } from "./scenes.js";
import { sfx } from "./audio.js";

const $ = (id) => document.getElementById(id);
const game = new Game();
const renderer = new Renderer($("panel-a"), $("panel-b"));
const view = { pointer: null, lens: false, keyboard: false, misses: [] };
const params = new URLSearchParams(location.search);
const shotMode = params.get("shot");

// Scale the fixed 1280x800 stage to the window.
function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 800);
  $("stage").style.transform = `scale(${scale})`;
}
addEventListener("resize", fitStage);
fitStage();

// Scene chips name all six worlds, so the game's breadth is always visible.
const chips = SCENES.map((scene, i) => {
  const btn = document.createElement("button");
  btn.textContent = `${i + 1}. ${scene.name}`;
  btn.addEventListener("click", () => gotoScene(i));
  $("chips").appendChild(btn);
  return btn;
});

function gotoScene(index) {
  game.loadScene(index);
  view.misses = [];
  hideCard();
  refreshHud();
}

function refreshHud() {
  $("level-name").textContent =
    `Scene ${game.sceneIndex + 1} of 6 · ${game.scene.name} — 60 differences in all`;
  $("left").textContent = `${game.left} LEFT`;
  $("time").textContent = formatTime(game.timeLeft);
  $("timer").classList.toggle("low", game.timeLeft <= 30 && game.state === "playing");
  $("score").textContent = game.score;
  $("streak").textContent = `×${game.streak}`;
  $("hint-btn").textContent = `Hint (${game.hintsLeft})`;
  $("lens-btn").classList.toggle("active", view.lens);
  $("pause-btn").textContent = game.state === "paused" ? "Resume" : "Pause";
  $("dots").innerHTML = game.scene.diffs
    .map((d) => `<i class="${game.found.has(d.id) ? "on" : ""}"></i>`).join("");
  chips.forEach((btn, i) => {
    btn.classList.toggle("here", i === game.sceneIndex);
    btn.classList.toggle("done", game.completed.has(i));
  });
  $("foundline").textContent = game.message || game.foundSentence();
}

function showCard(title, body, button, action) {
  $("card-title").textContent = title;
  $("card-body").innerHTML = body;
  const btn = $("card-btn");
  btn.textContent = button;
  btn.onclick = action;
  $("overlay").classList.add("show");
}
function hideCard() { $("overlay").classList.remove("show"); }

function onGuess(pointer) {
  const result = game.guess(pointer.x, pointer.y);
  if (result.kind === "found") sfx.found(game.streak);
  else if (result.kind === "miss") {
    sfx.miss();
    view.misses.push({ side: pointer.side, x: pointer.x, y: pointer.y, at: performance.now() });
  } else if (result.kind === "cleared") {
    sfx.cleared();
    const last = game.sceneIndex === SCENES.length - 1;
    showCard(
      `${game.scene.name} cleared!`,
      `All ten differences found with ${formatTime(game.timeLeft)} to spare.<br>` +
      `Time bonus +${result.bonus} · Score ${game.score} · Best streak ×${game.bestStreak}` +
      (last ? `<br><b>All six twin worlds explored — a master spotter!</b>` : ""),
      last ? "Play again from Harbor Dawn" : `Next: ${SCENES[game.sceneIndex + 1].name} ▸`,
      () => gotoScene(game.sceneIndex + 1),
    );
  }
  if (game.state === "timeup") onTimeUp();
  refreshHud();
}

function onTimeUp() {
  sfx.timeup();
  showCard(
    "Time up!",
    `The twins of ${game.scene.name} kept ${game.left} secret${game.left === 1 ? "" : "s"}.<br>` +
    `Score ${game.score} · Best streak ×${game.bestStreak}`,
    "Try this scene again",
    () => gotoScene(game.sceneIndex),
  );
}

const handlers = {
  guess: onGuess,
  hint() { if (game.useHint()) sfx.hint(); refreshHud(); },
  lens() { view.lens = !view.lens; refreshHud(); },
  pause() { game.togglePause(); refreshHud(); },
  restart() { gotoScene(game.sceneIndex); },
  mute() { sfx.toggleMute(); },
  scene: gotoScene,
};
attachInput([$("panel-a"), $("panel-b")], view, handlers);
$("hint-btn").addEventListener("click", handlers.hint);
$("lens-btn").addEventListener("click", handlers.lens);
$("pause-btn").addEventListener("click", handlers.pause);
$("restart-btn").addEventListener("click", handlers.restart);

// Screenshot poses: deterministic mid-hunt frames for the dossier.
// Every pose shows both pictures, found rings, several still hiding,
// and the remaining counter — the whole game in one glance.
function pose(sceneIndex, foundCount, opts = {}) {
  game.loadScene(sceneIndex);
  game.score = opts.score ?? 0;
  game.streak = opts.streak ?? 0;
  game.bestStreak = game.streak;
  game.timeLeft = opts.time ?? 134;
  game.hintsLeft = opts.hints ?? 3;
  for (const d of game.scene.diffs.slice(0, foundCount)) {
    game.found.add(d.id);
    game.foundOrder.push(d);
  }
  if (opts.hintOn) {
    game.hintId = game.scene.diffs[foundCount].id;
    game.hintUntil = performance.now() + 60000;
  }
  if (opts.pointer) view.pointer = opts.pointer;
  view.lens = Boolean(opts.lens);
  game.message = opts.message ?? "";
  refreshHud();
}

const POSES = {
  cover: () => pose(0, 5, {
    score: 1450, streak: 4, time: 134, hints: 3,
    pointer: { side: 1, x: 545, y: 590 },
    message: "Found: the sun became a crescent moon · one gull flew away · the big sail turned red · the boat was renamed · a lighthouse stripe turned blue — 5 still hiding…",
  }),
  market: () => pose(1, 4, {
    score: 980, streak: 3, time: 107, hints: 2, hintOn: true,
    pointer: { side: 1, x: 626, y: 516 },
    message: "The pulsing ring is hiding something… 6 differences still hide in the Night Market.",
  }),
  space: () => pose(2, 6, {
    score: 2210, streak: 6, time: 83, hints: 2, lens: true,
    pointer: { side: 1, x: 546, y: 586 },
    message: "Lens on: the airlock number changed. 4 differences still hide aboard the station.",
  }),
  reef: () => pose(5, 5, {
    score: 1730, streak: 5, time: 121, hints: 3,
    pointer: { side: 0, x: 625, y: 606 },
    message: "Found: one fish turned pink · the turtle lost shell spots · the seahorse swam off · bubbles rose · the lamp went dark — 5 still hiding…",
  }),
};

// Headless self-test: plays all six scenes through the real engine and
// input paths, then writes a JSON verdict into the DOM.
function selfTest() {
  const results = { scenes: [], ok: true };
  const probe = new Game();
  for (let s = 0; s < SCENES.length; s++) {
    probe.loadScene(s);
    const row = { scene: probe.scene.name, diffs: probe.scene.diffs.length, found: 0 };
    // a deliberate miss in a corner far from every difference
    const miss = probe.guess(4, 716);
    row.miss = miss.kind;
    row.timeAfterMiss = probe.timeLeft;
    const hint = probe.useHint();
    row.hint = hint ? hint.id : null;
    for (const d of [...probe.scene.diffs]) {
      const r = probe.guess(d.x, d.y);
      if (r.kind === "found" || r.kind === "cleared") row.found += 1;
    }
    row.state = probe.state;
    row.left = probe.left;
    if (row.found !== 10 || row.state !== "cleared" || row.miss !== "miss" || !row.hint) {
      results.ok = false;
    }
    results.scenes.push(row);
  }
  results.totalDiffs = results.scenes.reduce((n, r) => n + r.diffs, 0);
  results.score = probe.score;
  $("test-results").textContent = JSON.stringify(results);
  document.title = results.ok ? "SELFTEST OK" : "SELFTEST FAIL";
  return results;
}

if (params.get("test")) selfTest();
if (shotMode && POSES[shotMode]) POSES[shotMode]();
else if (params.get("scene")) pose(Number(params.get("scene")) - 1, 4, { score: 860, streak: 3, time: 118 });
refreshHud();

// Main loop: timer + repaint. Screenshot poses freeze the clock.
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!shotMode) {
    const was = game.state;
    game.tick(dt);
    if (was === "playing" && game.state === "timeup") onTimeUp();
    if (game.state === "playing") refreshHud();
  }
  renderer.draw(game, view, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
