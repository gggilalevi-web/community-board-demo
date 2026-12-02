// Member directory (US-2): cards, free-text search (name, city, bio) and field filter.
// Uses only board-shell classes (see the comment block at the top of styles.css).
import { MEMBERS, FIELDS } from '../data.js';

const mount = document.getElementById('members-mount');

const fieldName = new Map(FIELDS.map((f) => [f.id, f.name]));
const ALL = 'all';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function normalize(s) {
  return String(s).toLocaleLowerCase('he').replace(/\s+/g, ' ').trim();
}

function memberCard(m) {
  const card = el('div', 'card');
  card.setAttribute('role', 'listitem');

  const head = el('div', 'row');
  const avatar = el('span', 'avatar', m.initials);
  avatar.setAttribute('aria-hidden', 'true');
  const titles = el('div');
  titles.append(el('h3', 'card__title', m.full_name));
  titles.append(el('p', 'card__meta', `${fieldName.get(m.field_id) || ''} · ${m.city}`));
  head.append(avatar, titles);

  card.append(head, el('p', 'card__body', m.bio));
  return card;
}

function render() {
  if (!mount) return;

  // Toolbar: search + field filter, each with a visible label.
  const toolbar = el('div', 'toolbar');
  toolbar.setAttribute('role', 'search');
  toolbar.setAttribute('aria-label', 'חיפוש בספריית החברות');

  const searchField = el('div', 'field');
  const searchLabel = el('label', 'label', 'חיפוש');
  searchLabel.htmlFor = 'members-search';
  const search = el('input', 'input');
  search.type = 'search';
  search.id = 'members-search';
  search.placeholder = 'שם, עיר או מילה מהתיאור';
  search.autocomplete = 'off';
  searchField.append(searchLabel, search);

  const filterField = el('div', 'field');
  const filterLabel = el('label', 'label', 'תחום');
  filterLabel.htmlFor = 'members-field';
  const select = el('select', 'select');
  select.id = 'members-field';
  select.append(new Option('הכול', ALL));
  for (const f of FIELDS) select.append(new Option(f.name, f.id));
  filterField.append(filterLabel, select);

  toolbar.append(searchField, filterField);

  const status = el('p', 'muted');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  const list = el('div', 'card-grid');
  list.setAttribute('role', 'list');
  list.setAttribute('aria-label', 'חברות הקהילה');

  const empty = el('p', 'empty', 'לא נמצאו חברות שמתאימות לחיפוש. נסי מילה אחרת או בחרי "הכול" בתחום.');

  const cards = MEMBERS.map((m) => ({
    m,
    node: memberCard(m),
    haystack: normalize([m.full_name, m.city, m.bio].join(' ')),
  }));
  // .card and .card-grid set display, which overrides [hidden]: swap nodes in and out instead.
  function update() {
    const q = normalize(search.value);
    const field = select.value;
    const matches = cards.filter(
      (c) => (field === ALL || c.m.field_id === field) && (!q || c.haystack.includes(q)),
    );
    list.replaceChildren(...matches.map((c) => c.node));
    if (matches.length) {
      results.replaceChildren(list);
      status.textContent = `מוצגות ${matches.length} מתוך ${cards.length} חברות`;
    } else {
      results.replaceChildren(empty);
      status.textContent = 'לא נמצאו תוצאות';
    }
  }

  search.addEventListener('input', update);
  select.addEventListener('change', update);

  const results = el('div');
  const wrap = el('div', 'stack');
  wrap.append(toolbar, status, results);
  mount.replaceChildren(wrap);
  update();
}

render();
