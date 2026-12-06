// Three original cutaway scenes for the Huurbaken hero: rented buildings opened up so you
// see the tenants living inside ("your tenants stay"). Flat, brand palette, viewBox 1200 x 480.
// Every scene is plain SVG markup, so the same strings can feed the prototype and the Next.js hero.

const C = {
  ink: "#121A17", slate: "#3D4743", stone: "#646C68", mist: "#E3E8E5", fog: "#F5F7F6",
  green: "#0A6B50", greenDeep: "#08563F", sage: "#9CC2AE", sageDark: "#5F9479", leaf: "#3F7F62",
  brick: "#A65A43", brickDark: "#8C4A37", mortar: "#C2836B",
  plasterCool: "#DCE3DF", plasterWarm: "#ECE3D3", plasterSand: "#E2D6C2", trim: "#F4EFE6",
  roof: "#4A524E", roofDark: "#3A413E", wood: "#C49A6C", woodDark: "#957050",
  cream: "#F8F2E8", creamAlt: "#EEF4F0", creamWarm: "#F7EADB", stair: "#E6ECE9",
  light: "#FBEFD3", glow: "#FCE7B8", glass: "#CFE0D8", sky: "#E1EEE8", white: "#FFFFFF",
  terracotta: "#C46A4C", navy: "#34495C", plum: "#7A5C70", sand: "#D9B98C",
};
const skins = ["#EBC5A8", "#C9906B", "#8C5B40", "#F1D3BC", "#B07A55"];

// ---------- primitives ----------
const r = (x, y, w, h, f, a = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${a}/>`;
const c = (x, y, rad, f, a = "") => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${a}/>`;
const e = (x, y, rx, ry, f, a = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const p = (d, f, a = "") => `<path d="${d}" fill="${f}" ${a}/>`;
const ln = (x1, y1, x2, y2, s, w = 2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const g = (inner, t) => `<g transform="${t}">${inner}</g>`;

// ---------- people (origin: between the feet, on the floor) ----------
let personN = 0;
function person({ x, fy, shirt = C.green, pants = C.slate, skin = skins[0], hair = C.ink, pose = "stand", s = 1, flip = false, arm = "down", bun = false, book = false }) {
  const head = (cy) => c(0, cy - 2.5, 7.6, hair) + (bun ? c(-6, cy - 6, 3.6, hair) : "") + c(0, cy, 7.1, skin);
  let body;
  if (pose === "sit") {
    body =
      r(-8, -27, 21, 8, pants, 'rx="3.5"') + r(7, -25, 6.5, 24, pants, 'rx="2.5"') + r(7, -3, 10, 3, C.ink, 'rx="1.5"') +
      r(-8, -53, 15, 30, shirt, 'rx="6"') + r(-2.5, -56, 5, 4, skin) +
      r(2, -47, 15, 5, shirt, 'rx="2.5"') + c(18, -44.5, 2.6, skin) +
      (book ? r(15, -52, 8, 11, C.terracotta, 'rx="1"') : "") + head(-63);
  } else if (pose === "walk") {
    body =
      p("M-5 -26 L-11 -1 L-5 -1 L0 -20Z", pants) + p("M1 -26 L8 -1 L13 -1 L6 -26Z", pants) +
      r(-13, -3, 8, 3, C.ink, 'rx="1.5"') + r(7, -3, 8, 3, C.ink, 'rx="1.5"') +
      r(-8, -52, 16, 28, shirt, 'rx="6"') + r(-2.5, -55, 5, 4, skin) +
      p("M5 -48 L15 -30 L11 -28 L2 -44Z", shirt) + c(13.5, -28.5, 2.6, skin) + head(-62);
  } else {
    const arms =
      arm === "hold"
        ? r(3, -47, 17, 5, shirt, 'rx="2.5"') + c(21, -44.5, 2.6, skin) + r(-11, -49, 5, 22, shirt, 'rx="2.5"') + c(-8.5, -26, 2.5, skin)
        : arm === "up"
          ? r(3, -66, 5, 20, shirt, 'rx="2.5"') + c(5.5, -67, 2.6, skin) + r(-11, -49, 5, 22, shirt, 'rx="2.5"') + c(-8.5, -26, 2.5, skin)
          : r(-11, -49, 5, 22, shirt, 'rx="2.5"') + r(6, -49, 5, 22, shirt, 'rx="2.5"') + c(-8.5, -26, 2.5, skin) + c(8.5, -26, 2.5, skin);
    body =
      r(-6, -27, 5.5, 27, pants, 'rx="2"') + r(0.5, -27, 5.5, 27, pants, 'rx="2"') +
      r(-7, -3, 7, 3, C.ink, 'rx="1.5"') + r(0.5, -3, 7, 3, C.ink, 'rx="1.5"') +
      r(-8, -52, 16, 28, shirt, 'rx="6"') + r(-2.5, -55, 5, 4, skin) + arms + head(-62);
  }
  // Inner group carries the idle motion (CSS .hb-p), offset per person so nobody moves in sync.
  const moving = `<g class="hb-p hb-${pose}" style="animation-delay:-${((personN++ * 0.7) % 3).toFixed(1)}s">${body}</g>`;
  return g(moving, `translate(${x} ${fy}) scale(${flip ? -s : s} ${s})`);
}

// ---------- furniture (origin: left edge, floor line fy) ----------
const sofa = (x, fy, col, back, w = 88) =>
  r(x, fy - 36, w, 20, back, 'rx="7"') + r(x + 2, fy - 21, w - 4, 13, col, 'rx="3"') +
  r(x - 5, fy - 29, 12, 22, back, 'rx="4"') + r(x + w - 7, fy - 29, 12, 22, back, 'rx="4"') +
  r(x + 3, fy - 8, 3, 8, C.woodDark) + r(x + w - 6, fy - 8, 3, 8, C.woodDark);
const armchair = (x, fy, col, back) => sofa(x, fy, col, back, 34);
const table = (x, fy, w = 64) => r(x, fy - 31, w, 4, C.wood, 'rx="1.5"') + r(x + 5, fy - 27, 3, 27, C.woodDark) + r(x + w - 8, fy - 27, 3, 27, C.woodDark);
const chair = (x, fy, flip = false) => r(x, fy - 20, 18, 3, C.woodDark) + r(flip ? x + 15 : x, fy - 40, 3, 23, C.woodDark) + r(x + 1, fy - 17, 2.5, 17, C.woodDark) + r(x + 14.5, fy - 17, 2.5, 17, C.woodDark);
const rug = (x, fy, w, col) => e(x + w / 2, fy - 1.5, w / 2, 3, col);
const lamp = (x, fy) => e(x + 1.5, fy - 66, 26, 26, C.glow, 'opacity=".45"') + ln(x + 1.5, fy, x + 1.5, fy - 60, C.slate, 2) + p(`M${x - 8} ${fy - 60}L${x - 4} ${fy - 74}H${x + 7}L${x + 11} ${fy - 60}Z`, C.light) + r(x - 6, fy - 2, 15, 2, C.slate);
const pendant = (x, top) => e(x, top + 24, 24, 14, C.glow, 'opacity=".5"') + ln(x, top, x, top + 12, C.slate, 1.5) + p(`M${x - 9} ${top + 20}Q${x} ${top + 8} ${x + 9} ${top + 20}Z`, C.green);
const plant = (x, fy, s = 1) =>
  g(p("M-8 -14 L8 -14 L6 0 L-6 0Z", C.terracotta) + e(-6, -24, 5, 11, C.leaf, 'transform="rotate(-25 -6 -24)"') + e(6, -25, 5, 12, C.sageDark, 'transform="rotate(22 6 -25)"') + e(0, -30, 5, 14, C.leaf), `translate(${x} ${fy}) scale(${s})`);
const shelf = (x, fy, h = 64, w = 34) => {
  const books = ["#0A6B50", "#C46A4C", "#34495C", "#D9B98C", "#7A5C70", "#9CC2AE"];
  let out = r(x, fy - h, w, h, C.woodDark, 'rx="1.5"');
  for (let row = 0; row < 3; row++) {
    const y = fy - h + 4 + row * ((h - 6) / 3);
    const bh = (h - 6) / 3 - 4;
    out += r(x + 3, y, w - 6, bh, C.wood);
    for (let i = 0; i < 5; i++) out += r(x + 4 + i * 5.4, y + 3 + (i % 2) * 2, 4, bh - 3 - (i % 2) * 2, books[(i + row * 2) % books.length]);
  }
  return out;
};
const bed = (x, fy, col, w = 92) =>
  r(x, fy - 42, 6, 42, C.woodDark, 'rx="2"') + r(x, fy - 16, w, 10, C.wood, 'rx="2"') + r(x + 4, fy - 25, w - 6, 10, C.white, 'rx="3"') +
  r(x + 32, fy - 28, w - 30, 13, col, 'rx="5"') + r(x + 9, fy - 32, 19, 8, C.white, 'rx="3.5"') + r(x + 2, fy - 6, 3, 6, C.woodDark) + r(x + w - 4, fy - 6, 3, 6, C.woodDark);
const kitchen = (x, fy, w = 70) => {
  let out = r(x, fy - 34, w, 34, C.sage) + r(x - 2, fy - 38, w + 4, 5, C.slate, 'rx="1"') + r(x, fy - 76, w, 20, C.sage);
  for (let i = 1; i < w / 23; i++) out += ln(x + i * 23, fy - 32, x + i * 23, fy - 2, C.sageDark, 1) + ln(x + i * 23, fy - 74, x + i * 23, fy - 58, C.sageDark, 1);
  return out + r(x + 8, fy - 41, 16, 3, C.ink, 'rx="1"') + p(`M${x + w - 18} ${fy - 38}v-8a5 5 0 0 1 10 0v8Z`, C.terracotta) + c(x + 14, fy - 18, 1.6, C.sageDark);
};
const tv = (x, fy) => r(x, fy - 22, 66, 18, C.wood, 'rx="2"') + r(x + 4, fy - 4, 3, 4, C.woodDark) + r(x + 59, fy - 4, 3, 4, C.woodDark) + r(x + 10, fy - 54, 46, 28, C.ink, 'rx="2"') + r(x + 12, fy - 52, 42, 24, "#2C5546");
const desk = (x, fy, w = 60) => r(x, fy - 31, w, 4, C.white, 'rx="1.5"') + r(x + w - 18, fy - 27, 15, 27, C.white) + r(x + 4, fy - 27, 3, 27, C.stone) + p(`M${x + 12} ${fy - 31}l4 -18h22l-3 18Z`, C.slate) + r(x + 8, fy - 32, 30, 2, C.stone);
const picture = (x, y, w, h, col) => r(x, y, w, h, C.woodDark, 'rx="1"') + r(x + 3, y + 3, w - 6, h - 6, col);
const backWindow = (x, y, w, h) => r(x, y, w, h, C.white) + r(x + 3, y + 3, w - 6, h - 6, C.sky) + ln(x + w / 2, y + 3, x + w / 2, y + h - 3, C.white, 2) + ln(x + 3, y + h / 2.6, x + w - 3, y + h / 2.6, C.white, 2);
const box = (x, fy, w, h, col = C.sand) => r(x, fy - h, w, h, col, 'rx="1"') + ln(x, fy - h + 4, x + w, fy - h + 4, C.woodDark, 1);
const bulb = (x, top, len = 12) => e(x, top + len + 6, 18, 12, C.glow, 'opacity=".55"') + ln(x, top, x, top + len, C.slate, 1.5) + c(x, top + len + 3, 3.5, C.light);

// ---------- architecture ----------
const brickDefs = `<defs>
  <pattern id="hb-brick" width="24" height="12" patternUnits="userSpaceOnUse">
    <rect width="24" height="12" fill="${C.brick}"/>
    <path d="M0 5.5H24M0 11.5H24M6 0V5.5M18 5.5V11.5" stroke="${C.mortar}" stroke-width="1" opacity=".55"/>
  </pattern>
  <pattern id="hb-tiles" width="14" height="9" patternUnits="userSpaceOnUse">
    <rect width="14" height="9" fill="${C.roof}"/><path d="M0 8.5H14M7 0V4.5" stroke="${C.roofDark}" stroke-width="1"/>
  </pattern>
</defs>`;
let winN = 0;
const winAttr = (lit) => (lit || winN++ % 2 ? "" : `class="hb-win" style="animation-delay:${(0.6 + (winN % 7) * 0.45).toFixed(2)}s"`);
const facadeWindow = (x, y, w = 28, h = 44, { lit = false, frame = C.trim, lintel = true } = {}) =>
  (lintel ? r(x - 3, y - 6, w + 6, 4, frame) : "") + r(x, y, w, h, frame) + r(x + 2.5, y + 2.5, w - 5, h - 5, lit ? C.light : C.glass, winAttr(lit)) +
  ln(x + w / 2, y + 2.5, x + w / 2, y + h - 2.5, frame, 2) + ln(x + 2.5, y + h / 3, x + w - 2.5, y + h / 3, frame, 2) + r(x - 4, y + h, w + 8, 3.5, frame);
const slab = (x, y, w) => r(x, y, w, 6, C.slate);
const wallCut = (x, y, h) => r(x, y, 6, h, C.slate);
const stairs = (x, fy, w = 48, h = 76) => {
  const n = 8, run = w / n, rise = h / n;
  let d = `M${x} ${fy}`;
  for (let i = 0; i < n; i++) d += `v${-rise}h${run}`;
  d += `V${fy}Z`;
  return p(d, "#BAC4BF") + ln(x + 2, fy - 16, x + w, fy - h - 12, C.slate, 2);
};
const tree = (x, gy, s = 1) => g(r(-3, -70, 6, 70, C.woodDark) + c(0, -96, 34, C.sageDark) + c(-22, -80, 24, C.leaf) + c(22, -82, 26, C.leaf) + c(4, -116, 22, C.sageDark), `translate(${x} ${gy}) scale(${s})`);
const streetlamp = (x, gy) => r(x - 1.5, gy - 92, 3, 92, C.slate) + p(`M${x - 10} ${gy - 92}h20l-4 -8h-12Z`, C.slate) + e(x, gy - 88, 9, 4, C.light);
const bicycle = (x, gy, col = C.green) =>
  `<g fill="none" stroke="${C.slate}" stroke-width="2.5"><circle cx="${x}" cy="${gy - 11}" r="10"/><circle cx="${x + 34}" cy="${gy - 11}" r="10"/></g>` +
  `<path d="M${x} ${gy - 11}L${x + 12} ${gy - 28}H${x + 28}L${x + 34} ${gy - 11}M${x + 12} ${gy - 28}L${x + 18} ${gy - 11}L${x + 28} ${gy - 28}M${x + 10} ${gy - 33}h7M${x + 28} ${gy - 28}l-2 -8h6" stroke="${col}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
const saleSign = (x, gy) =>
  r(x - 2, gy - 62, 4, 62, C.woodDark) +
  r(x - 27, gy - 90, 54, 34, C.white, `rx="3" stroke="${C.mist}" stroke-width="1.5"`) + r(x - 19, gy - 81, 38, 5, C.stone, 'rx="2"') + r(x - 19, gy - 71, 24, 4, C.mist, 'rx="2"') +
  `<g class="hb-sold">` + r(x - 27, gy - 90, 54, 34, C.green, 'rx="3"') +
  `<path d="M${x - 19} ${gy - 70}l9 -7 9 7M${x - 10} ${gy - 77}v-4M${x - 15} ${gy - 73}v10h10v-10" stroke="${C.white}" stroke-width="2" fill="none"/>` +
  `<path d="M${x + 5} ${gy - 73}l5 5 9 -10" stroke="${C.white}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const ground = (x, w) => r(x, 448, w, 9, C.mist) + r(x, 456, w, 3, "#CDD5D1");

// ---------- scene 1: apartment building (Altbau, 4 floors, stairwell) ----------
function apartmentBuilding() {
  const lv = [448, 366, 284, 202];
  let s = brickDefs + ground(90, 1020);
  // Left neighbour: cool plaster, 4 floors.
  s += r(130, 150, 200, 298, C.plasterCool) + r(126, 142, 208, 9, C.trim) + r(130, 410, 200, 38, "#CFD8D3");
  for (const fy of lv) for (const wx of [154, 216, 278]) if (!(fy === 448 && wx === 216)) s += facadeWindow(wx, fy - 64, 26, 42, { lit: fy === 284 && wx === 154 });
  s += r(213, 392, 32, 56, C.navy, 'rx="1"') + r(213, 386, 32, 6, C.trim);
  // Right neighbour: warm plaster with a gable.
  s += p("M868 204 L966 140 L1064 204Z", "url(#hb-tiles)") + r(872, 204, 188, 244, C.plasterWarm) + r(868, 200, 196, 6, C.trim);
  for (const fy of [366, 284]) for (const wx of [898, 1008]) s += facadeWindow(wx, fy - 64, 28, 44, { lit: fy === 366 && wx === 1008 });
  s += facadeWindow(898, 384, 28, 44) + r(1004, 392, 36, 56, C.slate, 'rx="1"') + c(966, 170, 9, C.trim) + c(966, 170, 6.5, C.glass);
  // Main building: roof + attic.
  s += p("M326 116 L352 60 L848 60 L874 116Z", "url(#hb-tiles)") + r(392, 36, 18, 26, C.brickDark) + r(470, 42, 16, 20, C.brickDark);
  s += p("M522 116 L522 70 L842 70 L862 112 L862 116Z", C.creamAlt) + box(560, 116, 22, 16) + box(586, 116, 16, 10, C.mist) + box(760, 116, 26, 18) + r(700, 98, 30, 18, C.slate, 'rx="2"') + bulb(670, 70, 10);
  s += r(322, 112, 554, 9, C.trim);
  // Facade part (brick) with windows and entrance.
  s += r(330, 121, 192, 327, "url(#hb-brick)") + r(330, 418, 192, 30, C.brickDark);
  for (const fy of lv) for (const wx of [360, 452]) if (!(fy === 448 && wx === 360)) s += facadeWindow(wx, fy - 64, 30, 46, { lit: (fy === 202 && wx === 452) || (fy === 366 && wx === 360) });
  s += r(358, 394, 36, 54, C.green, 'rx="1"') + r(358, 382, 36, 10, C.light) + r(352, 378, 48, 4, C.trim) + r(354, 444, 44, 4, C.stone) + c(388, 422, 1.8, C.light);
  // Cutaway: rooms, slabs, stairwell.
  const A = [528, 664], B = [669, 805];
  const walls = [[C.cream, C.creamAlt], [C.creamWarm, C.cream], [C.creamAlt, C.creamWarm], [C.cream, C.creamAlt]];
  lv.forEach((fy, i) => {
    s += r(A[0], fy - 76, A[1] - A[0], 76, walls[i][0]) + r(B[0], fy - 76, B[1] - B[0], 76, walls[i][1]) + r(810, fy - 76, 54, 76, C.stair);
    s += r(664, fy - 76, 5, 76, C.stone) + r(805, fy - 76, 5, 76, C.stone) + stairs(812, fy, 48, 76) + slab(522, fy - 82, 348);
  });
  s += wallCut(522, 116, 332) + wallCut(864, 116, 332);
  // Ground floor: kitchen + living.
  s += kitchen(534, 448, 70) + pendant(600, 372) + person({ x: 628, fy: 448, shirt: C.terracotta, pants: C.navy, skin: skins[1], arm: "hold", flip: true, bun: true });
  s += rug(682, 448, 110, C.sage) + picture(696, 386, 40, 24, C.sage) + sofa(684, 448, C.green, C.greenDeep, 84) + person({ x: 712, fy: 448, pose: "sit", shirt: C.plum, skin: skins[0], book: true }) + lamp(792, 448);
  // 1st floor: study + dining.
  s += backWindow(578, 298, 40, 34) + desk(552, 366) + person({ x: 538, fy: 366, pose: "sit", shirt: C.navy, pants: C.stone, skin: skins[2] }) + shelf(626, 366, 62, 32);
  s += pendant(737, 290) + chair(690, 366) + chair(766, 366, true) + table(704, 366, 66) + person({ x: 698, fy: 366, pose: "sit", shirt: C.green, skin: skins[3], hair: C.woodDark, bun: true }) + person({ x: 776, fy: 366, pose: "sit", shirt: C.terracotta, skin: skins[4], flip: true }) + c(724, 333, 4, C.white) + c(752, 333, 4, C.white);
  s += person({ x: 836, fy: 336, shirt: C.sageDark, pants: C.navy, skin: skins[0], hair: C.wood, s: 0.92 });
  // 2nd floor: couple on the sofa + kids' room.
  s += tv(590, 284) + sofa(532, 284, C.sand, C.wood, 52) + person({ x: 548, fy: 284, pose: "sit", shirt: C.navy, skin: skins[3], hair: C.mist }) + plant(646, 284, 0.8);
  s += bed(674, 284, C.green, 88) + picture(724, 226, 30, 22, C.terracotta) + person({ x: 786, fy: 284, shirt: C.terracotta, pants: C.navy, skin: skins[1], s: 0.66, arm: "up" }) + box(762, 284, 8, 8, C.green) + box(772, 284, 8, 6, C.terracotta);
  // 3rd floor: plants + reading corner.
  s += backWindow(580, 140, 56, 40) + plant(546, 202) + plant(566, 202, 0.75) + person({ x: 610, fy: 202, shirt: C.green, pants: C.slate, skin: skins[2], arm: "hold", hair: C.ink }) + r(628, 156, 9, 8, C.sageDark, 'rx="2"');
  s += shelf(676, 202, 62, 34) + armchair(724, 202, C.terracotta, "#A8573D") + person({ x: 738, fy: 202, pose: "sit", shirt: C.sand, pants: C.navy, skin: skins[0], hair: C.woodDark, book: true }) + lamp(786, 202);
  // Street.
  s += tree(300, 448) + streetlamp(902, 448) + bicycle(1064, 448) + person({ x: 460, fy: 448, pose: "walk", shirt: C.navy, pants: C.stone, skin: skins[4] });
  return s + saleSign(1086, 448);
}

// ---------- scene 2: residential and commercial (shop below, flats above) ----------
function mixedUse() {
  const lv = [448, 366, 284, 202];
  let s = brickDefs + ground(110, 990);
  // Left neighbour: brick, 3 floors.
  s += r(176, 200, 188, 248, "url(#hb-brick)") + r(172, 192, 196, 9, C.trim);
  for (const fy of [366, 284]) for (const wx of [204, 300]) s += facadeWindow(wx, fy - 64, 28, 44, { lit: fy === 284 && wx === 300 });
  s += facadeWindow(204, 384, 28, 44) + r(298, 392, 34, 56, C.greenDeep, 'rx="1"');
  // Right neighbour: modern, balconies.
  s += r(866, 132, 180, 316, C.plasterCool) + r(862, 126, 188, 7, C.trim);
  for (const fy of [366, 284, 202]) {
    s += r(890, fy - 62, 52, 48, C.glass) + ln(916, fy - 62, 916, fy - 14, C.trim, 2) + r(964, fy - 62, 56, 48, fy === 284 ? C.light : C.glass);
    s += r(884, fy - 26, 64, 3, C.slate) + ln(888, fy - 23, 888, fy - 6, C.slate, 1.5) + ln(944, fy - 23, 944, fy - 6, C.slate, 1.5) + r(884, fy - 8, 64, 3, C.slate) + plant(930, fy - 8, 0.55);
  }
  s += r(890, 392, 60, 56, C.glass) + ln(920, 392, 920, 448, C.trim, 2) + r(966, 392, 54, 40, C.glass);
  // Main building roof: terrace + solar panels.
  s += r(354, 110, 512, 10, C.stone) + r(358, 104, 504, 6, C.trim);
  s += p("M372 104 l14 -22 h44 l-14 22Z", C.navy) + p("M424 104 l14 -22 h44 l-14 22Z", C.navy) + plant(620, 104, 0.9) + plant(650, 104, 0.7) + r(700, 92, 50, 3, C.wood) + r(704, 95, 3, 9, C.woodDark) + r(743, 95, 3, 9, C.woodDark) + plant(800, 104, 0.85);
  // Facade strip: warm plaster, shop window and awning.
  s += r(360, 120, 146, 328, C.plasterSand);
  for (const fy of [366, 284, 202]) s += facadeWindow(392, fy - 64, 30, 46, { lit: fy === 202 }) + facadeWindow(452, fy - 64, 30, 46);
  s += r(372, 400, 120, 44, C.light) + r(372, 400, 120, 4, C.slate) + e(400, 432, 10, 6, C.sand) + e(424, 434, 9, 5, "#C8915E") + e(452, 432, 11, 6, C.sand) + r(468, 424, 14, 12, C.terracotta, 'rx="2"');
  s += p("M352 378 H512 L520 398 H344Z", C.green);
  for (let i = 0; i < 8; i++) s += p(`M${360 + i * 20} 378 h10 l1 20 h-12Z`, C.white, 'opacity=".9"');
  // Cutaway interiors.
  const walls = [C.creamWarm, C.cream, C.creamAlt, C.creamWarm];
  lv.forEach((fy, i) => {
    s += r(512, fy - 76, 342, 76, i === 0 ? C.cream : walls[i]) + slab(506, fy - 82, 354);
    if (i > 0) s += r(682, fy - 76, 5, 76, C.stone);
  });
  s += wallCut(506, 120, 328) + wallCut(854, 120, 328);
  // Shop: shelves of bread, counter, baker, customer.
  s += r(512, 444, 342, 4, "#D9DED9");
  for (const sx of [522, 760]) {
    s += r(sx, 384, 80, 48, C.wood, 'rx="1"');
    for (let row = 0; row < 3; row++) {
      s += r(sx + 3, 388 + row * 15, 74, 2, C.woodDark);
      for (let i = 0; i < 5; i++) s += e(sx + 10 + i * 15, 384 + row * 15, 6, 3.5, (i + row) % 2 ? C.sand : "#C8915E");
    }
  }
  s += pendant(620, 372) + pendant(720, 372);
  s += person({ x: 662, fy: 448, shirt: C.white, pants: C.slate, skin: skins[1], hair: C.ink, arm: "hold", flip: true });
  s += r(610, 414, 100, 34, C.wood) + r(606, 410, 108, 5, C.slate) + r(618, 396, 22, 14, C.glass, 'opacity=".9"') + e(629, 402, 6, 3, C.sand);
  s += person({ x: 742, fy: 448, shirt: C.navy, pants: C.stone, skin: skins[3], hair: C.woodDark, flip: true, arm: "hold", bun: true }) + r(714, 418, 12, 16, C.sand, 'rx="2"');
  // 1st floor: living + kitchen with child.
  s += tv(600, 366) + sofa(520, 366, C.green, C.greenDeep, 70) + person({ x: 540, fy: 366, pose: "sit", shirt: C.terracotta, skin: skins[2] }) + plant(674, 366, 0.7);
  s += kitchen(774, 366, 72) + person({ x: 756, fy: 366, shirt: C.sand, pants: C.navy, skin: skins[0], arm: "hold", hair: C.woodDark }) + chair(698, 366) + table(712, 366, 30) + person({ x: 706, fy: 366, pose: "sit", shirt: C.green, skin: skins[0], hair: C.wood, s: 0.7 });
  // 2nd floor: bedroom + home office.
  s += backWindow(560, 222, 44, 34) + bed(520, 284, C.plum, 92) + person({ x: 640, fy: 284, pose: "sit", shirt: C.sage, pants: C.slate, skin: skins[4], book: true, hair: C.ink }) + r(626, 264, 22, 10, C.wood);
  s += desk(724, 284, 64) + person({ x: 708, fy: 284, pose: "sit", shirt: C.navy, skin: skins[3], hair: C.mist }) + chair(700, 284, false) + shelf(806, 284, 62, 36);
  // 3rd floor: reading + kids' room.
  s += lamp(530, 202) + armchair(550, 202, C.navy, "#2A3B4B") + person({ x: 562, fy: 202, pose: "sit", shirt: C.terracotta, skin: skins[1], hair: C.woodDark, bun: true, book: true }) + picture(616, 146, 40, 28, C.sage) + plant(662, 202, 0.8);
  s += bed(692, 202, C.terracotta, 84) + person({ x: 806, fy: 202, shirt: C.green, pants: C.navy, skin: skins[2], s: 0.64, arm: "up" }) + box(826, 202, 10, 10, C.sand) + box(838, 202, 8, 6, C.green);
  // Street.
  s += streetlamp(150, 448) + r(456, 436, 44, 12, C.woodDark, 'rx="2"') + plant(468, 436, 0.7) + plant(488, 436, 0.6);
  s += person({ x: 252, fy: 448, pose: "walk", shirt: C.green, pants: C.navy, skin: skins[0], flip: true }) + bicycle(1060, 448, C.terracotta) + tree(1110, 448, 0.85);
  return s + saleSign(1074, 448);
}

// ---------- scene 3: rented houses (semi-detached pair) ----------
function rentedHouses() {
  const slope = (292 - 140) / 294;
  let s = brickDefs + ground(110, 990);
  // Garden left: fence, tree, gardener.
  s += tree(196, 448, 1.05);
  for (let i = 0; i < 12; i++) s += r(140 + i * 14, 424, 6, 24, C.trim, 'rx="1"');
  s += r(136, 432, 176, 3, C.trim) + person({ x: 286, fy: 448, shirt: C.sageDark, pants: C.navy, skin: skins[2], arm: "hold", hair: C.ink, flip: true }) + plant(256, 448, 0.8);
  // Roof (both halves) + chimney.
  s += r(690, 150, 18, 46, C.brickDark) + p("M302 294 L600 138 L898 294Z", "url(#hb-tiles)") + r(298, 290, 604, 6, C.roofDark);
  // Left house: facade.
  s += r(330, 296, 270, 152, C.plasterWarm) + r(330, 430, 270, 18, "url(#hb-brick)");
  s += facadeWindow(372, 306, 46, 46, { lit: true }) + facadeWindow(470, 306, 46, 46) + facadeWindow(372, 384, 46, 46) + r(500, 386, 36, 62, C.green, 'rx="1"') + r(494, 378, 48, 5, C.slate) + c(528, 418, 1.8, C.light);
  s += p("M450 232 h40 v26 h-40Z", C.trim) + r(453, 235, 34, 20, C.glass) + ln(470, 235, 470, 255, C.trim, 2);
  // Right house: cutaway.
  s += p(`M606 284 L606 156 L${600 + (284 - 153) / slope} 284Z`, C.creamWarm);
  s += r(606, 290, 258, 76, C.creamAlt) + r(606, 372, 258, 76, C.cream) + slab(600, 284, 270) + slab(600, 366, 270) + r(756, 290, 5, 76, C.stone);
  s += wallCut(600, 170, 278) + wallCut(864, 292, 156);
  // Attic: desk under the slope, boxes, skylight.
  s += bulb(650, 182, 12) + desk(652, 284, 58) + person({ x: 640, fy: 284, pose: "sit", shirt: C.terracotta, pants: C.slate, skin: skins[0], hair: C.woodDark, bun: true }) + box(760, 284, 22, 16) + box(786, 284, 16, 10, C.mist) + box(762, 268, 16, 10, C.terracotta);
  // 1st floor: bedroom + child drawing.
  s += bed(612, 366, C.sage, 96) + picture(650, 304, 34, 22, C.terracotta) + person({ x: 724, fy: 366, pose: "sit", shirt: C.navy, skin: skins[3], hair: C.sand, book: true });
  s += backWindow(790, 302, 40, 32) + table(782, 366, 50) + chair(768, 366) + person({ x: 778, fy: 366, pose: "sit", shirt: C.green, pants: C.navy, skin: skins[1], s: 0.68 }) + shelf(830, 366, 50, 30);
  // Ground floor: living-kitchen.
  s += rug(612, 448, 110, C.sage) + sofa(618, 448, C.terracotta, "#A8573D", 76) + person({ x: 640, fy: 448, pose: "sit", shirt: C.green, skin: skins[4], hair: C.ink }) + lamp(712, 448) + pendant(760, 372);
  s += kitchen(788, 448, 70) + person({ x: 768, fy: 448, shirt: C.navy, pants: C.stone, skin: skins[0], hair: C.wood, arm: "hold" });
  // Garden right: hedge, bike, tree.
  s += r(878, 420, 160, 28, C.leaf, 'rx="12"') + bicycle(900, 448, C.green) + tree(1068, 448, 0.95);
  return s + saleSign(992, 448);
}

export const sceneLabels = ["apartment_building", "mixed_use", "house"];
// The house is lower than the other buildings: scale it around its ground line so all three fill the frame alike.
// Night sky: a crescent moon and twinkling stars, drawn behind the buildings and shown only in dark mode (CSS .hb-night).
const starSpots = [[70, 40], [180, 96], [260, 30], [420, 70], [530, 22], [700, 48], [780, 104], [880, 28], [990, 84], [1170, 120], [40, 150], [600, 92]];
const nightSky =
  `<g class="hb-night"><path d="M1124 38a26 26 0 1 0 22 40a21 21 0 1 1 -22 -40Z" fill="#F3EBD3"/>` +
  starSpots.map(([x, y], i) => c(x, y, i % 3 ? 1.6 : 2.4, "#F3EBD3", `class="hb-star" style="animation-delay:-${(i * 0.53) % 3}s"`)).join("") +
  "</g>";
export const scenes = [nightSky + apartmentBuilding(), nightSky + mixedUse(), nightSky + `<g transform="translate(600 457) scale(1.18) translate(-600 -457)">${rentedHouses()}</g>`];
export const sceneSvg = (inner, attrs = "") => `<svg viewBox="0 0 1200 480" xmlns="http://www.w3.org/2000/svg" ${attrs}>${inner}</svg>`;
