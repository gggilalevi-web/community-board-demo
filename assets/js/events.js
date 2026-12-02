// Events calendar (US-1, R1). Month grid Sun–Sat, dates in Asia/Jerusalem.
import { EVENTS } from '../data.js';

const TZ = 'Asia/Jerusalem';
const WEEKDAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
const WEEKDAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

const mount = document.getElementById('calendar-mount');

// Today's date (YYYY-MM-DD) in Jerusalem, regardless of the viewer's time zone.
function todayInJerusalem() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function timeRange(ev) {
  return ev.end_time ? `${ev.start_time}–${ev.end_time}` : ev.start_time;
}

// ---------- Dialog (built once; the shell styles .dialog) ----------
let dialog;
function getDialog() {
  if (dialog) return dialog;
  dialog = el('dialog', 'dialog');
  dialog.setAttribute('aria-labelledby', 'event-dialog-title');
  const header = el('div', 'dialog__header');
  const title = el('h3', 'dialog__title');
  title.id = 'event-dialog-title';
  const close = el('button', 'btn btn--icon btn--ghost dialog__close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'סגירה');
  close.addEventListener('click', () => dialog.close());
  header.append(title, close);
  const body = el('div', 'dialog__body');
  dialog.append(header, body);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  document.body.append(dialog);
  return dialog;
}

let lastTrigger = null;
function openEvent(ev, trigger) {
  const d = getDialog();
  d.querySelector('.dialog__title').textContent = ev.title;
  const body = d.querySelector('.dialog__body');
  body.replaceChildren();
  const [y, m, day] = ev.date.split('-').map(Number);
  const weekday = WEEKDAY_NAMES[new Date(Date.UTC(y, m - 1, day)).getUTCDay()];
  body.append(
    el('p', 'card__meta', `יום ${weekday}, ${day} ב${MONTHS[m - 1]} ${y} · ${timeRange(ev)}`),
    el('p', 'card__meta', `מיקום: ${ev.location}`),
    el('p', 'card__body', ev.description),
  );
  if (ev.is_real) body.prepend(el('span', 'badge badge--real', 'אירוע אמיתי'));
  lastTrigger = trigger;
  d.showModal();
}

// ---------- Month grid ----------
const today = todayInJerusalem();
let viewYear = Number(today.slice(0, 4));
let viewMonth = Number(today.slice(5, 7)) - 1;

function render(focusSelector) {
  const first = new Date(Date.UTC(viewYear, viewMonth, 1));
  const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
  const lead = first.getUTCDay(); // 0 = Sunday
  const totalCells = Math.ceil((lead + daysInMonth) / 7) * 7;

  const wrap = el('div', 'month');

  const header = el('div', 'month__header');
  const prev = el('button', 'btn btn--icon', '›'); // RTL: previous sits on the right
  prev.type = 'button';
  prev.setAttribute('aria-label', 'החודש הקודם');
  prev.dataset.nav = 'prev';
  const title = el('h3', 'month__title', `${MONTHS[viewMonth]} ${viewYear}`);
  title.setAttribute('aria-live', 'polite');
  const next = el('button', 'btn btn--icon', '‹');
  next.type = 'button';
  next.setAttribute('aria-label', 'החודש הבא');
  next.dataset.nav = 'next';
  prev.addEventListener('click', () => { shift(-1); render('[data-nav="prev"]'); });
  next.addEventListener('click', () => { shift(1); render('[data-nav="next"]'); });
  header.append(prev, title, next);

  const grid = el('div', 'month__grid');
  grid.setAttribute('role', 'list');
  grid.setAttribute('aria-label', `${MONTHS[viewMonth]} ${viewYear}`);
  for (const w of WEEKDAYS) {
    const wd = el('div', 'month__weekday', w);
    wd.setAttribute('aria-hidden', 'true');
    grid.append(wd);
  }

  for (let i = 0; i < totalCells; i++) {
    const date = new Date(Date.UTC(viewYear, viewMonth, 1 - lead + i));
    const y = date.getUTCFullYear(), m = date.getUTCMonth(), d = date.getUTCDate();
    const key = iso(y, m, d);
    const out = m !== viewMonth;
    const cell = el('div', 'month__day' + (out ? ' month__day--out' : '') + (key === today ? ' month__day--today' : ''));
    cell.setAttribute('role', 'listitem');
    const dateLabel = el('span', 'month__date', String(d));
    const dayEvents = EVENTS.filter((ev) => ev.date === key).sort((a, b) => a.start_time.localeCompare(b.start_time));
    dateLabel.setAttribute('aria-label',
      `${d} ב${MONTHS[m]}, יום ${WEEKDAY_NAMES[date.getUTCDay()]}${key === today ? ', היום' : ''}${dayEvents.length ? '' : ', אין אירועים'}`);
    if (key === today) cell.setAttribute('aria-current', 'date');
    cell.append(dateLabel);
    for (const ev of dayEvents) {
      const b = el('button', 'month__event' + (ev.is_real ? ' month__event--real' : ''), `${ev.start_time} ${ev.title}`);
      b.type = 'button';
      b.title = ev.title;
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', () => openEvent(ev, b));
      cell.append(b);
    }
    grid.append(cell);
  }

  wrap.append(header, grid);
  mount.replaceChildren(wrap);
  if (focusSelector) mount.querySelector(focusSelector)?.focus();
}

function shift(delta) {
  viewMonth += delta;
  if (viewMonth < 0) { viewMonth = 11; viewYear--; }
  if (viewMonth > 11) { viewMonth = 0; viewYear++; }
}

if (mount) {
  render();
  getDialog().addEventListener('close', () => { lastTrigger?.focus(); lastTrigger = null; });
}
