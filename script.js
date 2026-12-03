const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

const header = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

const closeMenu = () => {
  if (!navLinks || !toggle) return;
  navLinks.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
};

toggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (event) => {
  if (navLinks?.classList.contains('open') && header && !header.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks?.classList.contains('open')) {
    closeMenu();
    toggle?.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 780 && navLinks?.classList.contains('open')) {
    closeMenu();
  }
});

// Small magnetic response on desktop CTAs.
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.button-light').forEach((button) => {
    button.addEventListener('mousemove', (e) => {
      const r = button.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.08;
      const y = (e.clientY - r.top - r.height / 2) * 0.08;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  const stage = document.getElementById('portrait-stage');
  if (stage) {
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      stage.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      stage.style.transform = '';
    });
  }
}

// GitHub Contributions (2025 & 2026) — @ASRathore0
const GH_DATA = {
  2025: {
    total: '696',
    active: 120,
    levels: '00200000202100000000011100000100011010100032000000110000010100011100121100010301000012100110000000202000020012001000000000000000000000000020000000000131100001100110000000001000101100000000000000000000000000000000000000000000000004000133002320020400203000030120020033002001002300000343000000000000011010101101104400002022312410120001000210032241022212202000342434231',
    counts: [0,0,8,0,0,0,0,0,7,0,8,2,0,0,0,0,0,0,0,0,0,2,4,1,0,0,0,0,0,2,0,0,0,2,3,0,3,0,1,0,0,0,9,7,0,0,0,0,0,0,4,1,0,0,0,0,0,3,0,2,0,0,0,4,4,1,0,0,3,7,1,2,0,0,0,2,0,12,0,1,0,0,0,0,1,5,1,0,0,1,2,0,0,0,0,0,0,0,7,0,6,0,0,0,0,5,0,0,1,6,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,0,0,0,0,0,0,0,0,0,0,1,12,1,2,0,0,0,0,2,1,0,0,1,1,0,0,0,0,0,0,0,0,0,3,0,0,0,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,0,0,0,1,12,11,0,0,6,10,5,0,0,5,0,16,0,0,5,0,10,0,0,0,0,11,0,4,8,0,0,5,0,0,10,12,0,0,6,0,0,1,0,0,8,9,0,0,0,0,0,12,18,9,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,3,0,3,0,2,2,0,1,1,0,13,16,0,0,0,0,8,0,8,8,12,4,8,13,1,0,4,8,0,0,0,4,0,0,0,6,3,0,0,9,6,6,15,3,0,6,6,6,3,6,6,0,6,0,0,0,10,24,6,15,10,18,6,9,3]
  },
  2026: {
    total: '1,021',
    active: 132,
    levels: '11121121111124312111011112111111111011111111114121221011111100111241100000000000000000000020001220201101100000000000000000000000200112200111010010001000000000000000001000000000000000000001001000000000010000010000000100000000000000000000000000000000000000000000000000000000101110110111110011011111211101010011000000101111101001101111001110000000000000000000000000000',
    counts: [9,6,9,12,9,7,12,6,9,3,3,4,16,42,22,4,14,8,4,8,0,6,8,6,4,13,6,2,6,4,8,8,6,2,4,0,6,2,2,1,2,1,1,3,5,6,38,1,12,6,11,19,4,0,4,10,4,8,4,4,0,0,2,1,9,11,239,1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,0,0,7,12,11,0,20,0,5,4,0,2,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,0,0,2,2,16,14,0,0,5,3,4,0,1,0,0,2,0,0,0,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,5,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,0,7,2,1,0,2,4,0,3,2,3,1,7,0,0,5,8,0,1,7,1,2,1,18,10,4,1,0,4,0,3,0,0,1,3,0,0,0,0,0,0,1,0,2,2,1,2,1,0,1,0,0,1,2,0,2,2,6,8,0,0,6,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  }
};

const ghGrid = document.getElementById('gh-grid');
const ghMonths = document.getElementById('gh-months');
const ghSummary = document.getElementById('gh-summary');
const ghReadout = document.getElementById('gh-readout');
const yearButtons = document.querySelectorAll('.year-btn');
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatDay = (date) => date.toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC'
});

function renderGitHubYear(year) {
  const data = GH_DATA[year];
  if (!data || !ghGrid || !ghMonths) return;

  if (ghSummary) ghSummary.textContent = `${data.total} contributions in ${year}`;
  const defaultReadout = `${data.active} active days · Hover or tap a square to inspect`;
  if (ghReadout) ghReadout.textContent = defaultReadout;

  const firstDayOffset = new Date(Date.UTC(Number(year), 0, 1)).getUTCDay();
  const totalSlots = firstDayOffset + data.counts.length;
  const totalWeeks = Math.ceil(totalSlots / 7);

  ghMonths.style.setProperty('--weeks', String(totalWeeks));
  ghMonths.innerHTML = '';
  ghGrid.innerHTML = '';

  const monthCols = new Array(12).fill(null);
  for (let i = 0; i < data.counts.length; i++) {
    const dt = new Date(Date.UTC(Number(year), 0, 1 + i));
    const m = dt.getUTCMonth();
    const col = Math.floor((firstDayOffset + i) / 7) + 1;
    if (monthCols[m] === null) monthCols[m] = col;
  }

  monthCols.forEach((col, m) => {
    if (!col) return;
    const label = document.createElement('span');
    label.textContent = MONTH_NAMES[m];
    label.style.gridColumn = String(col);
    ghMonths.appendChild(label);
  });

  for (let i = 0; i < firstDayOffset; i++) {
    const pad = document.createElement('span');
    pad.className = 'gh-cell pad';
    pad.setAttribute('aria-hidden', 'true');
    ghGrid.appendChild(pad);
  }

  let selectedCell = null;
  for (let i = 0; i < data.counts.length; i++) {
    const count = data.counts[i];
    const level = data.levels[i] || '0';
    const dt = new Date(Date.UTC(Number(year), 0, 1 + i));
    const dateLabel = formatDay(dt);
    const desc = `${count === 0 ? 'No' : count} contribution${count === 1 ? '' : 's'} on ${dateLabel}`;

    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'gh-cell';
    cell.dataset.level = level;
    cell.setAttribute('aria-label', desc);
    cell.title = desc;

    const showDay = () => {
      if (selectedCell) selectedCell.classList.remove('selected');
      selectedCell = cell;
      cell.classList.add('selected');
      if (ghReadout) ghReadout.textContent = desc;
    };

    cell.addEventListener('mouseenter', showDay);
    cell.addEventListener('focus', showDay);
    cell.addEventListener('click', showDay);
    ghGrid.appendChild(cell);
  }
}

yearButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const yr = btn.dataset.year;
    yearButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderGitHubYear(yr);
  });
});

renderGitHubYear('2026');
