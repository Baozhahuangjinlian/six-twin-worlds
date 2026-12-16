// scenes.js — six hand-painted twin worlds, ten fair differences each.
// paint(ctx, ch): ch(id) is true on the twin panel for that difference,
// so the two pictures differ exactly where the game hid an edit.

import {
  sky, rect, circ, ring, ellipse, tri, poly, line, text, star, cloud, gull,
  lantern, pine, cat, fish, bottle, jar, bookRow, crate, clockFace, flagString, waves,
} from "./art.js";

const D = (id, x, y, r, label) => ({ id, x, y, r, label });

// ---------------------------------------------------------------- Harbor Dawn
function paintHarbor(ctx, ch) {
  sky(ctx, [[0, "#8ec9e8"], [0.42, "#f7d9a8"], [0.62, "#f9c489"], [1, "#f9c489"]]);
  if (ch("sun")) { // the sun slipped into a crescent moon
    circ(ctx, 150, 130, 52, "#f4ecd2");
    circ(ctx, 178, 116, 46, "#a8cfe4");
    star(ctx, 96, 84, 13, "#fff6d8"); star(ctx, 214, 196, 10, "#fff6d8");
  } else {
    circ(ctx, 150, 130, 66, "rgba(255,214,110,0.4)");
    circ(ctx, 150, 130, 50, "#ffd75e");
    circ(ctx, 150, 130, 40, "#ffe89a");
  }
  cloud(ctx, 372, 96, 1, "rgba(255,250,238,0.95)");
  cloud(ctx, 606, 66, 0.72, "rgba(255,250,238,0.9)");
  cloud(ctx, 66, 238, 0.62, "rgba(255,244,224,0.85)");
  gull(ctx, 452, 196, 1, "#3d5a73");
  if (!ch("gull")) gull(ctx, 500, 150, 1.15, "#33506a");
  gull(ctx, 556, 208, 0.85, "#3d5a73");
  // far hills + sea
  poly(ctx, [[0, 432], [150, 372], [320, 424], [470, 384], [800, 436], [800, 470], [0, 470]], "#7fae9b");
  rect(ctx, 0, 452, 800, 268, "#2e7fa8");
  rect(ctx, 0, 452, 800, 16, "#57b6d9");
  waves(ctx, 500, "rgba(255,255,255,0.5)", 16, 1);
  waves(ctx, 610, "rgba(255,255,255,0.35)", 12, 4);
  ellipse(ctx, 150, 560, 90, 12, "rgba(255,215,110,0.35)");
  ellipse(ctx, 150, 610, 64, 10, "rgba(255,215,110,0.28)");
  // lighthouse on its rock
  poly(ctx, [[588, 720], [640, 500], [716, 500], [772, 720]], "#5d6b7a");
  poly(ctx, [[640, 500], [716, 500], [700, 720], [656, 720]], "#6d7d8d");
  const stripe = ch("stripe") ? "#2e6fd9" : "#d94f3d";
  poly(ctx, [[636, 500], [720, 500], [712, 420], [644, 420]], "#f7efda");
  poly(ctx, [[644, 420], [712, 420], [706, 356], [650, 356]], stripe);
  poly(ctx, [[650, 356], [706, 356], [700, 296], [656, 296]], "#f7efda");
  poly(ctx, [[656, 296], [700, 296], [696, 248], [660, 248]], stripe);
  rect(ctx, 664, 452, 28, 46, "#4a3421", 12);
  circ(ctx, 678, 326, 13, "#33506a"); ring(ctx, 678, 326, 13, "#f7efda", 4);
  rect(ctx, 648, 232, 60, 18, "#33303e", 4);
  if (ch("lamp")) {
    rect(ctx, 660, 186, 36, 48, "#4a4a5e", 4);
    circ(ctx, 678, 210, 11, "#8d99ae");
  } else {
    poly(ctx, [[656, 234], [430, 160], [430, 262]], "rgba(255,231,150,0.35)");
    rect(ctx, 660, 186, 36, 48, "#33303e", 4);
    circ(ctx, 678, 210, 15, "#ffe89a");
    circ(ctx, 678, 210, 26, "rgba(255,232,150,0.45)");
  }
  tri(ctx, 646, 188, 710, 188, 678, 150, "#d94f3d");
  // sailboat
  line(ctx, 305, 300, 305, 492, "#6b4a26", 8);
  if (ch("sail")) {
    tri(ctx, 314, 308, 314, 470, 416, 470, "#e4572e");
    tri(ctx, 314, 356, 314, 412, 378, 412, "#f7efda");
  } else {
    tri(ctx, 314, 308, 314, 470, 416, 470, "#fbf6e9");
    tri(ctx, 314, 356, 314, 412, 378, 412, "#f2c14e");
  }
  tri(ctx, 296, 330, 296, 470, 222, 470, "#f2e3c2");
  poly(ctx, [[214, 492], [404, 492], [372, 544], [248, 544]], "#8a4b2a");
  rect(ctx, 214, 484, 190, 14, "#6b3a20", 4);
  text(ctx, ch("name") ? "MAX" : "MIA", 308, 518, 30, "#f7efda");
  circ(ctx, 262, 470, 15, "#d94f3d"); ring(ctx, 262, 470, 15, "#f7efda", 6);
  ellipse(ctx, 308, 562, 108, 11, "rgba(20,60,90,0.35)");
  // little rowing boat
  poly(ctx, [[452, 520], [540, 520], [518, 552], [472, 552]], "#2e8b6e");
  rect(ctx, 452, 512, 88, 11, "#1f6b52", 4);
  line(ctx, 512, 512, 556, 478, "#6b4a26", 6);
  circ(ctx, 490, 496, 13, "#f2c094"); rect(ctx, 478, 506, 24, 16, "#e4572e", 5);
  // buoy + jumping fish
  const buoy = ch("buoy") ? "#2ec4b6" : "#e4572e";
  poly(ctx, [[522, 618], [568, 618], [556, 566], [534, 566]], buoy);
  rect(ctx, 528, 588, 34, 12, "#f7efda");
  circ(ctx, 545, 556, 10, buoy);
  ellipse(ctx, 545, 626, 40, 8, "rgba(20,60,90,0.35)");
  if (ch("fish")) {
    fish(ctx, 438, 636, 1.15, "#f2a03d", -1);
    circ(ctx, 404, 668, 7, "rgba(255,255,255,0.8)");
    circ(ctx, 470, 672, 5, "rgba(255,255,255,0.8)");
  }
  // pier, crates, flag
  rect(ctx, 0, 640, 300, 18, "#7a5230");
  for (const px of [24, 96, 168, 252]) rect(ctx, px, 640, 16, 80, "#5f3f24");
  crate(ctx, 66, 640, 1);
  if (!ch("crate")) crate(ctx, 132, 640, 1);
  crate(ctx, 99, 576, 0.92);
  barrel(ctx, 196, 640);
  line(ctx, 228, 640, 228, 486, "#5f3f24", 7);
  tri(ctx, 228, 490, 228, 534, 292, 512, ch("flag") ? "#7b4fd9" : "#2ec4b6");
  circ(ctx, 228, 482, 8, "#c9a227");
  cat(ctx, 268, 618, 0.62, "#e8913d", "#f7efda");
}
function barrel(ctx, x, y) {
  ellipse(ctx, x, y - 34, 27, 36, "#9a6a3a");
  rect(ctx, x - 27, y - 56, 54, 8, "#5f3f24");
  rect(ctx, x - 27, y - 22, 54, 8, "#5f3f24");
}

// -------------------------------------------------------------- Night Market
function paintMarket(ctx, ch) {
  sky(ctx, [[0, "#141a38"], [0.6, "#232a52"], [1, "#2e2a52"]]);
  for (let i = 0; i < 46; i++) {
    const x = (i * 167) % 800, y = (i * 89) % 300;
    circ(ctx, x, y, i % 5 === 0 ? 3 : 1.8, "rgba(255,246,216,0.85)");
  }
  if (ch("moon")) {
    circ(ctx, 688, 104, 44, "#f4ecd2");
    circ(ctx, 674, 92, 8, "#ddd2b2"); circ(ctx, 700, 120, 6, "#ddd2b2");
  } else {
    circ(ctx, 688, 104, 42, "#f4ecd2");
    circ(ctx, 714, 90, 38, "#1a2044");
  }
  // rooftops silhouette
  poly(ctx, [[0, 330], [90, 268], [190, 330], [300, 282], [420, 330], [540, 276], [660, 330], [800, 290], [800, 720], [0, 720]], "#1c2145");
  // lantern strings
  flagString(ctx, 26, 120, 420, 84, 66, ["#e4572e", "#f2c14e", "#2ec4b6", "#e88ca0"], 9,
    ch("flag") ? [null, "#f2c14e", "#2ec4b6", "#e88ca0", "#e4572e", "#f2c14e", "#2ec4b6", "#e88ca0", "#e4572e"] : null);
  lantern(ctx, 118, 196, 30, "#e4572e");
  lantern(ctx, 262, 168, 26, "#f2c14e");
  lantern(ctx, 404, 186, 34, ch("lantern") ? "#2ec4b6" : "#e88ca0");
  lantern(ctx, 548, 162, 26, "#f2c14e");
  lantern(ctx, 660, 212, 28, "#e4572e");
  if (ch("balloon")) {
    ellipse(ctx, 566, 300, 34, 42, "#7b4fd9");
    tri(ctx, 558, 340, 574, 340, 566, 354, "#5b38a8");
    ctx.strokeStyle = "#cfc4a5"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(566, 354);
    ctx.quadraticCurveTo(552, 392, 566, 428); ctx.stroke();
    ellipse(ctx, 552, 282, 10, 16, "rgba(255,255,255,0.4)");
  }
  // left stall
  rect(ctx, 56, 420, 300, 230, "#4a3220");
  rect(ctx, 56, 420, 300, 22, "#6b4a26");
  const awn = ch("awning") ? "#2e6fd9" : "#c0392b";
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[44 + i * 54, 420], [98 + i * 54, 420], [88 + i * 54, 356], [58 + i * 54, 356]],
      i % 2 ? "#f7efda" : awn);
  }
  rect(ctx, 116, 286, 180, 56, "#2e7d5b", 10);
  ring(ctx, 206, 314, 0, "#000", 0);
  ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 3;
  ctx.strokeRect(124, 293, 164, 42);
  text(ctx, ch("sign") ? "PEA" : "TEA", 206, 315, 40, "#ffd75e");
  line(ctx, 140, 286, 140, 262, "#8a5a2b", 5); line(ctx, 272, 286, 272, 262, "#8a5a2b", 5);
  // counter goods: jars, bowls, steamer
  jar(ctx, 104, 560, 44, 62, "#e8913d");
  jar(ctx, 160, 560, 44, 62, "#7fb069");
  jar(ctx, 216, 560, 44, 62, "#c0392b");
  ellipse(ctx, 300, 548, 42, 16, "#d9d3c3");
  ellipse(ctx, 300, 534, 42, 15, "#efe8d8");
  ellipse(ctx, 300, 520, 42, 15, "#d9d3c3");
  steam(ctx, 300, 492);
  rect(ctx, 70, 566, 272, 16, "#6b4a26");
  lantern(ctx, 86, 470, 20, "#f2c14e");
  lantern(ctx, 326, 470, 20, "#e4572e");
  // right stall with lit window
  rect(ctx, 486, 430, 268, 220, "#3d2c46");
  poly(ctx, [[470, 430], [770, 430], [724, 362], [516, 362]], "#5b38a8");
  rect(ctx, 516, 362, 208, 14, "#ffd75e");
  rect(ctx, 580, 470, 92, 92, ch("window") ? "#2a2f4a" : "#ffd98a", 6);
  line(ctx, 626, 470, 626, 562, "#3d2c46", 7);
  line(ctx, 580, 516, 672, 516, "#3d2c46", 7);
  if (!ch("window")) cat(ctx, 626, 540, 0.5, "#33303e", null);
  text(ctx, "SILK", 626, 446, 26, "#ffd75e");
  for (let i = 0; i < 4; i++) {
    rect(ctx, 502 + i * 30, 586, 22, 64, ["#e88ca0", "#2ec4b6", "#f2c14e", "#7b4fd9"][i], 4);
  }
  lantern(ctx, 730, 500, 24, "#2ec4b6");
  // ground, fruit crates, drum, cat
  rect(ctx, 0, 650, 800, 70, "#241d3d");
  ellipse(ctx, 400, 676, 330, 26, "rgba(255,190,80,0.13)");
  crate(ctx, 428, 700, 1.05);
  const fruit = ch("fruit") ? "#f28c28" : "#d94f3d";
  for (const [fx, fy] of [[398, 628], [428, 618], [458, 628], [413, 606], [443, 606]]) {
    circ(ctx, fx, fy, 17, fruit);
    line(ctx, fx, fy - 16, fx + 5, fy - 26, "#4a7c3a", 4);
  }
  const drumX = ch("drum") ? 706 : 656;
  ellipse(ctx, drumX, 648, 44, 18, "#f2e3c2");
  rect(ctx, drumX - 44, 648, 88, 52, "#c0392b");
  ellipse(ctx, drumX, 700, 44, 14, "#96281b");
  line(ctx, drumX - 44, 662, drumX + 44, 686, "#ffd75e", 4);
  line(ctx, drumX + 44, 662, drumX - 44, 686, "#ffd75e", 4);
  if (!ch("cat")) cat(ctx, 128, 676, 0.85, "#8d99ae", "#f7efda");
  crate(ctx, 128, 712, 0.8);
  lantern(ctx, 356, 668, 18, "#e88ca0");
}
function steam(ctx, x, y) {
  ctx.strokeStyle = "rgba(240,240,250,0.75)";
  ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const dx of [-20, 0, 20]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.quadraticCurveTo(x + dx - 12, y - 26, x + dx, y - 48);
    ctx.stroke();
  }
}

// ------------------------------------------------------------ Space Station
function paintSpace(ctx, ch) {
  sky(ctx, [[0, "#070b24"], [0.7, "#101736"], [1, "#18204a"]]);
  for (let i = 0; i < 90; i++) {
    const x = (i * 137 + 40) % 800, y = (i * 83 + 20) % 640;
    circ(ctx, x, y, i % 7 === 0 ? 3 : 1.7, i % 4 === 0 ? "#ffe89a" : "#dfe8ff");
  }
  if (!ch("star")) star(ctx, 178, 128, 22, "#ffe89a");
  if (ch("comet")) {
    circ(ctx, 442, 118, 13, "#bfe8ff");
    poly(ctx, [[442, 106], [442, 130], [348, 168]], "rgba(140,210,255,0.5)");
    poly(ctx, [[442, 110], [442, 126], [372, 150]], "rgba(220,245,255,0.65)");
  }
  // ringed planet
  circ(ctx, 196, 268, 104, "#7b6fd9");
  circ(ctx, 196, 268, 104, "rgba(0,0,0,0)");
  ellipse(ctx, 160, 232, 62, 30, "#9488e8", -0.4);
  ellipse(ctx, 236, 316, 54, 24, "#5f52b8", -0.4);
  circ(ctx, 246, 214, 22, "#a79bf0");
  circ(ctx, 140, 318, 15, "#5f52b8");
  if (ch("ring")) {
    ctx.strokeStyle = "#f2c14e"; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.ellipse(196, 282, 168, 42, -0.22, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#e88ca0"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(196, 282, 188, 48, -0.22, 0, Math.PI * 2); ctx.stroke();
    circ(ctx, 196, 268, 104, "rgba(123,111,217,0.0)");
    ellipse(ctx, 196, 240, 100, 62, "rgba(0,0,0,0)");
    // repaint top of planet over the ring's back half
    ctx.save();
    ctx.beginPath(); ctx.rect(60, 130, 272, 150); ctx.clip();
    circ(ctx, 196, 268, 104, "#7b6fd9");
    ellipse(ctx, 160, 232, 62, 30, "#9488e8", -0.4);
    circ(ctx, 246, 214, 22, "#a79bf0");
    ctx.restore();
  }
  circ(ctx, 356, 148, 26, "#d9d3c3");
  circ(ctx, 346, 140, 7, "#b8b0a0"); circ(ctx, 364, 158, 5, "#b8b0a0");
  // satellite
  const satX = ch("satellite") ? 692 : 636;
  rect(ctx, satX - 26, 118, 52, 40, "#c8d2e0", 6);
  rect(ctx, satX - 96, 126, 62, 24, "#2e6fd9", 4);
  rect(ctx, satX + 34, 126, 62, 24, "#2e6fd9", 4);
  line(ctx, satX, 118, satX, 88, "#c8d2e0", 5);
  circ(ctx, satX, 82, 8, "#e4572e");
  circ(ctx, satX, 138, 10, "#ffd75e");
  // rocket
  ctx.save();
  ctx.translate(622, 356); ctx.rotate(0.5);
  ellipse(ctx, 0, 0, 46, 118, "#eef1f6");
  poly(ctx, [[-46, -40], [46, -40], [0, -158]], "#e4572e");
  poly(ctx, [[-44, 60], [-92, 138], [-40, 118]], "#e4572e");
  poly(ctx, [[44, 60], [92, 138], [40, 118]], "#e4572e");
  circ(ctx, 0, -18, 27, ch("porthole") ? "#57e6a3" : "#57b6d9");
  ring(ctx, 0, -18, 27, "#8d99ae", 7);
  circ(ctx, -9, -27, 8, "rgba(255,255,255,0.75)");
  rect(ctx, -46, 34, 92, 16, "#f2c14e");
  poly(ctx, [[-24, 116], [24, 116], [0, 196]], "#f28c28");
  poly(ctx, [[-13, 116], [13, 116], [0, 168]], "#ffd75e");
  ctx.restore();
  // astronaut with flag
  line(ctx, 470, 392, 470, 540, "#c8d2e0", 6);
  poly(ctx, [[470, 396], [540, 414], [470, 440]], ch("flag") ? "#2ec4b6" : "#e4572e");
  circ(ctx, 404, 430, 40, "#eef1f6");
  circ(ctx, 404, 430, 30, "#2a3a5e");
  ellipse(ctx, 392, 418, 13, 8, "rgba(180,225,255,0.8)", -0.6);
  rect(ctx, 366, 466, 76, 92, "#eef1f6", 22);
  rect(ctx, 382, 486, 44, 34, "#c8d2e0", 8);
  circ(ctx, 394, 498, 6, "#e4572e"); circ(ctx, 412, 498, 6, "#57e6a3");
  line(ctx, 440, 486, 472, 448, "#eef1f6", 22);
  line(ctx, 368, 492, 322, 532, "#eef1f6", 22);
  line(ctx, 386, 556, 368, 620, "#eef1f6", 24);
  line(ctx, 424, 556, 452, 612, "#eef1f6", 24);
  ellipse(ctx, 362, 628, 20, 10, "#e4572e");
  ellipse(ctx, 458, 620, 20, 10, "#e4572e");
  line(ctx, 404, 466, 330, 380, "#8d99ae", 4);
  // station floor + consoles
  rect(ctx, 0, 648, 800, 72, "#232c52");
  rect(ctx, 0, 648, 800, 8, "#3d4a80");
  for (let i = 0; i < 8; i++) circ(ctx, 60 + i * 100, 684, 5, "#57b6d9");
  // gauge console
  rect(ctx, 64, 540, 176, 112, "#2c3766", 12);
  circ(ctx, 132, 592, 40, "#f7efda");
  ring(ctx, 132, 592, 40, "#8d99ae", 6);
  const needle = ch("gauge") ? 0.9 : -0.9;
  line(ctx, 132, 592, 132 + Math.sin(needle) * 30, 592 - Math.cos(needle) * 30, "#c0392b", 6);
  circ(ctx, 132, 592, 6, "#33303e");
  circ(ctx, 202, 574, 11, "#57e6a3"); circ(ctx, 202, 606, 11, "#e4572e");
  // plant dome
  const plantS = ch("plant") ? 1.5 : 0.95;
  rect(ctx, 282, 636, 96, 16, "#8d99ae", 5);
  ctx.fillStyle = "rgba(170,220,255,0.22)";
  ctx.beginPath(); ctx.arc(330, 636, 56, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = "rgba(200,235,255,0.8)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(330, 636, 56, Math.PI, 0); ctx.stroke();
  rect(ctx, 312, 612, 36, 24, "#b8573f", 4);
  for (const a of [-0.7, -0.3, 0.1, 0.5]) {
    ellipse(ctx, 330 + Math.sin(a) * 26 * plantS, 612 - Math.cos(a) * 30 * plantS,
      11 * plantS, 20 * plantS, "#57b06e", a);
  }
  // numbered door + robot
  rect(ctx, 500, 528, 92, 124, "#2c3766", 10);
  rect(ctx, 514, 542, 64, 96, "#1c2447", 8);
  text(ctx, ch("door") ? "9" : "7", 546, 592, 52, "#ffd75e");
  rect(ctx, 668, 566, 74, 62, "#c8d2e0", 14);
  circ(ctx, 688, 592, 9, "#2a3a5e"); circ(ctx, 722, 592, 9, "#2a3a5e");
  circ(ctx, 691, 589, 3, "#fff"); circ(ctx, 725, 589, 3, "#fff");
  rect(ctx, 690, 610, 30, 6, "#8d99ae", 3);
  line(ctx, 705, 566, 705, 532, "#8d99ae", 6);
  circ(ctx, 705, 524, 12, ch("robot") ? "#57e6a3" : "#e4572e");
  rect(ctx, 684, 628, 42, 14, "#8d99ae", 6);
  line(ctx, 668, 592, 640, 620, "#c8d2e0", 14);
  line(ctx, 742, 592, 766, 562, "#c8d2e0", 14);
}

// ------------------------------------------------------------------- Bakery
function paintBakery(ctx, ch) {
  rect(ctx, 0, 0, 800, 720, "#f6dfba");
  for (let i = 0; i < 7; i++) rect(ctx, 0, 84 + i * 84, 800, 3, "rgba(180,130,70,0.18)");
  // valance
  const val = ch("valance") ? "#2e8b6e" : "#c0392b";
  for (let i = 0; i < 10; i++) {
    poly(ctx, [[i * 80, 0], [i * 80 + 80, 0], [i * 80 + 66, 52], [i * 80 + 14, 52]],
      i % 2 ? "#fbf3df" : val);
  }
  // window with morning sun
  rect(ctx, 48, 108, 196, 240, "#8a5a2b", 10);
  rect(ctx, 62, 122, 168, 212, "#bfe3f2", 6);
  circ(ctx, 116, 178, 30, "#ffd75e");
  cloud(ctx, 182, 196, 0.55, "#ffffff");
  poly(ctx, [[62, 334], [130, 272], [196, 334]], "#7fb069");
  poly(ctx, [[140, 334], [196, 284], [230, 334]], "#5d9455");
  line(ctx, 146, 122, 146, 334, "#8a5a2b", 8);
  line(ctx, 62, 228, 230, 228, "#8a5a2b", 8);
  rect(ctx, 38, 348, 216, 16, "#8a5a2b", 5);
  // plant on the sill (a flower blooms on the twin)
  rect(ctx, 84, 316, 40, 32, "#b8573f", 5);
  for (const a of [-0.6, -0.2, 0.25, 0.65]) {
    ellipse(ctx, 104 + Math.sin(a) * 24, 314 - Math.cos(a) * 26, 10, 19, "#4a8c4f", a);
  }
  if (ch("flower")) {
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      circ(ctx, 104 + Math.cos(a) * 13, 276 + Math.sin(a) * 13, 10, "#e88ca0");
    }
    circ(ctx, 104, 276, 9, "#ffd75e");
  }
  // sign + clock
  rect(ctx, 288, 96, 264, 64, "#6b3a20", 12);
  ctx.strokeStyle = "#ffd75e"; ctx.lineWidth = 3;
  ctx.strokeRect(298, 105, 244, 46);
  text(ctx, "MORNING BAKERY", 420, 129, 25, "#ffd75e");
  if (ch("clock")) clockFace(ctx, 652, 150, 52, 3.6, 0.4);
  else clockFace(ctx, 652, 150, 52, 0.6, 5.2);
  // shelves of bread
  for (const sy of [300, 428]) {
    rect(ctx, 292, sy, 452, 16, "#8a5a2b", 5);
    rect(ctx, 308, sy + 16, 14, 30, "#6b3a20");
    rect(ctx, 714, sy + 16, 14, 30, "#6b3a20");
  }
  loaf(ctx, 348, 300, "#e0a458");
  if (!ch("croissant")) croissant(ctx, 436, 292);
  loaf(ctx, 524, 300, "#c97e3d");
  jar(ctx, 612, 300, 52, 78, ch("jar") ? "#7b4fd9" : "#d94f6b");
  bottle(ctx, 690, 300, 40, 92, "#7fb069");
  // price tag on the shelf edge
  rect(ctx, 486, 306, 56, 36, "#fbf3df", 5);
  text(ctx, ch("price") ? "8" : "5", 514, 325, 28, "#c0392b");
  // lower shelf: cakes + cupcake
  cake(ctx, 352, 428, "#e88ca0");
  cupcake(ctx, 452, 428, !ch("cherry"));
  cake(ctx, 548, 428, "#8a5a2b");
  jar(ctx, 644, 428, 48, 70, "#f2c14e");
  bookRow(ctx, 686, 428, [20, 16, 22], ["#c0392b", "#2e6fd9", "#2e8b6e"], 66);
  // counter with oven
  rect(ctx, 0, 600, 800, 120, "#a9743f");
  rect(ctx, 0, 588, 800, 18, "#c98d54");
  for (let i = 0; i < 6; i++) line(ctx, 40 + i * 140, 620, 40 + i * 140, 706, "rgba(90,55,20,0.35)", 4);
  rect(ctx, 560, 452, 200, 140, "#5d4a3a", 14);
  rect(ctx, 584, 478, 152, 88, "#2e2018", 10);
  const flame = ch("flame") ? "#57b6d9" : "#f28c28";
  for (const fx of [616, 660, 704]) {
    poly(ctx, [[fx - 17, 562], [fx + 17, 562], [fx, 500]], flame);
    poly(ctx, [[fx - 8, 562], [fx + 8, 562], [fx, 524]], "#ffd75e");
  }
  rect(ctx, 584, 456, 152, 12, "#8d99ae", 6);
  circ(ctx, 596, 462, 7, "#e4572e"); circ(ctx, 724, 462, 7, "#57e6a3");
  // rolling pin + dough, flour sack, cat
  const pinX = ch("pin") ? 430 : 356;
  ellipse(ctx, 356, 566, 74, 20, "#f7ead0");
  rect(ctx, pinX - 62, 540, 124, 24, "#d9a05b", 12);
  rect(ctx, pinX - 86, 546, 26, 12, "#a9743f", 6);
  rect(ctx, pinX + 60, 546, 26, 12, "#a9743f", 6);
  poly(ctx, [[84, 588], [96, 496], [168, 496], [180, 588]], "#e8dcc0");
  text(ctx, "FLOUR", 132, 540, 24, "#8a5a2b");
  cat(ctx, 232, 560, 0.8, ch("cat") ? "#5d6b7a" : "#e8913d", "#f7efda");
}
function loaf(ctx, x, y, color) {
  ellipse(ctx, x, y - 26, 52, 30, color);
  ctx.strokeStyle = "rgba(120,70,25,0.6)"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath(); ctx.moveTo(x + dx - 10, y - 44); ctx.lineTo(x + dx + 10, y - 30); ctx.stroke();
  }
}
function croissant(ctx, x, y) {
  ctx.strokeStyle = "#d98e3d"; ctx.lineWidth = 30; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(x, y - 6, 34, Math.PI * 0.15, Math.PI * 0.95); ctx.stroke();
  ctx.strokeStyle = "rgba(140,85,25,0.55)"; ctx.lineWidth = 4;
  for (const a of [0.35, 0.55, 0.75]) {
    const px = x + Math.cos(Math.PI * a) * 34, py = y - 6 + Math.sin(Math.PI * a) * 34;
    line(ctx, px - 8, py - 12, px + 8, py + 4, "rgba(140,85,25,0.55)", 4);
  }
}
function cake(ctx, x, y, icing) {
  rect(ctx, x - 46, y - 44, 92, 44, "#f7ead0", 6);
  rect(ctx, x - 46, y - 52, 92, 18, icing, 8);
  for (const dx of [-28, 0, 28]) circ(ctx, x + dx, y - 58, 9, "#d94f3d");
  ellipse(ctx, x, y + 2, 58, 9, "#d9d3c3");
}
function cupcake(ctx, x, y, cherry) {
  poly(ctx, [[x - 34, y - 44], [x + 34, y - 44], [x + 24, y], [x - 24, y]], "#e4572e");
  ellipse(ctx, x, y - 52, 40, 22, "#fbf3df");
  ellipse(ctx, x, y - 72, 28, 17, "#fbf3df");
  if (cherry) { circ(ctx, x, y - 92, 12, "#c0392b"); line(ctx, x, y - 102, x + 10, y - 116, "#4a7c3a", 4); }
}

// ---------------------------------------------------------------- Snow Cabin
function paintCabin(ctx, ch) {
  sky(ctx, [[0, "#2c3a63"], [0.55, "#5d7ba8"], [1, "#a8c4de"]]);
  for (let i = 0; i < 40; i++) circ(ctx, (i * 173) % 800, (i * 71) % 260, 2, "rgba(255,255,255,0.8)");
  if (ch("moon")) {
    circ(ctx, 118, 112, 42, "#f4ecd2");
    circ(ctx, 104, 100, 8, "#ddd2b2"); circ(ctx, 132, 128, 6, "#ddd2b2");
  } else {
    circ(ctx, 118, 112, 40, "#f4ecd2");
    circ(ctx, 144, 98, 36, "#33436e");
  }
  poly(ctx, [[0, 470], [200, 380], [420, 460], [620, 392], [800, 452], [800, 720], [0, 720]], "#dfeaf4");
  rect(ctx, 0, 540, 800, 180, "#eef5fb");
  ellipse(ctx, 200, 640, 220, 40, "#e2eef8");
  ellipse(ctx, 640, 676, 240, 36, "#e2eef8");
  // pines
  pine(ctx, 66, 560, 1.15, "#2e6b52");
  pine(ctx, 726, 540, 1.3, "#2e6b52");
  if (ch("star")) star(ctx, 726, 288, 20, "#ffd75e");
  pine(ctx, 640, 500, 0.85, "#35785c");
  pine(ctx, 150, 500, 0.8, "#35785c");
  for (const [sx, sy] of [[66, 430], [726, 392], [726, 452], [640, 420]]) {
    ellipse(ctx, sx, sy, 34, 10, "rgba(255,255,255,0.85)");
  }
  // deer at the treeline
  if (!ch("deer")) deer(ctx, 128, 512);
  // cabin
  rect(ctx, 268, 400, 300, 196, "#7a4a2a");
  for (let i = 0; i < 5; i++) rect(ctx, 268, 428 + i * 36, 300, 5, "rgba(60,35,15,0.5)");
  poly(ctx, [[238, 404], [598, 404], [418, 282]], "#5d3a20");
  poly(ctx, [[238, 404], [598, 404], [560, 368], [276, 368]], "#ffffff");
  poly(ctx, [[330, 330], [506, 330], [418, 282]], "#ffffff");
  rect(ctx, 492, 268, 44, 84, "#8d6b52");
  rect(ctx, 486, 258, 56, 16, "#ffffff", 5);
  circ(ctx, 514, 232, 17, "rgba(240,244,248,0.9)");
  circ(ctx, 530, 204, 22, "rgba(240,244,248,0.8)");
  if (!ch("smoke")) circ(ctx, 556, 170, 28, "rgba(240,244,248,0.65)");
  // icicles along the eave
  const icicles = ch("icicle") ? [300, 356, 468, 524] : [300, 356, 412, 468, 524];
  for (const ix of icicles) tri(ctx, ix - 9, 404, ix + 9, 404, ix, 448, "#cfe8f7");
  // window + door with wreath
  rect(ctx, 300, 452, 84, 84, "#5d3a20", 6);
  rect(ctx, 310, 462, 64, 64, ch("window") ? "#33436e" : "#ffd98a", 4);
  line(ctx, 342, 462, 342, 526, "#5d3a20", 6);
  line(ctx, 310, 494, 374, 494, "#5d3a20", 6);
  rect(ctx, 452, 448, 76, 148, "#4a6b8a", 8);
  circ(ctx, 514, 526, 6, "#ffd75e");
  ring(ctx, 490, 492, 26, "#2e7d4f", 13);
  const berry = ch("wreath") ? "#f2c14e" : "#d94f3d";
  for (let i = 0; i < 7; i++) {
    const a = (i * Math.PI * 2) / 7;
    circ(ctx, 490 + Math.cos(a) * 26, 492 + Math.sin(a) * 26, 6, berry);
  }
  lantern(ctx, 418, 470, 17, "#f2c14e");
  // woodpile (one log short on the twin)
  const logs = ch("log") ? [[596, 612], [640, 612], [618, 580]] : [[596, 612], [640, 612], [596, 580], [640, 580]];
  for (const [lx, ly] of logs) {
    circ(ctx, lx, ly, 21, "#a9743f");
    ring(ctx, lx, ly, 13, "#7a4a2a", 4);
    circ(ctx, lx, ly, 4, "#7a4a2a");
  }
  // sled
  const sled = ch("sled") ? "#2e8b6e" : "#c0392b";
  rect(ctx, 104, 640, 150, 14, sled, 6);
  for (let i = 0; i < 4; i++) rect(ctx, 116 + i * 36, 618, 12, 24, sled, 4);
  ctx.strokeStyle = "#5d6b7a"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(96, 668); ctx.lineTo(262, 668);
  ctx.quadraticCurveTo(292, 668, 288, 640); ctx.stroke();
  line(ctx, 262, 648, 316, 622, "#8a5a2b", 4);
  // snowman
  circ(ctx, 672, 646, 52, "#ffffff");
  circ(ctx, 672, 556, 38, "#ffffff");
  circ(ctx, 672, 492, 28, "#ffffff");
  circ(ctx, 662, 486, 4, "#22222e"); circ(ctx, 682, 486, 4, "#22222e");
  tri(ctx, 672, 494, 672, 504, 706, 500, "#f28c28");
  rect(ctx, 640, 516, 64, 17, ch("scarf") ? "#7b4fd9" : "#c0392b", 8);
  rect(ctx, 690, 528, 17, 44, ch("scarf") ? "#7b4fd9" : "#c0392b", 7);
  circ(ctx, 672, 552, 5, "#22222e"); circ(ctx, 672, 578, 5, "#22222e");
  line(ctx, 638, 548, 592, 512, "#6b4a26", 7);
  line(ctx, 706, 548, 748, 518, "#6b4a26", 7);
  for (let i = 0; i < 26; i++) circ(ctx, (i * 211 + 60) % 800, (i * 97) % 720, 3.4, "rgba(255,255,255,0.75)");
}
function deer(ctx, x, y) {
  ellipse(ctx, x, y, 46, 28, "#a9743f");
  line(ctx, x - 38, y - 16, x - 56, y - 52, "#a9743f", 17);
  ellipse(ctx, x - 62, y - 58, 20, 14, "#b9854e", -0.4);
  circ(ctx, x - 78, y - 52, 5, "#5d3a20");
  circ(ctx, x - 64, y - 62, 3.6, "#22222e");
  ctx.strokeStyle = "#7a4a2a"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x - 56 + s * 6, y - 70);
    ctx.quadraticCurveTo(x - 50 + s * 16, y - 96, x - 40 + s * 22, y - 104);
    ctx.stroke();
    line(ctx, x - 48 + s * 14, y - 88, x - 40 + s * 26, y - 92, "#7a4a2a", 4);
  }
  for (const lx of [-32, -14, 24, 40]) line(ctx, x + lx, y + 20, x + lx, y + 62, "#8a5a2b", 9);
  circ(ctx, x + 44, y - 14, 11, "#f7efda");
}

// ---------------------------------------------------------------- Coral Reef
function paintReef(ctx, ch) {
  sky(ctx, [[0, "#57b6d9"], [0.55, "#2e7fa8"], [1, "#1c5a80"]]);
  for (const rx of [120, 330, 560]) {
    poly(ctx, [[rx, 0], [rx + 90, 0], [rx + 190, 720], [rx + 40, 720]], "rgba(255,250,210,0.10)");
  }
  waves(ctx, 60, "rgba(255,255,255,0.45)", 10, 2);
  // fish school (one fish changes colour)
  const school = [[252, 150], [318, 128], [384, 152], [284, 196], [352, 198], [420, 130]];
  school.forEach(([fx, fy], i) => {
    const color = i === 2 && ch("fish") ? "#e88ca0" : "#f2c14e";
    fish(ctx, fx, fy, 0.62, color, 1);
  });
  fish(ctx, 640, 120, 0.8, "#57e6a3", -1);
  fish(ctx, 120, 300, 0.7, "#e88ca0", 1);
  // turtle
  ellipse(ctx, 402, 330, 96, 62, "#4a8c6e");
  ellipse(ctx, 402, 322, 78, 48, "#5da982");
  const spots = ch("turtle") ? [[366, 300], [402, 336], [440, 302]] : [[366, 300], [402, 322], [440, 302], [384, 348], [424, 348]];
  for (const [sx, sy] of spots) circ(ctx, sx, sy, 15, "#3d7a5c");
  circ(ctx, 512, 316, 27, "#6db98f");
  circ(ctx, 522, 308, 4.5, "#14202e");
  ellipse(ctx, 330, 388, 34, 15, "#6db98f", 0.6);
  ellipse(ctx, 470, 390, 34, 15, "#6db98f", -0.6);
  ellipse(ctx, 318, 286, 30, 13, "#6db98f", -0.7);
  // seahorse
  if (!ch("seahorse")) seahorse(ctx, 158, 442);
  // bubbles (an extra column rises on the twin)
  for (let i = 0; i < 5; i++) ring(ctx, 566 + (i % 2) * 16, 420 - i * 44, 9 + i * 2, "rgba(255,255,255,0.75)", 3);
  if (ch("bubbles")) {
    for (let i = 0; i < 5; i++) ring(ctx, 612 + (i % 2) * 14, 452 - i * 42, 8 + i * 2, "rgba(255,255,255,0.75)", 3);
  }
  // diver helmet on a rock, lamp lit or dark
  poly(ctx, [[604, 720], [642, 470], [742, 470], [782, 720]], "#4a6b7a");
  circ(ctx, 690, 408, 52, "#c98d3d");
  circ(ctx, 690, 408, 34, "#2a4a5e");
  ellipse(ctx, 676, 394, 13, 8, "rgba(190,230,255,0.85)", -0.6);
  rect(ctx, 638, 448, 104, 16, "#a9743f", 6);
  circ(ctx, 744, 376, 15, ch("lamp") ? "#5d6b7a" : "#ffe89a");
  if (!ch("lamp")) circ(ctx, 744, 376, 30, "rgba(255,232,150,0.4)");
  ring(ctx, 690, 408, 52, "#8a5a2b", 6);
  // seabed
  poly(ctx, [[0, 720], [0, 636], [220, 606], [480, 640], [800, 612], [800, 720]], "#e8d9ae");
  ellipse(ctx, 300, 688, 200, 24, "#dcc794");
  // coral gardens
  coral(ctx, 92, 656, "#e88ca0");
  coral(ctx, 700, 668, ch("coral") ? "#7b4fd9" : "#e4572e");
  coral(ctx, 512, 676, "#f28c28");
  seaweed(ctx, 196, 680); seaweed(ctx, 612, 690); seaweed(ctx, 40, 700);
  // anchor (dragged sideways on the twin)
  const ax = ch("anchor") ? 150 : 104;
  line(ctx, ax, 560, ax, 664, "#4a5568", 11);
  ring(ctx, ax, 548, 15, "#4a5568", 8);
  line(ctx, ax - 34, 588, ax + 34, 588, "#4a5568", 9);
  ctx.strokeStyle = "#4a5568"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(ax, 626, 46, Math.PI * 0.08, Math.PI * 0.92); ctx.stroke();
  tri(ctx, ax - 58, 640, ax - 34, 612, ax - 30, 652, "#4a5568");
  tri(ctx, ax + 58, 640, ax + 34, 612, ax + 30, 652, "#4a5568");
  // starfish + clam with pearl
  star(ctx, 262, 656, 34, ch("starfish") ? "#2ec4b6" : "#f28c28");
  circ(ctx, 262, 656, 7, "rgba(255,255,255,0.6)");
  ellipse(ctx, 452, 676, 48, 22, "#b8578a");
  if (ch("pearl")) {
    ellipse(ctx, 452, 648, 48, 20, "#d98cb4");
    circ(ctx, 452, 664, 15, "#fdf6ec");
    circ(ctx, 446, 658, 5, "#ffffff");
  } else {
    ellipse(ctx, 452, 664, 48, 22, "#d98cb4");
    line(ctx, 408, 668, 496, 668, "#8a3d66", 5);
  }
  // treasure chest (lid open on the twin)
  rect(ctx, 566, 622, 118, 62, "#7a4a2a", 8);
  rect(ctx, 566, 622, 118, 14, "#5d3a20");
  rect(ctx, 614, 622, 22, 62, "#c9a227");
  if (ch("chest")) {
    ctx.save();
    ctx.translate(566, 622); ctx.rotate(-0.62);
    rect(ctx, 0, -40, 118, 42, "#8a5a2b", 14);
    ctx.restore();
    for (const [gx, gy] of [[596, 616], [626, 606], [654, 616], [612, 600], [642, 600]]) {
      circ(ctx, gx, gy, 13, "#ffd75e");
    }
    star(ctx, 626, 588, 12, "#fff3b0");
  } else {
    poly(ctx, [[566, 624], [684, 624], [668, 584], [582, 584]], "#8a5a2b");
    rect(ctx, 612, 606, 26, 30, "#c9a227", 5);
    circ(ctx, 625, 620, 6, "#5d3a20");
  }
}
function coral(ctx, x, y, color) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  for (const [dx, h, w] of [[0, 96, 17], [-34, 66, 13], [34, 74, 13], [-58, 44, 10], [58, 48, 10]]) {
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.4, y);
    ctx.quadraticCurveTo(x + dx, y - h * 0.6, x + dx * 1.15, y - h);
    ctx.stroke();
    circ(ctx, x + dx * 1.15, y - h, w * 0.62, color);
  }
}
function seaweed(ctx, x, y) {
  ctx.strokeStyle = "#2e8b6e"; ctx.lineWidth = 11; ctx.lineCap = "round";
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.quadraticCurveTo(x + dx - 18, y - 60, x + dx + 6, y - 118);
    ctx.stroke();
  }
}
function seahorse(ctx, x, y) {
  ctx.strokeStyle = "#f2a03d"; ctx.lineWidth = 21; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 6, y - 74);
  ctx.quadraticCurveTo(x - 26, y - 30, x - 4, y + 12);
  ctx.quadraticCurveTo(x + 16, y + 44, x - 12, y + 62);
  ctx.stroke();
  circ(ctx, x + 12, y - 82, 17, "#f2a03d");
  rect(ctx, x + 22, y - 90, 30, 11, "#f2a03d", 5);
  circ(ctx, x + 14, y - 88, 4, "#14202e");
  tri(ctx, x - 8, y - 96, x + 2, y - 122, x + 12, y - 96, "#e4572e");
  ellipse(ctx, x - 22, y - 26, 9, 20, "#f7c46b", 0.5);
  ctx.strokeStyle = "rgba(160,90,20,0.55)"; ctx.lineWidth = 4;
  for (const dy of [-52, -28, -4, 20]) line(ctx, x - 18, y + dy, x + 12, y + dy + 6, "rgba(160,90,20,0.55)", 4);
}

export const SCENES = [
  {
    name: "Harbor Dawn", paint: paintHarbor,
    diffs: [
      D("sun", 150, 130, 60, "the sun became a crescent moon"),
      D("gull", 500, 150, 42, "one gull flew away"),
      D("sail", 362, 392, 56, "the big sail turned red"),
      D("name", 308, 518, 46, "the boat was renamed"),
      D("stripe", 678, 386, 52, "a lighthouse stripe turned blue"),
      D("lamp", 678, 208, 44, "the lighthouse lamp went dark"),
      D("crate", 132, 608, 50, "a crate vanished from the pier"),
      D("flag", 260, 512, 44, "the pier flag changed colour"),
      D("buoy", 545, 590, 46, "the buoy turned teal"),
      D("fish", 438, 638, 46, "a fish leapt from the water"),
    ],
  },
  {
    name: "Night Market", paint: paintMarket,
    diffs: [
      D("moon", 688, 104, 52, "the moon filled out"),
      D("flag", 58, 128, 42, "a bunting flag is missing"),
      D("lantern", 404, 186, 48, "the pink lantern turned teal"),
      D("sign", 206, 315, 56, "the TEA sign now says PEA"),
      D("awning", 206, 390, 56, "the awning stripes turned blue"),
      D("balloon", 566, 302, 48, "a purple balloon floated in"),
      D("window", 626, 516, 56, "the silk-shop window went dark"),
      D("fruit", 428, 620, 52, "the apples became oranges"),
      D("cat", 128, 664, 50, "the market cat slipped away"),
      D("drum", 680, 668, 54, "the drum rolled sideways"),
    ],
  },
  {
    name: "Space Station", paint: paintSpace,
    diffs: [
      D("star", 178, 128, 40, "the brightest star blinked out"),
      D("comet", 420, 128, 48, "a comet streaked past"),
      D("ring", 196, 282, 62, "the planet grew rings"),
      D("satellite", 664, 126, 54, "the satellite drifted right"),
      D("porthole", 622, 356, 50, "the rocket window turned green"),
      D("flag", 505, 418, 46, "the planted flag changed colour"),
      D("gauge", 132, 592, 48, "the gauge needle swung over"),
      D("plant", 330, 600, 50, "the dome plant shot up"),
      D("door", 546, 592, 50, "the airlock number changed"),
      D("robot", 705, 524, 40, "the robot's antenna light turned green"),
    ],
  },
  {
    name: "Morning Bakery", paint: paintBakery,
    diffs: [
      D("valance", 200, 40, 40, "the valance stripes turned green"),
      D("flower", 104, 288, 44, "a flower bloomed on the sill"),
      D("clock", 652, 150, 58, "the bakery clock jumped ahead"),
      D("croissant", 436, 276, 48, "a croissant was sold"),
      D("jar", 612, 262, 46, "the jam turned grape-purple"),
      D("price", 514, 325, 40, "the price tag went up"),
      D("cherry", 452, 356, 44, "the cupcake lost its cherry"),
      D("flame", 660, 528, 56, "the oven flames turned blue"),
      D("pin", 392, 552, 54, "the rolling pin rolled right"),
      D("cat", 232, 548, 52, "the bakery cat turned grey"),
    ],
  },
  {
    name: "Snow Cabin", paint: paintCabin,
    diffs: [
      D("moon", 118, 112, 50, "the moon filled out"),
      D("smoke", 556, 170, 44, "a smoke puff drifted away"),
      D("star", 726, 292, 44, "a star topped the tall pine"),
      D("icicle", 412, 426, 42, "an icicle snapped off"),
      D("window", 342, 494, 52, "the cabin window went dark"),
      D("wreath", 490, 492, 44, "the wreath berries turned gold"),
      D("deer", 104, 472, 56, "the deer slipped into the trees"),
      D("sled", 180, 636, 56, "the sled was repainted green"),
      D("log", 618, 596, 52, "a firewood log is missing"),
      D("scarf", 672, 522, 48, "the snowman's scarf turned purple"),
    ],
  },
  {
    name: "Coral Reef", paint: paintReef,
    diffs: [
      D("fish", 384, 152, 46, "one fish in the school turned pink"),
      D("turtle", 402, 326, 62, "the turtle lost two shell spots"),
      D("seahorse", 158, 430, 52, "the seahorse swam off"),
      D("bubbles", 612, 372, 50, "a second bubble column rose"),
      D("lamp", 744, 376, 38, "the helmet lamp went dark"),
      D("anchor", 128, 606, 56, "the anchor dragged sideways"),
      D("starfish", 262, 656, 44, "the starfish turned teal"),
      D("pearl", 452, 662, 50, "the clam opened on a pearl"),
      D("chest", 625, 606, 58, "the treasure chest sprang open"),
      D("coral", 700, 618, 56, "the red coral turned purple"),
    ],
  },
];
