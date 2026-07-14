document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.IVC_CONFIG;
  if (!cfg) { console.error('IVC_CONFIG missing — check config.js is loaded before script.js'); return; }

  /* ---------------------------------------------------------------
     BASIC TEXT / LINK INJECTION
  --------------------------------------------------------------- */
  document.title = `${cfg.competitionName} (${cfg.shortName})`;
  setText('navBrandText', cfg.shortName);
  setText('heroEyebrow', `${cfg.shortName} · 2026`);
  document.getElementById('heroTitle').innerHTML = cfg.competitionName.replace(/ /g, ' ');
  setText('heroTagline', cfg.tagline);
  setText('footerName', cfg.shortName);
  setText('footerTagline', cfg.tagline);
  setText('organizerName', cfg.organizerName);

  const email = document.getElementById('contactEmail');
  email.textContent = cfg.contactEmail;
  email.href = `mailto:${cfg.contactEmail}`;

  const footerNoteEl = document.getElementById('footerNote');
  footerNoteEl.textContent = `© ${new Date().getFullYear()} ${cfg.footerNote}${cfg.organizerName}`;

  [document.getElementById('navRegisterBtn'),
   document.getElementById('heroRegisterBtn'),
   document.getElementById('registerStepBtn')].forEach(btn => {
    if (btn) btn.href = cfg.registrationUrl;
  });

  /* ---------------------------------------------------------------
     CHALLENGE FOCUS
  --------------------------------------------------------------- */
  setText('challengeTitle', cfg.challengeTitle);
  const challengeBody = document.getElementById('challengeBody');
  challengeBody.innerHTML = cfg.challengeParagraphs.map(p => `<p>${p}</p>`).join('');

  /* ---------------------------------------------------------------
     ELIGIBILITY
  --------------------------------------------------------------- */
  const eligIcons = {
    "Age": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
    "Nationality": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9z"/></svg>`
  };
  const eligGrid = document.getElementById('eligibilityGrid');
  eligGrid.innerHTML = cfg.eligibility.map(item => `
    <div class="eligibility-card reveal">
      <div class="elig-icon">${eligIcons[item.label] || ''}</div>
      <h3>${item.label}</h3>
      <p>${item.detail}</p>
    </div>
  `).join('');

  /* ---------------------------------------------------------------
     TIMELINE  (flight-route motif)
  --------------------------------------------------------------- */
  const timelineWrap = document.getElementById('timelineWrap');
  const n = cfg.timeline.length;
  // build a route svg path that dips/rises between stops, echoing a flight path
  let routePath = 'M 0 30';
  for (let i = 1; i < n; i++) {
    const x1 = ((i - 0.5) / n) * 100;
    const x2 = (i / n) * 100;
    const dip = i % 2 === 0 ? 10 : 50;
    routePath += ` Q ${x1} ${dip} ${x2} 30`;
  }
  timelineWrap.innerHTML = `
    <div class="timeline-route">
      <svg class="timeline-route-svg" viewBox="0 0 100 60" preserveAspectRatio="none">
        <path d="${routePath}" vector-effect="non-scaling-stroke"/>
      </svg>
      ${cfg.timeline.map(t => `
        <div class="timeline-stop reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-dates">${t.dates}</div>
          <h3>${t.phase}</h3>
          <p>${t.detail}</p>
        </div>
      `).join('')}
    </div>
  `;

  /* ---------------------------------------------------------------
     JUDGING CHART
  --------------------------------------------------------------- */
  const judgingChart = document.getElementById('judgingChart');
  judgingChart.innerHTML = cfg.judging.map(row => `
    <div class="judging-row reveal">
      <div class="judging-row-top">
        <span class="judging-label">${row.label}</span>
        <span class="judging-pct">${row.weight}%</span>
      </div>
      <div class="judging-track">
        <div class="judging-fill" data-weight="${row.weight}"></div>
      </div>
      <p class="judging-detail">${row.detail}</p>
    </div>
  `).join('');
  setText('judgingWarning', cfg.judgingWarning);

  /* ---------------------------------------------------------------
     RECOGNITION
  --------------------------------------------------------------- */
  const recIcons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 20h10M9 14l1.5 1.5L15 11"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="5"/><path d="M9 13.5 7 21l5-2.5L17 21l-2-7.5"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.6 5.4L21 9.3l-4.5 4.2 1.1 6L12 16.8 6.4 19.5l1.1-6L3 9.3l6.4-.9L12 3z"/></svg>`
  ];
  const recGrid = document.getElementById('recognitionGrid');
  recGrid.innerHTML = cfg.recognition.map((r, i) => `
    <div class="recognition-card reveal">
      <div class="rec-icon">${recIcons[i % recIcons.length]}</div>
      <h3>${r.title}</h3>
      <p>${r.detail}</p>
    </div>
  `).join('');

  /* ---------------------------------------------------------------
     FAQ
  --------------------------------------------------------------- */
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = cfg.faq.map((item, i) => `
    <div class="faq-item reveal" data-index="${i}">
      <button class="faq-question" aria-expanded="false">
        <span>${item.q}</span>
        <span class="faq-icon"></span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">${item.a}</div>
      </div>
    </div>
  `).join('');

  faqList.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      faqList.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------------
     SOCIAL LINKS (contact + footer)
  --------------------------------------------------------------- */
  const socialIcons = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l1.3-3.9A8 8 0 1 1 8.9 19L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" /></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 4 3 11l6 2 2 6 3-4 4 3 3-14z"/><path d="M9 13l9-6"/></svg>`
  };
  function buildSocialLinks() {
    return Object.entries(cfg.socialLinks).map(([key, url]) => `
      <a class="social-btn" href="${url}" target="_blank" rel="noopener" aria-label="${key}">
        ${socialIcons[key] || ''}
      </a>
    `).join('');
  }
  document.getElementById('socialRow').innerHTML = buildSocialLinks();
  document.getElementById('footerSocial').innerHTML = buildSocialLinks();

  /* ---------------------------------------------------------------
     COUNTDOWN TIMER
  --------------------------------------------------------------- */
  const deadline = new Date(cfg.registrationDeadlineISO).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, deadline - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    setText('cdDays', String(d).padStart(2, '0'));
    setText('cdHours', String(h).padStart(2, '0'));
    setText('cdMinutes', String(m).padStart(2, '0'));
    setText('cdSeconds', String(s).padStart(2, '0'));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------------
     MOBILE NAV TOGGLE
  --------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------------
     ACTIVE NAV LINK ON SCROLL
  --------------------------------------------------------------- */
  const sectionIds = ['challenge', 'eligibility', 'timeline', 'judging', 'recognition', 'faq', 'contact'];
  const navLinkEls = Array.from(document.querySelectorAll('.nav-link'));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = navLinkEls.find(l => l.getAttribute('href') === `#${id}`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinkEls.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ---------------------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------------
     JUDGING BAR ANIMATION (trigger fill width on view)
  --------------------------------------------------------------- */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.weight + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.judging-fill').forEach(el => barObserver.observe(el));

  /* ---------------------------------------------------------------
     helper
  --------------------------------------------------------------- */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
});
