'use strict';

// ================================================================
// I18N
// ================================================================
const i18n = {
  vi: {
    days: 'Ngày', hours: 'Giờ', minutes: 'Phút', seconds: 'Giây',
    holidaysThisYear: 'Ngày lễ năm nay',
    daysOffRemaining: 'Ngày nghỉ còn lại',
    holidaysPassed: 'Đã qua',
    allHolidays: 'Tất cả ngày lễ',
    nextHoliday: 'Kỳ nghỉ tiếp theo',
    todayHoliday: 'Hôm nay là ngày lễ',
    workdaysLeft: (n) => `Còn ${n} ngày làm việc`,
    daysLeft: (n) => `Còn ${n} ngày`,
    daysAgo: (n) => `${n} ngày trước`,
    today: 'Hôm nay',
    passed: 'Đã qua',
    next: 'Tiếp theo',
    offDays: (n) => `${n} ngày nghỉ`,
    footerNote: 'Dữ liệu dựa trên lịch nghỉ lễ nhà nước Việt Nam.',
    themeToggle: 'Đổi giao diện',
  },
  en: {
    days: 'Days', hours: 'Hours', minutes: 'Mins', seconds: 'Secs',
    holidaysThisYear: 'Holidays this year',
    daysOffRemaining: 'Days off remaining',
    holidaysPassed: 'Passed',
    allHolidays: 'All holidays',
    nextHoliday: 'Next holiday',
    todayHoliday: "Today's a holiday",
    workdaysLeft: (n) => `${n} work day${n!==1?'s':''} left`,
    daysLeft: (n) => `${n} day${n!==1?'s':''} left`,
    daysAgo: (n) => `${n} day${n!==1?'s':''} ago`,
    today: 'Today',
    passed: 'Passed',
    next: 'Next',
    offDays: (n) => `${n} day${n!==1?'s':''} off`,
    footerNote: 'Data based on official Vietnamese public holidays.',
    themeToggle: 'Toggle theme',
  }
};

// ================================================================
// HOLIDAY DATA (2024–2027, theo lịch nhà nước)
// offDays = tổng ngày nghỉ (gồm cuối tuần liền kề được bù)
// workdays tính riêng trong app
// ================================================================
const HOLIDAY_DB = [
  // 2024
  { id:'2024-tet-duong', nameVi:'Tết Dương lịch',        nameEn:'New Year\'s Day',             date:'2024-01-01', offDays:1 },
  { id:'2024-tet-nguyen-dan', nameVi:'Tết Nguyên Đán',   nameEn:'Lunar New Year',              date:'2024-02-10', offDays:7 },
  { id:'2024-hung-vuong', nameVi:'Giỗ Tổ Hùng Vương',   nameEn:'Hung Kings\' Commemoration',  date:'2024-04-18', offDays:1 },
  { id:'2024-30-4',   nameVi:'Ngày Giải phóng 30/4',     nameEn:'Reunification Day',           date:'2024-04-30', offDays:2 },
  { id:'2024-1-5',    nameVi:'Quốc tế Lao động 1/5',     nameEn:'International Labour Day',    date:'2024-05-01', offDays:1 },
  { id:'2024-2-9',    nameVi:'Quốc khánh 2/9',           nameEn:'National Day',                date:'2024-09-02', offDays:2 },

  // 2025
  { id:'2025-tet-duong', nameVi:'Tết Dương lịch',        nameEn:'New Year\'s Day',             date:'2025-01-01', offDays:1 },
  { id:'2025-tet-nguyen-dan', nameVi:'Tết Nguyên Đán',   nameEn:'Lunar New Year',              date:'2025-01-29', offDays:7 },
  { id:'2025-hung-vuong', nameVi:'Giỗ Tổ Hùng Vương',   nameEn:'Hung Kings\' Commemoration',  date:'2025-04-07', offDays:1 },
  { id:'2025-30-4',   nameVi:'Ngày Giải phóng 30/4',     nameEn:'Reunification Day',           date:'2025-04-30', offDays:2 },
  { id:'2025-1-5',    nameVi:'Quốc tế Lao động 1/5',     nameEn:'International Labour Day',    date:'2025-05-01', offDays:1 },
  { id:'2025-2-9',    nameVi:'Quốc khánh 2/9',           nameEn:'National Day',                date:'2025-09-02', offDays:2 },

  // 2026
  { id:'2026-tet-duong', nameVi:'Tết Dương lịch',        nameEn:'New Year\'s Day',             date:'2026-01-01', offDays:1 },
  { id:'2026-tet-nguyen-dan', nameVi:'Tết Nguyên Đán',   nameEn:'Lunar New Year',              date:'2026-02-17', offDays:7 },
  { id:'2026-hung-vuong', nameVi:'Giỗ Tổ Hùng Vương',   nameEn:'Hung Kings\' Commemoration',  date:'2026-04-27', offDays:1 },
  { id:'2026-30-4',   nameVi:'Ngày Giải phóng 30/4',     nameEn:'Reunification Day',           date:'2026-04-30', offDays:2 },
  { id:'2026-1-5',    nameVi:'Quốc tế Lao động 1/5',     nameEn:'International Labour Day',    date:'2026-05-01', offDays:1 },
  { id:'2026-2-9',    nameVi:'Quốc khánh 2/9',           nameEn:'National Day',                date:'2026-09-02', offDays:2 },

  // 2027
  { id:'2027-tet-duong', nameVi:'Tết Dương lịch',        nameEn:'New Year\'s Day',             date:'2027-01-01', offDays:1 },
  { id:'2027-tet-nguyen-dan', nameVi:'Tết Nguyên Đán',   nameEn:'Lunar New Year',              date:'2027-02-06', offDays:7 },
  { id:'2027-hung-vuong', nameVi:'Giỗ Tổ Hùng Vương',   nameEn:'Hung Kings\' Commemoration',  date:'2027-04-16', offDays:1 },
  { id:'2027-30-4',   nameVi:'Ngày Giải phóng 30/4',     nameEn:'Reunification Day',           date:'2027-04-30', offDays:2 },
  { id:'2027-1-5',    nameVi:'Quốc tế Lao động 1/5',     nameEn:'International Labour Day',    date:'2027-05-01', offDays:1 },
  { id:'2027-2-9',    nameVi:'Quốc khánh 2/9',           nameEn:'National Day',                date:'2027-09-02', offDays:2 },
];

// ================================================================
// STATE
// ================================================================
let state = {
  lang: localStorage.getItem('vn_lang') || 'vi',
  theme: localStorage.getItem('vn_theme') || 'system',
  year: new Date().getFullYear(),
  tickTimer: null,
};

// ================================================================
// UTILS
// ================================================================
const t = (key, ...args) => {
  const v = i18n[state.lang][key];
  return typeof v === 'function' ? v(...args) : (v || key);
};

function today0() {
  const d = new Date(); d.setHours(0,0,0,0); return d;
}

function parseDate(str) {
  // Returns midnight local time
  const [y,m,d] = str.split('-').map(Number);
  return new Date(y, m-1, d);
}

function diffDays(target, from = today0()) {
  return Math.round((target - from) / 86400000);
}

// Count work days (Mon-Fri) between two dates, exclusive of 'from', inclusive of 'to'
function workDaysBetween(from, to) {
  let count = 0;
  const cur = new Date(from); cur.setDate(cur.getDate() + 1);
  const end = new Date(to); end.setHours(0,0,0,0);
  while (cur <= end) {
    const dow = cur.getDay();
    if (dow !== 0 && dow !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

function formatDateLong(dateStr) {
  const d = parseDate(dateStr);
  if (state.lang === 'vi') {
    const days = ['CN','T2','T3','T4','T5','T6','T7'];
    return `${days[d.getDay()]}, ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
  } else {
    return d.toLocaleDateString('en-US', { weekday:'short', day:'2-digit', month:'long', year:'numeric' });
  }
}

function monthShort(dateStr) {
  const d = parseDate(dateStr);
  if (state.lang === 'vi') return `Th${d.getMonth()+1}`;
  return d.toLocaleDateString('en-US', { month:'short' }).toUpperCase();
}

// ================================================================
// THEME
// ================================================================
function applyTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = state.theme === 'dark' || (state.theme === 'system' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = state.theme === 'dark' ? 'light_mode' : state.theme === 'light' ? 'brightness_auto' : 'dark_mode';
}

function cycleTheme() {
  const cycle = ['system','light','dark'];
  state.theme = cycle[(cycle.indexOf(state.theme)+1)%3];
  localStorage.setItem('vn_theme', state.theme);
  applyTheme();
  showToast(state.theme === 'system' ? (state.lang==='vi' ? 'Theo hệ thống' : 'System') :
    state.theme === 'light' ? (state.lang==='vi' ? 'Sáng' : 'Light') : (state.lang==='vi' ? 'Tối' : 'Dark'));
}

// ================================================================
// I18N APPLY
// ================================================================
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (i18n[state.lang][k] && typeof i18n[state.lang][k] === 'string') el.textContent = i18n[state.lang][k];
  });
  document.getElementById('lang-label').textContent = state.lang === 'vi' ? 'EN' : 'VI';
  document.documentElement.lang = state.lang;
}

// ================================================================
// CLOCK
// ================================================================
function updateClock() {
  const now = new Date();
  const clock = document.getElementById('live-clock');
  if (!clock) return;
  clock.textContent = now.toLocaleString(state.lang === 'vi' ? 'vi-VN' : 'en-US', {
    weekday:'short', day:'2-digit', month:'2-digit', year:'numeric',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false
  });
}

// ================================================================
// GET HOLIDAYS FOR YEAR
// ================================================================
function getHolidaysForYear(year) {
  return HOLIDAY_DB.filter(h => h.date.startsWith(String(year)));
}

// Find next holiday from today
function getNextHoliday() {
  const now = today0();
  const upcoming = HOLIDAY_DB
    .map(h => ({ ...h, d: parseDate(h.date) }))
    .filter(h => h.d >= now)
    .sort((a,b) => a.d - b.d);
  return upcoming[0] || null;
}

function getPrevHolidayBeforeNext(next) {
  const nextD = parseDate(next.date);
  const prev = HOLIDAY_DB
    .map(h => ({ ...h, d: parseDate(h.date) }))
    .filter(h => h.d < nextD)
    .sort((a,b) => b.d - a.d);
  return prev[0] || null;
}

// ================================================================
// HERO COUNTDOWN
// ================================================================
let lastSecs = -1;
function updateHero() {
  const next = getNextHoliday();
  if (!next) return;

  const now = new Date();
  const target = parseDate(next.date);
  const targetMs = target.getTime(); // midnight of holiday

  // Time remaining to midnight of holiday
  const diffMs = targetMs - now.getTime();
  const isToday = diffDays(target) === 0;

  document.getElementById('hero-name').textContent = state.lang === 'vi' ? next.nameVi : next.nameEn;
  document.getElementById('hero-date').textContent = formatDateLong(next.date);

  // Eyebrow
  document.getElementById('hero-eyebrow-text').textContent = isToday ? t('todayHoliday') : t('nextHoliday');

  if (isToday || diffMs <= 0) {
    // It's today!
    document.getElementById('cd-days-val').textContent = '00';
    document.getElementById('cd-hours-val').textContent = '00';
    document.getElementById('cd-mins-val').textContent = '00';
    document.getElementById('cd-secs-val').textContent = '00';
    document.getElementById('workday-text').textContent = t('today');
  } else {
    const totalSecs = Math.floor(diffMs / 1000);
    const days  = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins  = Math.floor((totalSecs % 3600) / 60);
    const secs  = totalSecs % 60;

    setDigit('cd-days-val',  pad(days));
    setDigit('cd-hours-val', pad(hours));
    setDigit('cd-mins-val',  pad(mins));
    setDigit('cd-secs-val',  pad(secs), secs !== lastSecs);
    lastSecs = secs;

    // Work days
    const wdays = workDaysBetween(today0(), target);
    document.getElementById('workday-text').textContent = t('workdaysLeft', wdays);
  }

  // Progress bar
  const prev = getPrevHolidayBeforeNext(next);
  if (prev) {
    const prevD = parseDate(prev.date);
    const total = targetMs - prevD.getTime();
    const elapsed = now.getTime() - prevD.getTime();
    const pct = Math.max(0, Math.min(100, (elapsed / total) * 100));
    document.getElementById('progress-bar').style.width = pct + '%';
    document.getElementById('prev-holiday-label').textContent = state.lang==='vi' ? prev.nameVi : prev.nameEn;
    document.getElementById('next-holiday-label').textContent = state.lang==='vi' ? next.nameVi : next.nameEn;
  }
}

function pad(n) { return String(n).padStart(2,'0'); }

function setDigit(id, val, flash = false) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.textContent !== val) {
    el.textContent = val;
    if (flash) {
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 300);
    }
  }
}

// ================================================================
// STATS
// ================================================================
function updateStats() {
  const now = today0();
  const thisYear = now.getFullYear();
  const yearHolidays = getHolidaysForYear(thisYear);
  const passed = yearHolidays.filter(h => parseDate(h.date) < now);
  const remaining = yearHolidays.filter(h => parseDate(h.date) >= now);
  const daysOffRemaining = remaining.reduce((s,h) => s + h.offDays, 0);

  document.getElementById('stat-holidays-year').textContent = yearHolidays.length;
  document.getElementById('stat-days-off').textContent = daysOffRemaining;
  document.getElementById('stat-passed').textContent = passed.length;
}

// ================================================================
// HOLIDAY LIST
// ================================================================
function renderHolidayList() {
  const list = document.getElementById('holiday-list');
  const holidays = getHolidaysForYear(state.year);
  const now = today0();
  const next = getNextHoliday();

  list.innerHTML = '';
  if (holidays.length === 0) {
    list.innerHTML = `<p style="color:var(--text-3);text-align:center;padding:32px 0;">Không có dữ liệu</p>`;
    return;
  }

  holidays.forEach((h, idx) => {
    const hDate = parseDate(h.date);
    const dayDiff = diffDays(hDate);
    const isPassed = dayDiff < 0;
    const isToday = dayDiff === 0;
    const isNext = next && h.id === next.id;

    const wdays = (!isPassed && !isToday) ? workDaysBetween(now, hDate) : 0;
    const name = state.lang === 'vi' ? h.nameVi : h.nameEn;
    const day = String(hDate.getDate()).padStart(2,'0');
    const mon = monthShort(h.date);

    let statusTag = '';
    if (isToday) {
      statusTag = `<span class="hc-tag hc-tag--today">${t('today')}</span>`;
    } else if (isPassed) {
      statusTag = `<span class="hc-tag hc-tag--passed">${t('passed')}</span>`;
    } else {
      statusTag = `<span class="hc-tag hc-tag--days">${t('daysLeft', dayDiff)}</span>`;
      if (wdays > 0) statusTag += `<span class="hc-tag hc-tag--work">${t('workdaysLeft', wdays)}</span>`;
    }
    statusTag += `<span class="hc-tag hc-tag--off">${t('offDays', h.offDays)}</span>`;

    const daysNum = isToday ? '0' : isPassed ? Math.abs(dayDiff) : dayDiff;
    const daysLabel = isToday ? t('today') : isPassed ? t('daysAgo', Math.abs(dayDiff)) : t('daysLeft', dayDiff).replace(/\d+/,'');

    const cardClass = [
      'holiday-card',
      isPassed ? 'holiday-card--passed' : '',
      isToday ? 'holiday-card--today' : '',
      isNext ? 'holiday-card--next' : '',
    ].filter(Boolean).join(' ');

    const nextBadge = isNext ? `<div class="next-badge">${t('next')}</div>` : '';

    list.innerHTML += `
    <div class="${cardClass}" style="animation-delay:${idx*0.04}s">
      ${nextBadge}
      <div class="hc-date-badge">
        <div class="hc-date-day">${day}</div>
        <div class="hc-date-mon">${mon}</div>
      </div>
      <div class="hc-body">
        <div class="hc-name">${name}</div>
        <div class="hc-meta">${statusTag}</div>
      </div>
      <div class="hc-right">
        <div class="hc-days-num">${daysNum}</div>
        <div class="hc-days-label">${isPassed ? (state.lang==='vi'?'ngày trước':'days ago') : (state.lang==='vi'?'ngày':'days')}</div>
      </div>
    </div>`;
  });
}

// ================================================================
// YEAR NAV
// ================================================================
function initYearNav() {
  document.getElementById('year-display').textContent = state.year;
  document.getElementById('prev-year-btn').addEventListener('click', () => {
    state.year--; updateYearDisplay();
  });
  document.getElementById('next-year-btn').addEventListener('click', () => {
    state.year++; updateYearDisplay();
  });
}
function updateYearDisplay() {
  document.getElementById('year-display').textContent = state.year;
  renderHolidayList();
}

// ================================================================
// TOAST
// ================================================================
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// ================================================================
// FULL RENDER
// ================================================================
function fullRender() {
  applyLang();
  updateHero();
  updateStats();
  renderHolidayList();
  updateClock();
}

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();

  // Skeleton → app
  setTimeout(() => {
    document.getElementById('skeleton').style.display = 'none';
    const app = document.getElementById('app');
    app.style.opacity = '';
    app.style.pointerEvents = '';
    app.classList.add('visible');
    fullRender();
  }, 500);

  // Theme
  document.getElementById('theme-btn').addEventListener('click', cycleTheme);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (state.theme === 'system') applyTheme();
  });

  // Lang
  document.getElementById('lang-btn').addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    localStorage.setItem('vn_lang', state.lang);
    fullRender();
  });

  // Year nav
  initYearNav();

  // Live tick every second
  setInterval(() => {
    updateHero();
    updateClock();
  }, 1000);

  // Update stats + list every minute
  setInterval(() => {
    updateStats();
    renderHolidayList();
  }, 60000);
});

// PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
