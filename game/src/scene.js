// scene.js — paints the whole backdrop of Gull Rock on the canvas:
// dusk sky, stars, moon, sea, cliff, the striped lighthouse and its lantern room,
// plus the foreground props (crate, gull's nest, rocks, path). No image files:
// every brush stroke is code, so the game runs offline from its own files.

export const SCENE = {
  width: 1280,
  height: 720,
  groundY: 618,
  horizonY: 428,
  // Lighthouse geometry, shared with hotspots.js and characters.js.
  lighthouse: { x: 905, topY: 78, baseY: 622, halfWTop: 26, halfWBase: 46 },
  door: { x: 945, y: 548 },
  crate: { x: 178, y: 585 },
  nest: { x: 622, y: 512 },
  brine: { x: 838, y: 600 },
};

const STARS = [];
for (let i = 0; i < 130; i++) {
  // Deterministic starfield: same sky on every run, so screenshots are stable.
  const s = Math.sin(i * 127.1) * 43758.5453;
  const frac = s - Math.floor(s);
  const s2 = Math.sin(i * 311.7) * 12543.1234;
  const frac2 = s2 - Math.floor(s2);
  STARS.push({
    x: frac * 1280,
    y: frac2 * 380,
    r: 0.6 + frac2 * 1.5,
    phase: frac * Math.PI * 2,
  });
}

const CLOUDS = [
  { x: 120, y: 96, w: 210, h: 26, speed: 4 },
  { x: 520, y: 60, w: 260, h: 30, speed: 3 },
  { x: 980, y: 150, w: 190, h: 22, speed: 5 },
];

function drawSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE.horizonY);
  g.addColorStop(0, '#0d1233');
  g.addColorStop(0.45, '#2a2350');
  g.addColorStop(0.78, '#7a4a63');
  g.addColorStop(1, '#e08a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.horizonY + 2);

  // Twinkling stars, fading out toward the bright horizon.
  for (const s of STARS) {
    const fade = Math.max(0, 1 - s.y / 360);
    const tw = 0.55 + 0.45 * Math.sin(t * 0.0016 + s.phase);
    ctx.globalAlpha = fade * tw;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Low harvest moon with a warm halo.
  const mx = 218, my = 150, mr = 46;
  const halo = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.4);
  halo.addColorStop(0, 'rgba(255, 226, 150, 0.5)');
  halo.addColorStop(1, 'rgba(255, 226, 150, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 178, 110, 0.28)';
  ctx.beginPath();
  ctx.arc(mx - 22, my + 2, 4.5, 0, Math.PI * 2);
  ctx.arc(mx + 18, my - 14, 3.5, 0, Math.PI * 2);
  ctx.arc(mx + 4, my + 22, 3, 0, Math.PI * 2);
  ctx.arc(mx - 8, my - 24, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Slow-drifting clouds: clusters of soft puffs, amber-lit underneath.
  for (const c of CLOUDS) {
    const cx = ((c.x + (t * 0.004 * c.speed)) % 1500) - 120;
    ctx.fillStyle = 'rgba(52, 40, 76, 0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - c.w * 0.28, c.y, c.w * 0.3, c.h * 0.42, 0, 0, Math.PI * 2);
    ctx.ellipse(cx, c.y - c.h * 0.22, c.w * 0.36, c.h * 0.5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + c.w * 0.3, c.y, c.w * 0.28, c.h * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(224, 138, 78, 0.16)';
    ctx.beginPath();
    ctx.ellipse(cx, c.y + c.h * 0.28, c.w * 0.42, c.h * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSea(ctx, t) {
  const g = ctx.createLinearGradient(0, SCENE.horizonY, 0, 560);
  g.addColorStop(0, '#c97a4e');
  g.addColorStop(0.25, '#5d4a6e');
  g.addColorStop(1, '#1d2447');
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE.horizonY, SCENE.width, 560 - SCENE.horizonY);

  // Moon's glitter path on the water.
  for (let i = 0; i < 26; i++) {
    const y = SCENE.horizonY + 8 + i * 5;
    const w = 26 + i * 7 + Math.sin(t * 0.002 + i) * 10;
    ctx.fillStyle = `rgba(255, 214, 140, ${0.34 - i * 0.011})`;
    ctx.fillRect(218 - w / 2 + Math.sin(t * 0.001 + i * 2) * 6, y, w, 2.4);
  }
  // Rolling wave lines.
  ctx.strokeStyle = 'rgba(255, 220, 170, 0.22)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 452 + row * 26;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 16) {
      const yy = y + Math.sin(x * 0.012 + t * 0.0012 + row * 1.7) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // A distant fishing boat, lamps lit.
  const bx = 1120 + Math.sin(t * 0.0002) * 12;
  ctx.fillStyle = '#141a38';
  ctx.beginPath();
  ctx.moveTo(bx - 34, 452);
  ctx.lineTo(bx + 34, 452);
  ctx.lineTo(bx + 22, 464);
  ctx.lineTo(bx - 22, 464);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(bx, 444, 3.4, 0, Math.PI * 2);
  ctx.fill();
}

function drawCliff(ctx) {
  // Rocky headland the lighthouse stands on, with grass tufts and painted texture.
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.bezierCurveTo(180, 520, 320, 560, 470, 540);
  ctx.bezierCurveTo(640, 520, 760, 566, 900, 548);
  ctx.bezierCurveTo(1060, 530, 1180, 560, 1280, 544);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2c211a';
  ctx.beginPath();
  ctx.moveTo(0, 600);
  ctx.bezierCurveTo(240, 580, 420, 622, 660, 600);
  ctx.bezierCurveTo(880, 582, 1080, 624, 1280, 600);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();

  // Painted rock cracks and pebbles.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  const cracks = [[120, 640, 190, 668], [520, 636, 580, 700], [980, 640, 1040, 690], [1120, 612, 1180, 648]];
  for (const [x1, y1, x2, y2] of cracks) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(214, 190, 150, 0.35)';
  for (const [x, y, r] of [[260, 660, 4], [420, 690, 5], [760, 668, 4], [1180, 680, 5], [60, 690, 4]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Grass tufts catching the last light.
  ctx.strokeStyle = '#5d6b34';
  ctx.lineWidth = 2;
  for (const gx of [90, 330, 470, 700, 1150, 1240]) {
    for (let b = -2; b <= 2; b++) {
      ctx.beginPath();
      ctx.moveTo(gx + b * 3, 636);
      ctx.quadraticCurveTo(gx + b * 5, 622, gx + b * 8, 614);
      ctx.stroke();
    }
  }
  // Worn stone path Mira walks on.
  ctx.fillStyle = 'rgba(190, 168, 128, 0.5)';
  for (const [x, y, w] of [[240, 648, 66], [380, 656, 72], [520, 652, 66], [660, 660, 70], [800, 654, 64]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLighthouse(ctx, t, state) {
  const L = SCENE.lighthouse;
  // Tower: cream and coral bands, tapering upward.
  const bands = ['#f3e3c2', '#d95f4b', '#f3e3c2', '#d95f4b', '#f3e3c2'];
  const bandH = (L.baseY - L.topY) / bands.length;
  for (let i = 0; i < bands.length; i++) {
    const y0 = L.topY + i * bandH;
    const y1 = y0 + bandH;
    const w0 = L.halfWTop + ((L.halfWBase - L.halfWTop) * (y0 - L.topY)) / (L.baseY - L.topY);
    const w1 = L.halfWTop + ((L.halfWBase - L.halfWTop) * (y1 - L.topY)) / (L.baseY - L.topY);
    ctx.fillStyle = bands[i];
    ctx.beginPath();
    ctx.moveTo(L.x - w0, y0);
    ctx.lineTo(L.x + w0, y0);
    ctx.lineTo(L.x + w1, y1);
    ctx.lineTo(L.x - w1, y1);
    ctx.closePath();
    ctx.fill();
    // Shading on the tower's dark side.
    ctx.fillStyle = 'rgba(40, 20, 40, 0.16)';
    ctx.beginPath();
    ctx.moveTo(L.x + w0 * 0.35, y0);
    ctx.lineTo(L.x + w0, y0);
    ctx.lineTo(L.x + w1, y1);
    ctx.lineTo(L.x + w1 * 0.35, y1);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery railing and dome.
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(L.x - 34, L.topY - 14, 68, 16);
  ctx.fillStyle = '#3d3a44';
  ctx.beginPath();
  ctx.arc(L.x, L.topY - 16, 30, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(L.x, L.topY - 44, 5, 0, Math.PI * 2);
  ctx.fill();

  // Lantern room: dark glass while unlit, blazing gold once relit.
  const glassY = L.topY - 52;
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(L.x, glassY, 6, L.x, glassY, 130);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(L.x - 140, glassY - 140, 280, 280);
  }
  ctx.fillStyle = state.lanternLit ? '#ffe9a0' : '#20263f';
  ctx.fillRect(L.x - 24, glassY, 48, 38);
  ctx.strokeStyle = '#1c1a22';
  ctx.lineWidth = 3;
  ctx.strokeRect(L.x - 24, glassY, 48, 38);
  ctx.beginPath();
  ctx.moveTo(L.x, glassY);
  ctx.lineTo(L.x, glassY + 38);
  ctx.stroke();
  if (state.lanternLit) {
    // Sweeping beam, rotating slowly across the sea and sky.
    const ang = -0.5 + Math.sin(t * 0.00045) * 0.85;
    ctx.save();
    ctx.translate(L.x, glassY + 18);
    ctx.rotate(ang);
    const beam = ctx.createLinearGradient(0, 0, 560, 0);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(560, -90);
    ctx.lineTo(560, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Door at the tower's foot, with a round window above it.
  ctx.fillStyle = '#4a2f1d';
  ctx.beginPath();
  ctx.moveTo(SCENE.door.x - 26, SCENE.door.y + 34);
  ctx.lineTo(SCENE.door.x - 26, SCENE.door.y - 22);
  ctx.quadraticCurveTo(SCENE.door.x, SCENE.door.y - 44, SCENE.door.x + 26, SCENE.door.y - 22);
  ctx.lineTo(SCENE.door.x + 26, SCENE.door.y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(SCENE.door.x + 14, SCENE.door.y + 6, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(L.x, L.topY + 120, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e2a33';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawProps(ctx, t, state) {
  // Wooden crate holding the brass oil can.
  const c = SCENE.crate;
  ctx.fillStyle = '#6d4a26';
  ctx.fillRect(c.x - 34, c.y - 30, 68, 42);
  ctx.strokeStyle = '#4a2f1d';
  ctx.lineWidth = 3;
  ctx.strokeRect(c.x - 34, c.y - 30, 68, 42);
  ctx.beginPath();
  ctx.moveTo(c.x - 34, c.y - 30);
  ctx.lineTo(c.x + 34, c.y + 12);
  ctx.moveTo(c.x + 34, c.y - 30);
  ctx.lineTo(c.x - 34, c.y + 12);
  ctx.stroke();
  if (!state.hasOil) {
    // Brass oil can with a long spout, catching the moonlight.
    ctx.fillStyle = '#c9973f';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y - 40, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b95c';
    ctx.fillRect(c.x - 4, c.y - 58, 8, 16);
    ctx.beginPath();
    ctx.moveTo(c.x + 12, c.y - 46);
    ctx.quadraticCurveTo(c.x + 30, c.y - 52, c.x + 32, c.y - 38);
    ctx.lineTo(c.x + 26, c.y - 36);
    ctx.quadraticCurveTo(c.x + 22, c.y - 44, c.x + 10, c.y - 40);
    ctx.closePath();
    ctx.fill();
  }

  // Gull's nest on a flat rock, with the flint striker inside.
  const n = SCENE.nest;
  ctx.fillStyle = '#4a4038';
  ctx.beginPath();
  ctx.ellipse(n.x, n.y + 34, 66, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a5c34';
  ctx.beginPath();
  ctx.ellipse(n.x, n.y + 22, 52, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a8874f';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(n.x - 44 + i * 14, n.y + 14);
    ctx.quadraticCurveTo(n.x - 40 + i * 14, n.y + 26, n.x - 34 + i * 14, n.y + 30);
    ctx.stroke();
  }
  if (!state.hasFlint) {
    // Flint striker: a grey shard with a steel edge, glinting.
    const glint = 0.5 + 0.5 * Math.sin(t * 0.003);
    ctx.fillStyle = '#8d9299';
    ctx.beginPath();
    ctx.moveTo(n.x - 12, n.y + 16);
    ctx.lineTo(n.x + 10, n.y + 2);
    ctx.lineTo(n.x + 14, n.y + 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = `rgba(255, 255, 255, ${0.35 + glint * 0.45})`;
    ctx.beginPath();
    ctx.moveTo(n.x - 8, n.y + 14);
    ctx.lineTo(n.x + 8, n.y + 4);
    ctx.lineTo(n.x + 10, n.y + 10);
    ctx.closePath();
    ctx.fill();
  }
  // The gull herself, dozing on the nest's rim, bobbing gently.
  const gy = n.y + 6 + Math.sin(t * 0.0012) * 2;
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.ellipse(n.x - 30, gy, 20, 12, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(n.x - 46, gy - 10, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(n.x - 53, gy - 11);
  ctx.lineTo(n.x - 62, gy - 8);
  ctx.lineTo(n.x - 53, gy - 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1a22';
  ctx.beginPath();
  ctx.arc(n.x - 48, gy - 12, 1.6, 0, Math.PI * 2);
  ctx.fill();
}

/** Paint one frame of the scene. `state` carries the puzzle flags the art reacts to. */
export function drawScene(ctx, t, state) {
  drawSky(ctx, t);
  drawSea(ctx, t);
  drawCliff(ctx);
  drawLighthouse(ctx, t, state);
  drawProps(ctx, t, state);
}
