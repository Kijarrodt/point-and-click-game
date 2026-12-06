// main.js — wires the game together: the animation loop, mouse and keyboard
// input, Mira's walk-to-click movement, and the screenshot states the maker
// uses to capture the game (?shot=title|story|search|lit jumps straight to a
// real state of the game, rendered by this same code).

import { SCENE, drawScene } from './scene.js';
import { drawMira, drawBrine } from './characters.js';
import { HOTSPOTS, hotspotAt, drawHotspots } from './hotspots.js';
import { DialogueBox, LINES } from './dialogue.js';
import { Inventory } from './inventory.js';
import { Puzzle } from './puzzle.js';
import { SoundBoard } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const puzzle = new Puzzle();
const sounds = new SoundBoard();
const dialogue = new DialogueBox(
  document.getElementById('dialogue'),
  document.getElementById('speaker'),
  document.getElementById('dialogue-text'),
);
const inventory = new Inventory([
  document.getElementById('slot-0'),
  document.getElementById('slot-1'),
]);
const toastEl = document.getElementById('toast');
const titleScreen = document.getElementById('title-screen');
const winBanner = document.getElementById('win-banner');

// Mira's walk state: she strolls the stone path at the cliff's foot.
const mira = {
  x: 300,
  y: SCENE.groundY,
  targetX: null,
  pendingHotspot: null,
  facing: 1,
  walkPhase: 0,
  walking: false,
};
const WALK_SPEED = 260;

let hovered = null;
let started = false;

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.remove('hidden');
  toastEl.style.opacity = '1';
  if (!shotMode) {
    setTimeout(() => {
      toastEl.style.opacity = '0';
      setTimeout(() => toastEl.classList.add('hidden'), 450);
    }, 2600);
  }
}

function say(lineKey) {
  dialogue.show(LINES[lineKey]);
}

function applyResult(result) {
  if (!result) return;
  if (result.line) say(result.line);
  if (result.toast) showToast(result.toast);
  if (result.sound) sounds.play(result.sound);
  if (puzzle.hasOil && !inventory.has('oil')) inventory.add('oil');
  if (puzzle.hasFlint && !inventory.has('flint')) inventory.add('flint');
  if (puzzle.won) {
    setTimeout(() => winBanner.classList.remove('hidden'), shotMode ? 0 : 1400);
  }
}

function walkTo(hotspot) {
  mira.targetX = hotspot.x;
  mira.pendingHotspot = hotspot;
  mira.walking = true;
}

function arrive() {
  mira.walking = false;
  mira.targetX = null;
  const hotspot = mira.pendingHotspot;
  mira.pendingHotspot = null;
  if (!hotspot) return;
  const selected = inventory.selected;
  const result = puzzle.act(hotspot.id, selected);
  inventory.clearSelection();
  applyResult(result);
}

function toGameCoords(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * SCENE.width,
    y: ((clientY - rect.top) / rect.height) * SCENE.height,
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = toGameCoords(e.clientX, e.clientY);
  hovered = hotspotAt(p.x, p.y);
  canvas.style.cursor = hovered ? hovered.cursor : 'default';
});

canvas.addEventListener('click', (e) => {
  if (!started) return;
  sounds.unlock();
  if (dialogue.open) {
    dialogue.advance();
    return;
  }
  const p = toGameCoords(e.clientX, e.clientY);
  const hotspot = hotspotAt(p.x, p.y);
  sounds.play('click');
  if (hotspot) {
    walkTo(hotspot);
  } else {
    // Clicking open ground just walks Mira there, like any point & click.
    mira.targetX = Math.max(60, Math.min(1220, p.x));
    mira.pendingHotspot = null;
    mira.walking = true;
  }
});

document.getElementById('dialogue').addEventListener('click', () => {
  dialogue.advance();
});

document.addEventListener('keydown', (e) => {
  if (e.key === '1') inventory.selectIndex(0);
  if (e.key === '2') inventory.selectIndex(1);
  if (e.key === 'Escape' && dialogue.open) dialogue.hide();
  if (e.key === 'Enter' && dialogue.open) dialogue.advance();
});

document.getElementById('begin').addEventListener('click', () => {
  sounds.unlock();
  sounds.play('click');
  titleScreen.classList.add('hidden');
  started = true;
  say('brineFirst');
});

document.getElementById('again').addEventListener('click', () => {
  puzzle.reset();
  inventory.items = [];
  inventory.clearSelection();
  inventory.render();
  winBanner.classList.add('hidden');
  dialogue.hide();
  mira.x = 300;
  mira.targetX = null;
  mira.pendingHotspot = null;
  mira.walking = false;
  started = true;
});

// Fit the 1280x720 stage into the browser window, keeping its aspect.
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1);
  document.getElementById('stage').style.setProperty('--stage-scale', String(scale));
}
window.addEventListener('resize', fitStage);
fitStage();

// ---- Screenshot states: real states of the game, for the maker's screenshots.
function applyShotState(name) {
  titleScreen.classList.add('hidden');
  started = true;
  if (name === 'title') {
    titleScreen.classList.remove('hidden');
    started = false;
    return;
  }
  if (name === 'story') {
    // Mid-game cover: both items in the pack, Brine mid-sentence, hotspots lit.
    puzzle.hasOil = true;
    puzzle.hasFlint = true;
    puzzle.metBrine = true;
    inventory.add('oil');
    inventory.add('flint');
    mira.x = 716;
    mira.facing = 1;
    dialogue.show(LINES.brineHasBoth, true);
    return;
  }
  if (name === 'search') {
    // The moment Mira lifts the flint from the gull's nest.
    puzzle.hasOil = true;
    puzzle.hasFlint = true;
    inventory.add('oil');
    inventory.add('flint');
    mira.x = SCENE.nest.x - 8;
    mira.facing = 1;
    showToast('Flint Striker added to your pack');
    return;
  }
  if (name === 'lit') {
    // The payoff: lantern burning, beam sweeping, Brine's praise on screen.
    puzzle.hasOil = true;
    puzzle.hasFlint = true;
    puzzle.oilPoured = true;
    puzzle.lanternLit = true;
    puzzle.won = true;
    puzzle.metBrine = true;
    inventory.add('oil');
    inventory.add('flint');
    mira.x = 758;
    mira.facing = 1;
    dialogue.show(LINES.brineLit, true);
    winBanner.classList.remove('hidden');
  }
}
if (shotMode) applyShotState(shotMode);

// ---- The animation loop: paint, walk, hover, repeat.
let lastT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000 || 0);
  lastT = now;

  if (mira.walking && mira.targetX !== null) {
    const dx = mira.targetX - mira.x;
    const step = WALK_SPEED * dt;
    mira.facing = dx >= 0 ? 1 : -1;
    mira.walkPhase += dt * 9;
    if (Math.abs(dx) <= step) {
      mira.x = mira.targetX;
      arrive();
    } else {
      mira.x += Math.sign(dx) * step;
    }
  }

  drawScene(ctx, now, puzzle);
  drawBrine(ctx, SCENE.brine.x, SCENE.brine.y, now);
  drawMira(ctx, mira.x, mira.y, mira.walkPhase, mira.facing, now);
  drawHotspots(ctx, now, puzzle, hovered);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
