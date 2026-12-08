/* =========================================================
   TUMUGI Corporate Site - main.js
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: scroll state ---------- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        // 同じ親の中で少しずつ遅らせて表示
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 90}ms`;
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Count up ---------- */
  const counters = document.querySelectorAll('.count[data-to]');
  const runCount = (el) => {
    const to = Number(el.dataset.to);
    const dur = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---------- Active nav link ---------- */
  const links = [...document.querySelectorAll('.nav__list a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const nio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => nio.observe(s));
  }

  /* ---------- Hero: woven threads canvas ---------- */
  const canvas = document.getElementById('threadCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    // 人の医療（青系）とペット医療（テラコッタ系）の2系統の糸
    const palettes = [
      ['47,107,255', '20,184,166'],
      ['196,82,31', '242,178,119'],
    ];
    let w = 0, h = 0, dpr = 1, threads = [], rafId = null, visible = true;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 700 ? 10 : 18;
      threads = Array.from({ length: count }, (_, i) => {
        const group = i % 2;
        const [c1, c2] = palettes[group];
        return {
          c1, c2,
          baseY: h * (0.25 + 0.55 * Math.random()),
          amp: h * (0.08 + Math.random() * 0.14) * (group ? -1 : 1),
          freq: 0.6 + Math.random() * 0.9,
          speed: 0.00012 + Math.random() * 0.00018,
          phase: Math.random() * Math.PI * 2,
          width: 0.8 + Math.random() * 1.4,
          alpha: 0.18 + Math.random() * 0.22,
        };
      });
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const th of threads) {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, `rgba(${th.c1},0)`);
        grad.addColorStop(0.25, `rgba(${th.c1},${th.alpha})`);
        grad.addColorStop(0.75, `rgba(${th.c2},${th.alpha})`);
        grad.addColorStop(1, `rgba(${th.c2},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = th.width;
        ctx.beginPath();
        const step = 16;
        for (let x = -step; x <= w + step; x += step) {
          const k = x / w;
          // 中央付近で2系統が交差する（＝紡がれる）ように波を重ねる
          const y = th.baseY
            + Math.sin(k * Math.PI * 2 * th.freq + th.phase + t * th.speed) * th.amp
            + Math.sin(k * Math.PI * 5 + t * th.speed * 1.7) * th.amp * 0.18;
          x === -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const loop = (t) => { draw(t); rafId = requestAnimationFrame(loop); };
    const start = () => { if (!rafId && visible && !reduceMotion) rafId = requestAnimationFrame(loop); };
    const stop = () => { if (rafId) cancelAnimationFrame(rafId); rafId = null; };

    build();
    reduceMotion ? draw(0) : start();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { build(); if (reduceMotion) draw(0); }, 150);
    });
    // 画面外では描画を止めて負荷を抑える
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  /* ---------- Contact form (demo validation) ---------- */
  const form = document.getElementById('contactForm');
  const done = document.getElementById('formDone');
  const rules = {
    type: (v) => (v ? '' : 'お問い合わせ種別を選択してください。'),
    name: (v) => (v.trim() ? '' : 'お名前を入力してください。'),
    email: (v) => (!v.trim() ? 'メールアドレスを入力してください。'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'メールアドレスの形式が正しくありません。'),
    message: (v) => (v.trim().length >= 10 ? '' : 'お問い合わせ内容を10文字以上で入力してください。'),
    agree: (_, el) => (el.checked ? '' : '個人情報の取り扱いへの同意が必要です。'),
  };
  const validateField = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const msg = rule(el.value, el);
    const row = el.closest('.form__row');
    row.classList.toggle('has-error', Boolean(msg));
    row.querySelector('.form__error').textContent = msg;
    el.setAttribute('aria-invalid', String(Boolean(msg)));
    return !msg;
  };
  if (form) {
    form.addEventListener('blur', (e) => { if (e.target.name) validateField(e.target); }, true);
    form.addEventListener('change', (e) => { if (e.target.closest('.has-error')) validateField(e.target); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = Object.keys(rules).map((n) => form.elements[n]);
      const results = fields.map(validateField);
      const firstInvalid = fields[results.indexOf(false)];
      if (firstInvalid) { firstInvalid.focus(); return; }
      // ※ バックエンド未接続のデモ。本番ではここで送信APIへPOSTする
      done.hidden = false;
      done.focus?.();
      setTimeout(() => { form.reset(); done.hidden = true; }, 5000);
    });
  }

  /* ---------- Privacy modal ---------- */
  const modal = document.getElementById('privacyModal');
  document.querySelectorAll('.js-privacy').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    if (modal && typeof modal.showModal === 'function') modal.showModal();
  }));
  document.getElementById('privacyClose')?.addEventListener('click', () => modal.close());
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Year ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
