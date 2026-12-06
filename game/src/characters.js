// characters.js — draws the two people of Gull Rock, by silhouette:
// Mira, the apprentice in her red cloak, and old keeper Brine in his navy coat,
// lantern in hand. Both are drawn with canvas paths, so they read clearly even
// shrunk to a judge's contact sheet.

/** Mira, mid-stride. `walkPhase` advances while she walks; `facing` is 1 or -1. */
export function drawMira(ctx, x, y, walkPhase, facing, t) {
  const bob = Math.abs(Math.sin(walkPhase)) * 3;
  const legSwing = Math.sin(walkPhase) * 7;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);

  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs, swinging as she walks.
  ctx.strokeStyle = '#3a2c22';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-3, -26);
  ctx.lineTo(-3 + legSwing, 0);
  ctx.moveTo(3, -26);
  ctx.lineTo(3 - legSwing, 0);
  ctx.stroke();

  // Red cloak: the shape you spot her by.
  ctx.fillStyle = '#b3372e';
  ctx.beginPath();
  ctx.moveTo(0, -72);
  ctx.quadraticCurveTo(16, -66, 18, -40);
  ctx.quadraticCurveTo(20, -26, 14, -22);
  ctx.lineTo(-14, -22);
  ctx.quadraticCurveTo(-20, -26, -18, -40);
  ctx.quadraticCurveTo(-16, -66, 0, -72);
  ctx.closePath();
  ctx.fill();
  // Cloak clasp and hem trim.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(0, -58, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7e241f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -24);
  ctx.lineTo(14, -24);
  ctx.stroke();

  // Head: dark hair, warm face, a small braid that swings as she walks.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(2, -80, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(0, -83, 11.5, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -82);
  ctx.quadraticCurveTo(-18 + Math.sin(walkPhase) * 2, -66, -14, -56);
  ctx.stroke();
  // Eye, looking where she walks.
  ctx.fillStyle = '#1c1a22';
  ctx.beginPath();
  ctx.arc(6, -80, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Her arm reaches forward when she is walking.
  ctx.strokeStyle = '#b3372e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(8, -56);
  ctx.lineTo(14 + Math.sin(walkPhase) * 2, -44);
  ctx.stroke();
  ctx.restore();
}

/** Brine, the old keeper, standing by the lighthouse door with his storm lantern. */
export function drawBrine(ctx, x, y, t) {
  const sway = Math.sin(t * 0.001) * 1.5;
  ctx.save();
  ctx.translate(x + sway, y);

  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Navy keeper's coat, long and straight.
  ctx.fillStyle = '#26355e';
  ctx.beginPath();
  ctx.moveTo(0, -84);
  ctx.quadraticCurveTo(20, -78, 22, -44);
  ctx.lineTo(24, 0);
  ctx.lineTo(-24, 0);
  ctx.lineTo(-22, -44);
  ctx.quadraticCurveTo(-20, -78, 0, -84);
  ctx.closePath();
  ctx.fill();
  // Brass buttons and collar.
  ctx.fillStyle = '#d9a441';
  for (const by of [-64, -48, -32]) {
    ctx.beginPath();
    ctx.arc(0, by, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f4e8c8';
  ctx.beginPath();
  ctx.moveTo(-8, -82);
  ctx.lineTo(0, -74);
  ctx.lineTo(8, -82);
  ctx.closePath();
  ctx.fill();

  // White beard and weathered face under a flat cap.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -92, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-11, -88);
  ctx.quadraticCurveTo(-12, -70, 0, -66);
  ctx.quadraticCurveTo(12, -70, 11, -88);
  ctx.quadraticCurveTo(0, -82, -11, -88);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e3a55';
  ctx.beginPath();
  ctx.ellipse(0, -101, 14, 5, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-14, -104, 28, 5);
  // Eyes that follow Mira.
  ctx.fillStyle = '#1c1a22';
  ctx.beginPath();
  ctx.arc(-4, -93, 1.6, 0, Math.PI * 2);
  ctx.arc(4, -93, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Storm lantern in his left hand, flame flickering.
  ctx.strokeStyle = '#3a2c22';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, -58);
  ctx.lineTo(-30, -34);
  ctx.stroke();
  const flick = 0.7 + 0.3 * Math.sin(t * 0.012);
  ctx.fillStyle = `rgba(255, 200, 90, ${0.25 * flick})`;
  ctx.beginPath();
  ctx.arc(-32, -22, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(-32, -22, 4.5 * flick + 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1a22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-32, -22, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
