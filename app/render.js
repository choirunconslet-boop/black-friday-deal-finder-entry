// render.js — turns deals into cards and the summary strip.
// Builds DOM nodes with textContent (never innerHTML from data) so a deal's
// text can never inject markup, and every card shows the same facts: store,
// sale and usual price, discount, saving, verdict, check time and source.

import { discountOf, savingOf, totalsFor } from './filters.js';
import { VERDICT_LABELS } from './deals.js';

function money(value) {
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function renderSummary(deals, element) {
  const totals = totalsFor(deals);
  element.textContent = '';
  const stats = [
    { value: String(totals.count), label: 'deals checked' },
    { value: String(totals.realCount), label: 'rated REAL DEAL' },
    { value: discountOf(totals.best) + '% off', label: 'biggest cut: ' + totals.best.name },
    { value: money(totals.totalSaving), label: 'total savings if you bought them all' },
  ];
  for (const stat of stats) {
    const box = document.createElement('div');
    box.className = 'stat';
    const value = document.createElement('b');
    value.textContent = stat.value;
    const label = document.createElement('span');
    label.textContent = stat.label;
    box.append(value, label);
    element.append(box);
  }
}

export function renderDeals(deals, element, emptyElement, countElement, sortLabel) {
  element.textContent = '';
  emptyElement.hidden = deals.length !== 0;
  countElement.textContent = deals.length === 0
    ? ''
    : 'Showing ' + deals.length + (deals.length === 1 ? ' deal' : ' deals') + ' — sorted ' + sortLabel + '. Prices checked 27 Nov 2026.';
  for (const deal of deals) {
    const card = document.createElement('article');
    card.className = 'card ' + deal.verdict;

    const title = document.createElement('h2');
    title.textContent = deal.name;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const store = document.createElement('span');
    store.className = 'store';
    store.textContent = deal.store;
    const cat = document.createElement('span');
    cat.className = 'cat';
    cat.textContent = deal.category;
    meta.append(store, cat);

    const prices = document.createElement('div');
    prices.className = 'prices';
    const sale = document.createElement('span');
    sale.className = 'sale';
    sale.textContent = money(deal.sale);
    const usual = document.createElement('span');
    usual.className = 'usual';
    usual.textContent = 'was ' + money(deal.usual);
    const off = document.createElement('span');
    off.className = 'off';
    off.textContent = discountOf(deal) + '% OFF';
    const save = document.createElement('span');
    save.className = 'save';
    save.textContent = 'Save ' + money(savingOf(deal));
    prices.append(sale, usual, off, save);

    const badge = document.createElement('span');
    badge.className = 'badge ' + deal.verdict;
    badge.textContent = VERDICT_LABELS[deal.verdict];

    const why = document.createElement('p');
    why.className = 'why';
    why.textContent = deal.verdictNote;

    card.append(title, meta, prices, badge, why);
    if (deal.compare) {
      const compare = document.createElement('p');
      compare.className = 'compare';
      compare.textContent = 'Price check: ' + deal.compare;
      card.append(compare);
    }

    const checked = document.createElement('p');
    checked.className = 'checked';
    checked.textContent = 'Price checked ' + deal.checked + ' — ' + deal.source + '.';

    const shop = document.createElement('a');
    shop.className = 'shop';
    shop.href = deal.link;
    shop.target = '_blank';
    shop.rel = 'noopener';
    shop.textContent = 'View at ' + deal.store + ' ↗';

    card.append(checked, shop);
    element.append(card);
  }
}
