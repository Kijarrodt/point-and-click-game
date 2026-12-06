// hotspots.js — the five things in the scene you can click. Each hotspot is a
// circle the game draws as a pulsing gold ring with a label, so it reads as
// usable at a glance. The cursor changes over each one: a hand to take, an eye
// to look, a speech mark to talk, a keyhole for the door, a flame for the lamp.

import { SCENE } from './scene.js';

export const HOTSPOTS = [
  {
    id: 'brine',
    x: SCENE.brine.x,
    y: SCENE.brine.y - 46,
    r: 56,
    label: 'Old Brine, the keeper',
    verb: 'Talk',
    cursor: 'pointer',
    icon: '💬',
  },
  {
    id: 'oil',
    x: SCENE.crate.x,
    y: SCENE.crate.y - 34,
    r: 48,
    label: 'Brass oil can',
    verb: 'Take',
    cursor: 'pointer',
    icon: '🛢️',
  },
  {
    id: 'nest',
    x: SCENE.nest.x,
    y: SCENE.nest.y + 6,
    r: 54,
    label: "The gull's nest",
    verb: 'Look',
    cursor: 'pointer',
    icon: '🪶',
  },
  {
    id: 'door',
    x: SCENE.door.x,
    y: SCENE.door.y + 4,
    r: 52,
    label: 'Lighthouse door',
    verb: 'Open',
    cursor: 'pointer',
    icon: '🚪',
  },
  {
    id: 'lantern',
    x: SCENE.lighthouse.x,
    y: SCENE.lighthouse.topY - 10,
    r: 54,
    label: 'The dark lantern room',
    verb: 'Light',
    cursor: 'pointer',
    icon: '🔦',
  },
];

/** The hotspot under a game-space point, or null. Nearest wins on overlap. */
export function hotspotAt(px, py) {
  let best = null;
  let bestD = Infinity;
  for (const h of HOTSPOTS) {
    const d = Math.hypot(px - h.x, py - h.y);
    if (d <= h.r && d < bestD) {
      best = h;
      bestD = d;
    }
  }
  return best;
}

/** Draw the pulsing rings and labels for every hotspot the player can use. */
export function drawHotspots(ctx, t, state, hovered) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const h of HOTSPOTS) {
    // The oil can and the flint stop glowing once they are in Mira's pack.
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'nest' && state.hasFlint) continue;
    // The lantern room stops glowing once it burns.
    if (h.id === 'lantern' && state.lanternLit) continue;

    const pulse = 0.5 + 0.5 * Math.sin(t * 0.0028 + h.x);
    const isHover = hovered && hovered.id === h.id;
    const r = h.r * (isHover ? 1.06 : 1) + pulse * 4;

    ctx.strokeStyle = isHover
      ? `rgba(255, 217, 138, 0.95)`
      : `rgba(255, 217, 138, ${0.35 + pulse * 0.4})`;
    ctx.lineWidth = isHover ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(h.x, h.y, r, 0, Math.PI * 2);
    ctx.stroke();
    // A small gold dot at the ring's top, orbiting slowly.
    const a = t * 0.001 + h.x;
    ctx.fillStyle = 'rgba(255, 217, 138, 0.9)';
    ctx.beginPath();
    ctx.arc(h.x + Math.cos(a) * r, h.y + Math.sin(a) * r, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Label: always on for the lantern and Brine (the story's spine), on hover
    // for the rest, so the scene stays readable without clutter.
    const showLabel = isHover || h.id === 'lantern' || h.id === 'brine';
    if (showLabel) {
      ctx.font = 'italic 15px Georgia, serif';
      const w = ctx.measureText(h.label).width + 18;
      // Above the ring normally; below it when the ring sits at the top edge.
      let ly = h.y - h.r - 26;
      if (ly < 4) ly = h.y + h.r + 6;
      ctx.fillStyle = 'rgba(10, 12, 32, 0.82)';
      roundRect(ctx, h.x - w / 2, ly, w, 24, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(217, 164, 65, 0.8)';
      ctx.lineWidth = 1;
      roundRect(ctx, h.x - w / 2, ly, w, 24, 12);
      ctx.stroke();
      ctx.fillStyle = '#ffe9b0';
      ctx.fillText(h.label, h.x, ly + 17);
    }
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
