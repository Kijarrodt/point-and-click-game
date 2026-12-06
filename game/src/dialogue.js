// dialogue.js — every line spoken in the game, and the typewriter that delivers
// it one letter at a time into the parchment box. Brine remembers what Mira has
// done: his lines change after the oil, after the flint, and after the light.

export const LINES = {
  brineFirst:
    'Brine: "The lamp\'s gone dark, girl. No oil in the wick, no spark in the striker. ' +
    'Find the oil can by the crate — and mind the gull, she guards her nest like rent."',
  brineHasOil:
    'Brine: "Oil! Good. Now the flint — the gull hides it in her nest, shiny as a secret. ' +
    'She won\'t mind you. Probably."',
  brineHasBoth:
    'Brine: "Oil and spark. You\'ve got the makings of a keeper, Mira. ' +
    'Climb the lamp and give this old rock its light back."',
  brineLit:
    'Brine: "There she burns! I kept this light forty winters, and tonight you kept it. ' +
    'Your mother would be proud, girl."',
  oilTake:
    'Mira: "The oil can — still half full. Brine always did say a keeper never lets a can run dry."',
  flintTake:
    'Mira: "The flint striker! The gull just watches me take it. I think she approves. Or she\'s asleep."',
  lanternDry:
    'Mira: "The wick is dry as bone. Oil first — then a spark. Brine drilled that into me."',
  lanternOiled:
    'Mira: "Oil glistens on the wick. Now — one good strike of the flint."',
  lanternNeedsSpark:
    'Mira: "The wick glistens with oil. Now I need a spark — the flint, from the gull\'s nest."',
  lanternLit:
    'Mira: "It catches! The flame climbs the glass — oh, look at her burn!"',
  doorLocked:
    'Mira: "The door\'s shut fast. Brine keeps the stairs locked till the lamp is lit — ' +
    'says a dark lighthouse is no place for climbing."',
  doorOpen:
    'Mira: "The door swings open on oiled hinges. Up the spiral stairs, to the lamp!"',
  nestEmpty:
    'Mira: "Just twigs and one very smug gull now. She got a shiny button for her trouble."',
  useOilOnLantern:
    'Mira: "Careful… steady… the oil soaks into the wick."',
  useFlintOnLantern:
    'Mira: "One strike — two — there! A spark!"',
  wrongItem:
    'Mira: "That won\'t help here. The lamp needs oil, then a spark — in that order."',
};

/** Typewriter controller for the DOM dialogue box. Click to finish, click again to close. */
export class DialogueBox {
  constructor(boxEl, speakerEl, textEl) {
    this.boxEl = boxEl;
    this.speakerEl = speakerEl;
    this.textEl = textEl;
    this.fullText = '';
    this.shown = 0;
    this.timer = null;
    this.open = false;
    this.onClose = null;
  }

  show(fullLine, instant = false) {
    const colon = fullLine.indexOf(':');
    const speaker = colon > 0 ? fullLine.slice(0, colon) : 'Mira';
    const text = colon > 0 ? fullLine.slice(colon + 1).trim() : fullLine;
    this.speakerEl.textContent = speaker;
    this.fullText = text;
    this.shown = 0;
    this.textEl.textContent = '';
    this.boxEl.classList.remove('hidden');
    this.open = true;
    clearInterval(this.timer);
    if (instant) {
      this.shown = this.fullText.length;
      this.textEl.textContent = this.fullText;
      this.timer = null;
      return;
    }
    this.timer = setInterval(() => {
      this.shown += 2;
      this.textEl.textContent = this.fullText.slice(0, this.shown);
      if (this.shown >= this.fullText.length) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }, 24);
  }

  /** Returns true when the click finished the line instead of closing the box. */
  advance() {
    if (!this.open) return false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
      this.shown = this.fullText.length;
      this.textEl.textContent = this.fullText;
      return true;
    }
    this.hide();
    return false;
  }

  hide() {
    clearInterval(this.timer);
    this.timer = null;
    this.boxEl.classList.add('hidden');
    this.open = false;
    if (this.onClose) this.onClose();
  }
}
