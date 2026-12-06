// puzzle.js — the little story-machine of Gull Rock. One puzzle, solved from the
// story, not by combining everything with everything: the lamp needs oil first,
// then a spark, and Brine's advice is what tells you so. Every action returns
// the line Mira or Brine says, and whether the scene changed.

export class Puzzle {
  constructor() {
    this.reset();
  }

  reset() {
    this.metBrine = false;
    this.hasOil = false;
    this.hasFlint = false;
    this.oilPoured = false;
    this.lanternLit = false;
    this.doorOpened = false;
    this.won = false;
  }

  /** What happens when Mira arrives at a hotspot. `selectedItem` is the pack item
   *  she is holding out, or null. Returns { line, toast, sound, arrived }. */
  act(hotspotId, selectedItem) {
    switch (hotspotId) {
      case 'brine': {
        this.metBrine = true;
        if (this.lanternLit) return { line: 'brineLit', sound: 'talk' };
        if (this.hasOil && this.hasFlint) return { line: 'brineHasBoth', sound: 'talk' };
        if (this.hasOil) return { line: 'brineHasOil', sound: 'talk' };
        return { line: 'brineFirst', sound: 'talk' };
      }
      case 'oil': {
        if (this.hasOil) return { line: 'nestEmpty', sound: 'talk' };
        this.hasOil = true;
        return { line: 'oilTake', toast: 'Brass Oil Can added to your pack', sound: 'pickup' };
      }
      case 'nest': {
        if (this.hasFlint) return { line: 'nestEmpty', sound: 'talk' };
        this.hasFlint = true;
        return { line: 'flintTake', toast: 'Flint Striker added to your pack', sound: 'pickup' };
      }
      case 'door': {
        if (this.lanternLit) {
          this.doorOpened = true;
          return { line: 'doorOpen', sound: 'open' };
        }
        return { line: 'doorLocked', sound: 'talk' };
      }
      case 'lantern': {
        if (this.lanternLit) return { line: 'lanternLit', sound: 'talk' };
        // A spark before oil is the classic mistake: the story says so.
        if (selectedItem === 'flint' && !this.oilPoured) {
          return { line: 'wrongItem', sound: 'wrong' };
        }
        if (selectedItem === 'oil' && this.oilPoured) {
          return { line: 'wrongItem', sound: 'wrong' };
        }
        if (!this.oilPoured) {
          if (!this.hasOil) return { line: 'lanternDry', sound: 'talk' };
          // Walking up to the lamp with the oil in hand pours it at once.
          this.oilPoured = true;
          return { line: 'useOilOnLantern', sound: 'pour' };
        }
        if (!this.hasFlint) return { line: 'lanternNeedsSpark', sound: 'talk' };
        return this.lightLantern();
      }
      default:
        return { line: 'wrongItem', sound: 'talk' };
    }
  }

  lightLantern() {
    this.lanternLit = true;
    this.won = true;
    return { line: 'lanternLit', sound: 'win' };
  }
}
