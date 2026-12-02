// Daily tip (US-3) and countdown to the next meeting (US-4, R2). Dates in Asia/Jerusalem.
import { TIPS, MEETING } from '../data.js';

const TZ = 'Asia/Jerusalem';

// ---------- Tip of the day: TIPS[dayOfYear % TIPS.length] ----------
function dayOfYearInJerusalem(now = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(now).split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86400000) + 1;
}

const tipMount = document.getElementById('tip-mount');
if (tipMount && TIPS.length) {
  const p = document.createElement('p');
  p.className = 'tip-text';
  p.textContent = TIPS[dayOfYearInJerusalem() % TIPS.length].text;
  tipMount.replaceChildren(p);
}

// ---------- Countdown to MEETING.starts_at ----------
const cdMount = document.getElementById('countdown-mount');
const target = Date.parse(MEETING.starts_at);
const UNITS = [
  ['days', 'ימים', 86400],
  ['hours', 'שעות', 3600],
  ['minutes', 'דקות', 60],
  ['seconds', 'שניות', 1],
];

let nums = null;
let timer = null;

function buildCountdown() {
  const wrap = document.createElement('div');
  wrap.className = 'countdown';
  wrap.setAttribute('role', 'timer');
  wrap.setAttribute('aria-label', `${MEETING.title}: זמן שנותר`);
  nums = {};
  for (const [key, label] of UNITS) {
    const unit = document.createElement('div');
    unit.className = 'countdown__unit';
    const num = document.createElement('span');
    num.className = 'countdown__num';
    const lab = document.createElement('span');
    lab.className = 'countdown__label';
    lab.textContent = label;
    unit.append(num, lab);
    wrap.append(unit);
    nums[key] = num;
  }
  cdMount.replaceChildren(wrap);
}

function tick() {
  let left = Math.max(0, Math.floor((target - Date.now()) / 1000));
  if (left === 0) {
    clearInterval(timer);
    const done = document.createElement('p');
    done.className = 'countdown__done';
    done.setAttribute('role', 'status');
    done.textContent = 'המפגש מתחיל עכשיו';
    cdMount.replaceChildren(done);
    return;
  }
  if (!nums) buildCountdown();
  for (const [key, , secs] of UNITS) {
    const v = Math.floor(left / secs);
    left -= v * secs;
    nums[key].textContent = key === 'days' ? String(v) : String(v).padStart(2, '0');
  }
}

if (cdMount && !Number.isNaN(target)) {
  timer = setInterval(tick, 1000);
  tick();
}
