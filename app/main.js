// main.js — wires the controls to the deal list.
// Reads the search box, category chips, store / discount / sort selects and
// the "real deals only" box, re-renders on every change, and starts with the
// full list sorted best-deal-first.

import { DEALS, CATEGORIES, STORES, CHECKED_NOTE } from './deals.js';
import { applyFilters } from './filters.js';
import { renderDeals, renderSummary } from './render.js';

const grid = document.getElementById('deals');
const empty = document.getElementById('empty');
const count = document.getElementById('count');
const summary = document.getElementById('summary');
const search = document.getElementById('search');
const chips = document.getElementById('category-chips');
const storeSelect = document.getElementById('store-filter');
const discountSelect = document.getElementById('discount-filter');
const sortSelect = document.getElementById('sort-filter');
const realOnly = document.getElementById('real-only');

const controls = { query: '', category: 'All', store: 'All', minDiscount: 0, sort: 'best', realOnly: false };

// The words the count line uses for the active sort, so it never claims the
// list is "sorted best deal first" when the shopper picked another order.
const SORT_LABELS = {
  best: 'best deal first',
  discount: 'biggest % off first',
  saving: 'biggest $ saving first',
  'price-low': 'lowest price first',
  'price-high': 'highest price first',
};

function refresh() {
  renderDeals(applyFilters(DEALS, controls), grid, empty, count, SORT_LABELS[controls.sort]);
}

for (const category of CATEGORIES) {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'chip';
  chip.textContent = category;
  chip.setAttribute('aria-pressed', category === 'All' ? 'true' : 'false');
  chip.addEventListener('click', () => {
    controls.category = category;
    for (const other of chips.children) other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
    refresh();
  });
  chips.append(chip);
}

for (const store of STORES) {
  const option = document.createElement('option');
  option.value = store;
  option.textContent = store === 'All' ? 'All stores' : store;
  storeSelect.append(option);
}

search.addEventListener('input', () => { controls.query = search.value; refresh(); });
storeSelect.addEventListener('change', () => { controls.store = storeSelect.value; refresh(); });
discountSelect.addEventListener('change', () => { controls.minDiscount = Number(discountSelect.value); refresh(); });
sortSelect.addEventListener('change', () => { controls.sort = sortSelect.value; refresh(); });
realOnly.addEventListener('change', () => { controls.realOnly = realOnly.checked; refresh(); });

renderSummary(DEALS, summary);
refresh();
console.log(CHECKED_NOTE);
