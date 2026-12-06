// inventory.js — Mira's pack: two slots, two objects, drawn as emoji icons in the
// DOM strip. An item can be selected (click it, or press 1 / 2) and then used on
// a hotspot; the strip always shows exactly what she carries.

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil Can', icon: '🛢️' },
  flint: { id: 'flint', name: 'Flint', icon: '✨' },
};

export class Inventory {
  constructor(slotEls) {
    this.slotEls = slotEls;
    this.items = [];
    this.selected = null;
    this.onSelect = null;
    slotEls.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (this.items[i]) this.toggleSelect(this.items[i].id);
      });
    });
  }

  add(itemId) {
    const item = ITEMS[itemId];
    if (!item || this.items.some((it) => it.id === itemId)) return false;
    this.items.push(item);
    this.render();
    return true;
  }

  has(itemId) {
    return this.items.some((it) => it.id === itemId);
  }

  toggleSelect(itemId) {
    this.selected = this.selected === itemId ? null : itemId;
    this.render();
    if (this.onSelect) this.onSelect(this.selected);
  }

  selectIndex(i) {
    if (this.items[i]) this.toggleSelect(this.items[i].id);
  }

  clearSelection() {
    this.selected = null;
    this.render();
  }

  render() {
    this.slotEls.forEach((el, i) => {
      const item = this.items[i];
      if (item) {
        el.innerHTML = '';
        const icon = document.createElement('span');
        icon.className = 'item-icon';
        icon.textContent = item.icon;
        const name = document.createElement('span');
        name.className = 'item-name';
        name.textContent = item.name;
        el.appendChild(icon);
        el.appendChild(name);
        el.classList.toggle('selected', this.selected === item.id);
      } else {
        el.innerHTML = '<span class="slot-empty">—</span>';
        el.classList.remove('selected');
      }
    });
  }
}
