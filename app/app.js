// DealScout logic: render the deals from data.js and keep search, filters and
// sorting working on the client. No network calls; everything comes from data.js.

import { CHECKED_AT, DEALS } from './data.js';

const VERDICT_LABEL = {
  new: 'New low',
  strong: 'Strong deal',
  routine: 'Routine sale',
};

// A new low beats a strong deal, which beats a routine sale, when sorting by
// "best deals first". Inside a tier, the bigger discount wins.
const VERDICT_RANK = { new: 0, strong: 1, routine: 2 };

const grid = document.getElementById('deal-grid');
const countLine = document.getElementById('results-line');
const searchBox = document.getElementById('search');
const categorySelect = document.getElementById('filter-category');
const storeSelect = document.getElementById('filter-store');
const discountSelect = document.getElementById('filter-discount');
const sortSelect = document.getElementById('sort');

// A filtered view can be shared as a link, e.g. ?q=lego, ?cat=TVs,
// ?store=Best%20Buy, ?min=50, ?sort=discount — the controls start from it.
const params = new URLSearchParams(location.search);
if (params.has('q')) searchBox.value = params.get('q');
if (params.has('cat')) categorySelect.value = params.get('cat');
if (params.has('store')) storeSelect.value = params.get('store');
if (params.has('min')) discountSelect.value = params.get('min');
if (params.has('sort')) sortSelect.value = params.get('sort');

function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savedOf(deal) {
  return deal.usual - deal.sale;
}

function money(amount) {
  return '$' + amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function cardHtml(deal) {
  const pct = discountOf(deal);
  const verdict = VERDICT_LABEL[deal.verdict];
  return `
    <article class="card">
      <div class="card-top">
        <span class="store">${deal.store}</span>
        <span class="category">${deal.category}</span>
      </div>
      <h2>${deal.name}</h2>
      <div class="price-row">
        <span class="sale">${money(deal.sale)}</span>
        <span class="usual">${money(deal.usual)}</span>
        <span class="off">${pct}% off</span>
      </div>
      <span class="save">Save ${money(savedOf(deal))}</span>
      <span class="verdict ${deal.verdict}">${verdict}</span>
      <p class="note">${deal.note}</p>
      <div class="meta">
        Checked <b>${CHECKED_AT}</b> · Source: <b>${deal.source}</b>
      </div>
      <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View deal at ${deal.store} &rarr;</a>
    </article>`;
}

function visibleDeals() {
  const query = searchBox.value.trim().toLowerCase();
  const category = categorySelect.value;
  const store = storeSelect.value;
  const minDiscount = Number(discountSelect.value);
  const sort = sortSelect.value;

  let list = DEALS.filter((deal) => {
    if (category !== 'all' && deal.category !== category) return false;
    if (store !== 'all' && deal.store !== store) return false;
    if (discountOf(deal) < minDiscount) return false;
    if (query) {
      const haystack = (deal.name + ' ' + deal.category + ' ' + deal.store).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (sort === 'best') {
    list.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
  } else if (sort === 'discount') {
    list.sort((a, b) => discountOf(b) - discountOf(a));
  } else if (sort === 'price-low') {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === 'saving') {
    list.sort((a, b) => savedOf(b) - savedOf(a));
  }
  return list;
}

function render() {
  const list = visibleDeals();
  grid.innerHTML = list.map(cardHtml).join('');
  const total = DEALS.length;
  countLine.textContent = list.length === total
    ? `Showing all ${total} deals — checked ${CHECKED_AT}.`
    : `Showing ${list.length} of ${total} deals — checked ${CHECKED_AT}.`;
  document.getElementById('empty-state').hidden = list.length !== 0;
}

for (const control of [searchBox, categorySelect, storeSelect, discountSelect, sortSelect]) {
  control.addEventListener('input', render);
}

render();
