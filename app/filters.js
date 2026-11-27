// filters.js — search, filter and sort logic for the Bargain Board.
// Pure functions over the deal list so the behaviour is easy to test and to
// reason about: one function takes the deals plus the current controls and
// returns the deals to show, in order.

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

const VERDICT_RANK = { real: 0, strong: 1, solid: 2, weak: 3 };

export function applyFilters(deals, controls) {
  const query = (controls.query || '').trim().toLowerCase();
  const wanted = deals.filter((deal) => {
    if (controls.category !== 'All' && deal.category !== controls.category) return false;
    if (controls.store !== 'All' && deal.store !== controls.store) return false;
    if (discountOf(deal) < controls.minDiscount) return false;
    if (controls.realOnly && deal.verdict !== 'real') return false;
    if (query) {
      const haystack = [deal.name, deal.store, deal.category, deal.verdictNote].join(' ').toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
  const sorted = [...wanted];
  switch (controls.sort) {
    case 'discount':
      sorted.sort((a, b) => discountOf(b) - discountOf(a));
      break;
    case 'saving':
      sorted.sort((a, b) => savingOf(b) - savingOf(a));
      break;
    case 'price-low':
      sorted.sort((a, b) => a.sale - b.sale);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.sale - a.sale);
      break;
    case 'best':
    default:
      sorted.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
      break;
  }
  return sorted;
}

export function totalsFor(deals) {
  const totalSaving = deals.reduce((sum, deal) => sum + savingOf(deal), 0);
  const best = deals.reduce((top, deal) => (discountOf(deal) > discountOf(top) ? deal : top), deals[0]);
  const realCount = deals.filter((deal) => deal.verdict === 'real').length;
  return { count: deals.length, totalSaving, best, realCount };
}
