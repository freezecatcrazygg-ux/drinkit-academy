(function () {
  const DATA = window.DRINKIT_DATA;
  const ico = window.DRINKIT_ICONS;
  const logos = window.DRINKIT_LOGOS;
  const STORAGE_KEY = 'drinkit_trainer_v1';

  let audioCtx = null;
  function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playNoise(duration, filterFreq, gainVal) {
    const ctx = getCtx();
    const len = Math.floor(ctx.sampleRate * duration);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.4;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    src.start(now); src.stop(now + duration + 0.02);
  }

  function playSound(type) {
    if (!state.sound) return;
    try {
      const ctx = getCtx();
      const now = ctx.currentTime;

      if (type === 'tap') {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(620, now);
        o.frequency.exponentialRampToValueAtTime(420, now + 0.035);
        g.gain.setValueAtTime(0.03, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.045);
      } else if (type === 'ice') {
        [2400, 3150, 2780].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + i * 0.045);
          o.frequency.exponentialRampToValueAtTime(f * 0.72, now + i * 0.045 + 0.06);
          g.gain.setValueAtTime(0.05, now + i * 0.045);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.07);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.045); o.stop(now + i * 0.045 + 0.08);
        });
      } else if (type === 'pour') {
        playNoise(0.2, 950, 0.045);
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(300, now);
        o.frequency.exponentialRampToValueAtTime(540, now + 0.15);
        g.gain.setValueAtTime(0.04, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.18);
      } else if (type === 'foam') {
        playNoise(0.22, 2200, 0.04);
      } else if (type === 'shot') {
        [440, 660].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now + i * 0.055);
          g.gain.setValueAtTime(0.065, now + i * 0.055);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.15);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.055); o.stop(now + i * 0.055 + 0.16);
        });
      } else if (type === 'ticket') {
        [880, 1174].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now + i * 0.08);
          g.gain.setValueAtTime(0.055, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.13);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.08); o.stop(now + i * 0.08 + 0.14);
        });
      } else if (type === 'ok') {
        const boost = Math.min(220, state.streak * 20);
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(540 + boost, now);
        o.frequency.exponentialRampToValueAtTime(800 + boost, now + 0.09);
        g.gain.setValueAtTime(0.075, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.15);
      } else if (type === 'bad') {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(210, now);
        o.frequency.exponentialRampToValueAtTime(140, now + 0.12);
        g.gain.setValueAtTime(0.07, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.16);
      } else if (type === 'win') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now + i * 0.065);
          g.gain.setValueAtTime(0.07, now + i * 0.065);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.2);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.065); o.stop(now + i * 0.065 + 0.22);
        });
      }
    } catch (_) {}
  }

  const defaultState = { streak: 0, sound: true, mastery: {} };
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? Object.assign(structuredClone(defaultState), JSON.parse(raw)) : structuredClone(defaultState);
    } catch (_) { return structuredClone(defaultState); }
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateTopStats();
  }

  const REVIEW_INTERVALS = [0, 10 * 60e3, 6 * 3600e3, 48 * 3600e3, 7 * 86400e3];

  function recordResult(id, isOk, silent = false) {
    if (!state.mastery[id]) state.mastery[id] = { ok: 0, bad: 0, box: 0, nextReview: 0 };
    const m = state.mastery[id];
    const now = Date.now();
    m.lastSeen = now;
    if (isOk) {
      m.ok += 1;
      m.box = Math.min(4, (m.box || 0) + 1);
      m.nextReview = now + REVIEW_INTERVALS[m.box];
      state.streak += 1;
      if (!silent) playSound('ok');
    } else {
      m.bad += 1;
      m.box = 0;
      m.nextReview = now;
      state.streak = 0;
      if (!silent) playSound('bad');
    }
    saveState();
  }

  function isDueForReview(id) {
    const m = state.mastery[id];
    if (!m) return false;
    if (m.box === 0 && m.bad > 0) return true;
    return typeof m.nextReview === 'number' && m.nextReview <= Date.now();
  }

  function getStats() {
    const abbrTotal = DATA.abbreviations.length;
    const recTotal = DATA.recipes.length;
    let abbrDone = 0, recDone = 0, abbrDue = 0, recDue = 0, seenAny = 0;
    DATA.abbreviations.forEach(a => {
      const m = state.mastery[a.id];
      if (m) seenAny++;
      if (m && m.box >= 2) abbrDone++;
      if (isDueForReview(a.id)) abbrDue++;
    });
    DATA.recipes.forEach(r => {
      const m = state.mastery[r.id];
      if (m) seenAny++;
      if (m && m.box >= 2) recDone++;
      if (isDueForReview(r.id)) recDue++;
    });
    const totalPct = Math.round(((abbrDone + recDone) / (abbrTotal + recTotal)) * 100);
    return { abbrDone, abbrTotal, recDone, recTotal, abbrDue, recDue, dueTotal: abbrDue + recDue, seenAny, totalPct };
  }

  function updateTopStats() {
    const st = getStats();
    document.getElementById('statReady').textContent = `${st.totalPct}%`;
    document.getElementById('btnSound').innerHTML = ico(state.sound ? 'soundOn' : 'soundOff', 17);
  }

  const SECTIONS = [
    { id: 'hub', label: 'Главная', icon: 'home' },
    { id: 'cold', label: 'Холодный бар', icon: 'cup' },
    { id: 'abbr', label: 'Сокращения', icon: 'terminal' },
    { id: 'guides', label: 'Правила', icon: 'book' }
  ];

  let section = 'hub';
  let coldTab = 'roadmap';
  let abbrTab = 'quiz';
  let trackerTimerId = null;
  const root = document.getElementById('viewRoot');

  function mountChrome() {
    document.getElementById('brandLogoMount').innerHTML = logos.lockup(24, 'currentColor');

    document.getElementById('navDesktop').innerHTML = SECTIONS.map(s => `
      <button class="nav-pill ${s.id === section ? 'active' : ''}" data-sec="${s.id}" type="button">
        ${ico(s.icon, 15)} <span>${s.label}</span>
      </button>
    `).join('');

    document.getElementById('navMobile').innerHTML = SECTIONS.map(s => `
      <button class="mob-tab ${s.id === section ? 'active' : ''}" data-sec="${s.id}" type="button">
        ${ico(s.icon, 20)} <span>${s.label}</span>
      </button>
    `).join('');

    document.querySelectorAll('[data-sec]').forEach(btn => {
      btn.onclick = () => navigate(btn.dataset.sec);
    });
  }

  function navigate(sec, sub = null, playTap = true) {
    if (playTap) playSound('tap');
    stopTrackerTimer();
    section = sec;
    if (sec === 'cold' && sub) coldTab = sub;
    if (sec === 'abbr' && sub) abbrTab = sub;

    document.querySelectorAll('[data-sec]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sec === sec);
    });

    const hash = sec === 'cold' ? `#cold/${coldTab}` : sec === 'abbr' ? `#abbr/${abbrTab}` : `#${sec}`;
    if (window.location.hash !== hash) {
      try { history.replaceState(null, '', hash); } catch (_) {}
    }

    root.style.animation = 'none';
    void root.offsetWidth;
    root.style.animation = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickWeighted(items) {
    const now = Date.now();
    const pool = [];
    items.forEach(item => {
      const m = state.mastery[item.id];
      let w = 4;
      if (m) {
        if (m.box === 0 && m.bad > 0) w = 10;
        else if (typeof m.nextReview === 'number' && m.nextReview <= now) w = 7;
        else if (m.box === 1) w = 3;
        else w = 1;
      }
      for (let i = 0; i < w; i++) pool.push(item);
    });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function getCat(catId) { return DATA.categories.find(c => c.id === catId) || { label: catId, icon: 'tag' }; }
  function getAbbrById(id) { return DATA.abbreviations.find(a => a.id === id); }

  function renderHub() {
    const st = getStats();
    const firstTime = st.seenAny === 0;
    const ctaText = firstTime
      ? 'Начать с шага 1: 7 правил'
      : st.dueTotal > 0
        ? `Повторить сейчас (${st.dueTotal})`
        : 'Продолжить обучение';

    root.innerHTML = `
      <section class="hero-clean">
        <div class="hero-watermark">${logos.learningMark(220, '#FFFFFF')}</div>
        <div class="hero-brand-row">
          ${logos.lockup(24, '#FFFFFF')}
          <span class="hero-brand-divider"></span>
          <span class="hero-brand-label">обучение</span>
          <span class="hero-unofficial">неофициальный тренажёр</span>
        </div>
        <h1>Выучи холодный бар и трекер по шагам</h1>
        <p class="hero-lead">
          Здесь собраны все 39 рецептов холодного бара (400 мл) и 86 сокращений трекера.
          Прогресс сохраняется сам — система подбирает то, что пора повторить.
        </p>
        <div class="hero-bar-row">
          <button class="btn btn-white" id="heroMainCta" type="button">
            ${ctaText} ${ico('arrowRight', 16)}
          </button>
          <span class="hero-stat-inline">Выучено: ${st.recDone}/${st.recTotal} напитков · ${st.abbrDone}/${st.abbrTotal} кодов</span>
        </div>
      </section>

      <h2 class="section-heading">План обучения: 4 простых шага</h2>
      <p class="section-desc">Даже если ты впервые видишь трекер и техкарты — начни с шага 1, всё станет понятно за пару минут.</p>

      <div class="steps-list">
        <button class="step-card" id="step1" type="button">
          <div>
            <div class="step-top">
              <span class="step-num">ШАГ 01</span>
              <span class="step-meta">3 минуты</span>
            </div>
            <div class="step-title">Прочитай 7 главных правил</div>
            <div class="step-text">Как устроены коды трекера, сколько молока лить со льдом и без льда, и 4 базовых шота.</div>
          </div>
          <div class="step-foot"><span>Открыть правила</span> ${ico('arrowRight', 16)}</div>
        </button>

        <button class="step-card" id="step2" type="button">
          <div>
            <div class="step-top">
              <span class="step-num">ШАГ 02</span>
              <span class="step-meta">${st.abbrDone} из ${st.abbrTotal} выучено</span>
            </div>
            <div class="step-title">Запомни сокращения трекера</div>
            <div class="step-text">Короткий тест с 4 вариантами, разбор похожих пар (Мк / Мкк) и спокойные карточки.</div>
          </div>
          <div class="step-foot"><span>Учить сокращения</span> ${ico('arrowRight', 16)}</div>
        </button>

        <button class="step-card" id="step3" type="button">
          <div>
            <div class="step-top">
              <span class="step-num">ШАГ 03</span>
              <span class="step-meta">${st.recDone} из ${st.recTotal} выучено</span>
            </div>
            <div class="step-title">Собери напитки холодного бара</div>
            <div class="step-text">7 понятных тем: кофе, матча, какао, мокка, лимонады, пенки и лето. Собираешь стакан слой за слоем.</div>
          </div>
          <div class="step-foot"><span>Открыть холодный бар</span> ${ico('arrowRight', 16)}</div>
        </button>

        <button class="step-card" id="step4" type="button">
          <div>
            <div class="step-top">
              <span class="step-num">ШАГ 04</span>
              <span class="step-meta">Проверка перед сменой</span>
            </div>
            <div class="step-title">Прочитай живые чеки смены</div>
            <div class="step-text">Имитация экрана бариста: падает реальный заказ с модификаторами — проверяешь свою скорость.</div>
          </div>
          <div class="step-foot"><span>Запустить чеки</span> ${ico('arrowRight', 16)}</div>
        </button>
      </div>

      <div class="future-strip">
        <span><b>Скоро добавим в обучение:</b> Горячий бар (S / M / L) · Витрина и таймеры разогрева</span>
        ${st.seenAny > 0 ? `<button class="btn btn-sm" id="resetProgressBtn" type="button" style="height:30px;font-size:12px;">Сбросить прогресс</button>` : '<span>Холодный бар и трекер</span>'}
      </div>
    `;

    document.getElementById('heroMainCta').onclick = () => {
      if (firstTime) return navigate('guides');
      if (st.abbrDue > 0) { quizFilter = 'weak'; buildQuizQuestion(); return navigate('abbr', 'quiz'); }
      if (st.recDue > 0) { builderGroup = 'all'; startBuilder(); return navigate('cold', 'builder'); }
      return navigate('cold', 'roadmap');
    };
    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm('Сбросить весь сохранённый прогресс?')) {
          state = structuredClone(defaultState);
          saveState();
          renderHub();
        }
      };
    }
    document.getElementById('step1').onclick = () => navigate('guides');
    document.getElementById('step2').onclick = () => navigate('abbr', 'quiz');
    document.getElementById('step3').onclick = () => navigate('cold', 'roadmap');
    document.getElementById('step4').onclick = () => navigate('abbr', 'tracker');
  }

  let builderGroup = 'all';
  let builderIceMode = 'random';
  let builderState = null;
  let coldSearch = '';

  function getActiveSteps(recipe, withIce) {
    return recipe.steps.map(s => ({ ...s, amount: withIce ? s.ice : s.noIce })).filter(s => s.amount !== null);
  }

  function startBuilder(forceRecipe = null) {
    const pool = builderGroup === 'all' ? DATA.recipes : DATA.recipes.filter(r => r.group === builderGroup);
    const recipe = forceRecipe || pickWeighted(pool);
    const withIce = builderIceMode === 'random' ? Math.random() > 0.35 : builderIceMode === 'ice';
    const steps = getActiveSteps(recipe, withIce);
    builderState = { recipe, withIce, steps, stepIdx: 0, completed: [], errors: 0, showCheat: false, lastWrongMsg: null, options: [] };
    builderState.options = makeBuilderOptions(builderState);
  }

  function makeBuilderOptions(bs) {
    if (bs.stepIdx >= bs.steps.length) return [];
    const correctStep = bs.steps[bs.stepIdx];
    const correctText = `${correctStep.label} — ${correctStep.amount}`;
    const opts = [{ text: correctText, correct: true }];
    const used = new Set([correctText]);

    const trapsMap = {
      '250 мл': ['200 мл', '300 мл'], '200 мл': ['250 мл', '150 мл'], '300 мл': ['250 мл', '200 мл'],
      '2 линия': ['3 линия', '200 мл'], '3 линия': ['2 линия', '250 мл'],
      'до каёмки': ['до 3 линии', 'до 2 линии'], 'до 3 линии': ['до каёмки', 'до 2 линии'],
      '1 памп': ['2 пампа', '3 пампа'], '2 пампа': ['3 пампа', '1 памп'], '3 пампа': ['2 пампа', '4 пампа'],
      '4 пампа (40 г)': ['8 памп (80 г)', '2 пампа'], '8 памп (80 г)': ['4 пампа (40 г)', '6 памп (60 г)'],
      '4 пампа по стенкам': ['3 пампа', '2 пампа по стенкам'], '90 г': ['60 г', '75 г'],
      '90 г (0,5 см от верха)': ['60 г (0,5 см от верха)', '75 г'],
      '40 кнц / 2 шота': ['50 кнц / 3 шота', '30 кнц / 1 шот'], 'x 3 шота': ['40 кнц / 2 шота', 'x 2 шота'],
      '30 г воды + 1л 5 мл': ['30 г воды + 8 г', '30 г воды + 2л 5 мл'],
      '30 г воды + 8 г матчи': ['30 г воды + 1л 5 мл', '30 г воды + 5 г'],
      '30 г воды + 8 г': ['30 г воды + 1л 5 мл', '30 г воды + 5 г']
    };

    const traps = trapsMap[correctStep.amount];
    if (traps) {
      const txt = `${correctStep.label} — ${traps[Math.floor(Math.random() * traps.length)]}`;
      if (!used.has(txt)) { used.add(txt); opts.push({ text: txt, correct: false }); }
    }
    if (bs.stepIdx + 1 < bs.steps.length) {
      const nextS = bs.steps[bs.stepIdx + 1];
      const txt = `${nextS.label} — ${nextS.amount}`;
      if (!used.has(txt)) { used.add(txt); opts.push({ text: txt, correct: false }); }
    }
    const others = shuffle(DATA.recipes.flatMap(r => r.steps.map(s => `${s.label} — ${bs.withIce ? (s.ice || s.noIce) : (s.noIce || s.ice)}`)));
    for (const s of others) {
      if (opts.length >= 4) break;
      if (s && !s.includes('null') && !used.has(s)) { used.add(s); opts.push({ text: s, correct: false }); }
    }
    return shuffle(opts);
  }

  function renderCupLayers(bs) {
    const r = bs.recipe;
    return bs.completed.map(step => {
      if (step.type === 'balls') return `<div class="cup-layer" style="height:26px;background:repeating-radial-gradient(circle at 14px 12px,#4A2511 0 6px,#2B1308 7px 14px);color:#FEF3C7;">Шоко-боллы</div>`;
      if (step.type === 'syrup') return `<div class="cup-layer" style="height:22px;background:linear-gradient(90deg,#F59E0B,#EA580C);color:#FFFFFF;">${step.label}</div>`;
      if (step.type === 'milk') {
        const h = /300|3 линия/.test(step.amount) ? 132 : /200/.test(step.amount) ? 84 : 104;
        return `<div class="cup-layer" style="height:${h}px;background:${r.liquidColor};color:#1E293B;">${step.label} · ${step.amount}</div>`;
      }
      if (step.type === 'stir') return `<div class="cup-layer" style="height:20px;background:rgba(51,76,219,0.14);color:#182DA8;font-size:10px;">${ico('stir', 12)} ${step.amount}</div>`;
      if (step.type === 'ice') return `<div class="cup-layer" style="height:34px;background:linear-gradient(135deg,rgba(231,241,255,0.95),rgba(147,197,253,0.65));color:#182DA8;">${ico('ice', 13)} Лёд · ${step.amount}</div>`;
      if (step.type === 'shot') return `<div class="cup-layer" style="height:32px;background:${r.shotColor};color:#FFFFFF;">${step.label}</div>`;
      if (step.type === 'foam') return `<div class="cup-layer" style="height:36px;background:${r.foamColor || '#FFFDF5'};color:#0B0E17;border-bottom:1px solid rgba(0,0,0,0.06);">${step.label}</div>`;
      return `<div class="cup-layer" style="height:20px;background:#334CDB;color:#FFFFFF;font-size:10px;">${ico('sparkle', 11)} ${step.label}</div>`;
    }).join('');
  }

  function renderColdBar() {
    const st = getStats();
    let content = '';

    if (coldTab === 'roadmap') {
      content = `
        <div class="helper-note">
          ${ico('hint', 18)}
          <span>Выбирай по одной теме за раз — в каждой 3–9 похожих напитков. Так запоминается в разы быстрее.</span>
        </div>

        <div class="chapter-grid">
          ${DATA.recipeGroups.map((g, idx) => {
            const drinks = DATA.recipes.filter(r => r.group === g.id);
            const done = drinks.filter(r => state.mastery[r.id] && state.mastery[r.id].box >= 2).length;
            const pct = Math.round((done / drinks.length) * 100);
            const preview = drinks.slice(0, 3).map(d => d.name).join(', ') + (drinks.length > 3 ? ` и ещё ${drinks.length - 3}` : '');
            return `
              <div class="chapter-card">
                <div>
                  <div class="step-top">
                    <span class="step-num">ТЕМА 0${idx + 1}</span>
                    <span class="step-meta">${done} из ${drinks.length}</span>
                  </div>
                  <div class="chapter-title">${g.label}</div>
                  <div class="chapter-preview">${preview}</div>
                </div>
                <div>
                  <div class="bar-track" style="margin-bottom:14px;"><div class="bar-fill" style="width:${pct}%"></div></div>
                  <button class="btn btn-sm btn-cobalt" style="width:100%;" data-train-grp="${g.id}" type="button">
                    Собрать напитки темы ${ico('arrowRight', 14)}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (coldTab === 'builder') {
      if (!builderState) startBuilder();
      const bs = builderState;
      const isDone = bs.stepIdx >= bs.steps.length;

      content = `
        <div class="helper-note">
          ${ico('hint', 18)}
          <span>Выбирай ингредиенты снизу вверх в правильном порядке. Если не помнишь рецепт — нажми «Показать рецепт».</span>
        </div>

        <div class="chip-row">
          <button class="chip ${builderIceMode === 'random' ? 'active' : ''}" data-ice="random" type="button">Со льдом и без</button>
          <button class="chip ${builderIceMode === 'ice' ? 'active' : ''}" data-ice="ice" type="button">${ico('ice', 14)} Только со льдом</button>
          <button class="chip ${builderIceMode === 'noIce' ? 'active' : ''}" data-ice="noIce" type="button">${ico('noIce', 14)} Без льда (Блд)</button>
        </div>

        <div class="builder-layout">
          <div class="cup-stage">
            <div class="cup-code-pill">${bs.recipe.code} · ${bs.withIce ? 'СО ЛЬДОМ' : 'БЕЗ ЛЬДА'}</div>
            <div style="font-size:18px;font-weight:700;text-align:center;">${bs.recipe.name}</div>

            <div class="cup-visual">
              <div class="cup-watermark">${logos.learningMark(96, 'currentColor')}</div>
              <div class="cup-line rim">каёмка</div>
              <div class="cup-line l3">3 линия</div>
              <div class="cup-line l2">2 линия</div>
              ${renderCupLayers(bs)}
            </div>

            <div class="cup-log">
              ${bs.completed.map((s, i) => `<div class="cup-log-item"><span>${i + 1}. ${s.label}</span><b>${s.amount}</b></div>`).join('')}
            </div>
          </div>

          <div class="builder-right">
            ${!isDone ? `
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div class="step-kicker">Шаг ${bs.stepIdx + 1} из ${bs.steps.length} — что добавляем?</div>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-sm" id="toggleCheat" type="button">${ico(bs.showCheat ? 'eyeOff' : 'eye', 15)} ${bs.showCheat ? 'Скрыть рецепт' : 'Показать рецепт'}</button>
                  <button class="btn btn-sm" id="skipDrink" type="button">${ico('refresh', 15)} Другой</button>
                </div>
              </div>

              <div class="options-grid" style="grid-template-columns:1fr;">
                ${bs.options.map((o, idx) => `
                  <button class="opt-btn" data-bopt="${idx}" type="button">
                    <span class="opt-key">${idx + 1}</span>
                    <span>${o.text}</span>
                  </button>
                `).join('')}
              </div>

              ${bs.lastWrongMsg ? `<div class="feedback-box bad"><div class="feedback-title">${ico('cross', 18)} <span>${bs.lastWrongMsg}</span></div></div>` : ''}

              ${bs.showCheat ? `
                <div class="cheat-card">
                  <div style="font-size:13px;font-weight:700;color:var(--cobalt);margin-bottom:8px;">Рецепт (${bs.withIce ? 'со льдом' : 'без льда'}):</div>
                  ${bs.steps.map((s, i) => `
                    <div class="recipe-step-row" style="${i === bs.stepIdx ? 'color:var(--cobalt);font-weight:700;' : ''}">
                      <span>${i + 1}. ${s.label}</span>
                      <span style="font-family:var(--mono);">${s.amount}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            ` : `
              <div class="feedback-box ok" style="flex-direction:column;align-items:flex-start;">
                <div class="feedback-title" style="font-size:18px;">${ico('check', 20)} Напиток собран верно</div>
                <div class="feedback-hint">
                  <b>${bs.recipe.name}</b> (${bs.withIce ? 'со льдом' : 'без льда'}) готов.
                  ${bs.errors === 0 && !bs.showCheat ? 'Без ошибок и подсказок — засчитано в прогресс.' : 'Попробуй собрать ещё раз по памяти.'}
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
                  <button class="btn btn-cobalt" id="nextDrinkBtn" type="button">Следующий напиток ${ico('arrowRight', 16)}</button>
                  <button class="btn" id="repeatDrinkBtn" type="button">Этот же (${bs.withIce ? 'без льда' : 'со льдом'})</button>
                </div>
              </div>
            `}
          </div>
        </div>
      `;
    } else {
      content = `
        <div class="search-wrap">
          <span class="search-ico">${ico('search', 18)}</span>
          <input class="search-input" id="coldSearchInput" placeholder="Поиск рецепта: персик, мисо, матча, рПН..." value="${coldSearch.replace(/"/g, '&quot;')}" />
        </div>
        <div id="coldCatalogMount">${buildColdCatalogHtml()}</div>
      `;
    }

    root.innerHTML = `
      <div class="page-head">
        <h1 class="page-h1">Холодный бар</h1>
        <p class="page-sub">39 рецептов 400 мл · Выучено ${st.recDone} из ${st.recTotal}</p>
      </div>

      <div class="subnav-bar">
        <button class="subnav-tab ${coldTab === 'roadmap' ? 'active' : ''}" data-ctab="roadmap" type="button">${ico('map', 15)} 7 тем по порядку</button>
        <button class="subnav-tab ${coldTab === 'builder' ? 'active' : ''}" data-ctab="builder" type="button">${ico('cup', 15)} Сборка стакана</button>
        <button class="subnav-tab ${coldTab === 'catalog' ? 'active' : ''}" data-ctab="catalog" type="button">${ico('book', 15)} Все 39 рецептов</button>
      </div>

      ${content}
    `;

    root.querySelectorAll('[data-ctab]').forEach(b => { b.onclick = () => navigate('cold', b.dataset.ctab); });

    if (coldTab === 'roadmap') {
      root.querySelectorAll('[data-train-grp]').forEach(b => {
        b.onclick = () => { builderGroup = b.dataset.trainGrp; startBuilder(); navigate('cold', 'builder'); };
      });
    } else if (coldTab === 'builder') {
      const bs = builderState;
      root.querySelectorAll('[data-ice]').forEach(b => { b.onclick = () => { playSound('tap'); builderIceMode = b.dataset.ice; startBuilder(); renderColdBar(); }; });
      root.querySelectorAll('[data-bopt]').forEach(b => { b.onclick = () => pickBuilderOption(Number(b.dataset.bopt)); });
      const cheatBtn = document.getElementById('toggleCheat');
      if (cheatBtn) cheatBtn.onclick = () => { playSound('tap'); bs.showCheat = !bs.showCheat; renderColdBar(); };
      const skipBtn = document.getElementById('skipDrink');
      if (skipBtn) skipBtn.onclick = () => { playSound('tap'); startBuilder(); renderColdBar(); };
      const nextBtn = document.getElementById('nextDrinkBtn');
      if (nextBtn) nextBtn.onclick = () => { playSound('tap'); startBuilder(); renderColdBar(); };
      const repBtn = document.getElementById('repeatDrinkBtn');
      if (repBtn) repBtn.onclick = () => {
        playSound('tap');
        const prev = bs.recipe, prevMode = builderIceMode;
        builderIceMode = bs.withIce ? 'noIce' : 'ice';
        startBuilder(prev);
        builderIceMode = prevMode;
        renderColdBar();
      };
    } else {
      const inp = document.getElementById('coldSearchInput');
      if (inp) {
        inp.oninput = (e) => {
          coldSearch = e.target.value;
          document.getElementById('coldCatalogMount').innerHTML = buildColdCatalogHtml();
          bindColdCatalogButtons();
        };
      }
      bindColdCatalogButtons();
    }
  }

  function buildColdCatalogHtml() {
    const q = coldSearch.trim().toLowerCase();
    const recs = DATA.recipes.filter(r => !q || r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q) || r.steps.some(s => s.label.toLowerCase().includes(q)));
    return `
      <div class="ref-grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr));">
        ${recs.map(r => {
          const ok = state.mastery[r.id] && state.mastery[r.id].box >= 2;
          return `
            <div class="ref-card" style="padding:18px;gap:10px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                <div>
                  <div style="font-family:var(--mono);font-size:12.5px;font-weight:700;color:var(--cobalt);">${r.code}</div>
                  <div style="font-size:16px;font-weight:700;margin-top:2px;">${r.name}</div>
                </div>
                <button class="btn btn-sm" data-try-rec="${r.id}" type="button">Собрать</button>
              </div>
              <div>
                ${r.steps.map((s, i) => `
                  <div class="recipe-step-row">
                    <span>${i + 1}. ${s.label}</span>
                    <span style="color:var(--deep);font-family:var(--mono);font-weight:600;text-align:right;">
                      ${s.ice === s.noIce ? s.ice : `${s.ice} / ${s.noIce || '—'}`}
                    </span>
                  </div>
                `).join('')}
              </div>
              <div style="font-size:12px;color:var(--ink-3);display:flex;justify-content:space-between;">
                <span>со льдом / без льда</span>
                <span class="ref-dot ${ok ? 'good' : ''}"></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function bindColdCatalogButtons() {
    root.querySelectorAll('[data-try-rec]').forEach(b => {
      b.onclick = () => {
        const rec = DATA.recipes.find(r => r.id === b.dataset.tryRec);
        if (rec) { startBuilder(rec); navigate('cold', 'builder'); }
      };
    });
  }

  function pickBuilderOption(idx) {
    const bs = builderState;
    if (!bs || bs.stepIdx >= bs.steps.length) return;
    if (bs.options[idx].correct) {
      const step = bs.steps[bs.stepIdx];
      bs.completed.push(step);
      bs.stepIdx += 1;
      bs.lastWrongMsg = null;

      if (bs.stepIdx >= bs.steps.length) {
        recordResult(bs.recipe.id, bs.errors === 0 && !bs.showCheat, true);
        playSound('win');
      } else {
        if (step.type === 'ice') playSound('ice');
        else if (step.type === 'milk' || step.type === 'syrup') playSound('pour');
        else if (step.type === 'foam') playSound('foam');
        else if (step.type === 'shot') playSound('shot');
        else playSound('ok');
        bs.options = makeBuilderOptions(bs);
      }
    } else {
      bs.errors += 1;
      const right = bs.steps[bs.stepIdx];
      bs.lastWrongMsg = `На шаге ${bs.stepIdx + 1} нужен слой «${right.label}» — проверь порядок или дозировку.`;
      playSound('bad');
    }
    renderColdBar();
  }

  let quizFilter = 'all', quizDir = 'abbr2name', quizCurrent = null, quizAnswered = false, quizTwinPool = null;
  let trackerState = null, trackerRushMode = false, trackerElapsed = 0;
  let cardFilter = 'all', cardReverse = false, cardDeck = [], cardIdx = 0, cardFlipped = false, cardHistory = [];
  let abbrSearch = '';

  function stopTrackerTimer() {
    if (trackerTimerId) { clearInterval(trackerTimerId); trackerTimerId = null; }
  }

  function buildQuizQuestion() {
    let pool = DATA.abbreviations;
    if (quizTwinPool) pool = DATA.abbreviations.filter(a => quizTwinPool.includes(a.id));
    else if (quizFilter === 'weak') {
      const due = pool.filter(a => isDueForReview(a.id));
      const weak = due.length >= 4 ? due : pool.filter(a => !state.mastery[a.id] || state.mastery[a.id].box < 2 || state.mastery[a.id].bad > 0);
      pool = weak.length >= 4 ? weak : pool;
    } else if (quizFilter !== 'all') pool = pool.filter(a => a.cat === quizFilter);

    if (quizDir === 'dosage') {
      const wd = pool.filter(a => (a.hot && a.hot !== '—' && a.hot !== 'По рецепту' && a.hot !== 'По техкарте') || (a.cold && a.cold !== '—' && a.cold !== '400 мл'));
      if (wd.length >= 4) pool = wd;
    }

    const target = pickWeighted(pool);
    const twinGroup = DATA.twins.find(g => g.items.includes(target.id));
    let distractors = twinGroup ? twinGroup.items.filter(id => id !== target.id).map(getAbbrById).filter(Boolean) : [];
    const sameCat = shuffle(DATA.abbreviations.filter(a => a.cat === target.cat && a.id !== target.id && !distractors.some(d => d.id === a.id)));
    const others = shuffle(DATA.abbreviations.filter(a => a.id !== target.id && a.cat !== target.cat));

    const getOptLabel = (item) =>
      quizDir === 'abbr2name' ? item.name :
      quizDir === 'name2abbr' ? item.abbr :
      (item.cold && item.cold !== '—' && item.cold !== '400 мл' ? `Холод: ${item.cold}` : `Горяч: ${item.hot}`);

    const correctLabel = getOptLabel(target);
    const used = new Set([correctLabel]);
    const picked = [];
    for (const c of [...distractors, ...sameCat, ...others]) {
      if (picked.length >= 3) break;
      const lbl = getOptLabel(c);
      if (!used.has(lbl)) { used.add(lbl); picked.push({ id: c.id, label: lbl, correct: false }); }
    }
    quizCurrent = { target, options: shuffle([{ id: target.id, label: correctLabel, correct: true }, ...picked]), selectedIdx: null };
    quizAnswered = false;
  }

  function generateTicket(silent = false) {
    stopTrackerTimer();
    const recipe = DATA.recipes[Math.floor(Math.random() * DATA.recipes.length)];
    const milkPool = DATA.abbreviations.filter(a => a.cat === 'milk');
    const modPool = DATA.abbreviations.filter(a => ['syrup', 'sprinkle', 'foam', 'func', 'serve'].includes(a.cat));

    const mods = [];
    if (Math.random() > 0.25) mods.push(milkPool[Math.floor(Math.random() * milkPool.length)]);
    const extraCount = 2 + Math.floor(Math.random() * 2);
    for (const m of shuffle(modPool)) {
      if (mods.length >= extraCount + 1) break;
      if (!mods.some(x => x.id === m.id)) mods.push(m);
    }

    const orderNum = 100 + Math.floor(Math.random() * 899);
    const questions = [];
    const wrongRecipes = shuffle(DATA.recipes.filter(r => r.id !== recipe.id)).slice(0, 3);
    questions.push({
      pillIdx: -1,
      prompt: `Какой напиток указан на чеке «${recipe.code}»?`,
      options: shuffle([{ label: recipe.name, correct: true }, ...wrongRecipes.map(r => ({ label: r.name, correct: false }))]),
      refId: recipe.id
    });

    mods.forEach((mod, i) => {
      const sameCat = shuffle(DATA.abbreviations.filter(a => a.cat === mod.cat && a.id !== mod.id));
      const others = shuffle(DATA.abbreviations.filter(a => a.id !== mod.id && a.cat !== mod.cat));
      const distractors = [...sameCat, ...others].slice(0, 3);
      questions.push({
        pillIdx: i,
        prompt: `Что означает модификатор «${mod.abbr}» на этом чеке?`,
        options: shuffle([{ label: mod.name, correct: true }, ...distractors.map(d => ({ label: d.name, correct: false }))]),
        refId: mod.id,
        hint: mod.hint
      });
    });

    trackerState = { orderNum, recipe, mods, questions, qIdx: 0, solvedPills: new Set(), answered: false, selectedIdx: null, score: 0 };
    trackerElapsed = 0;
    if (!silent) playSound('ticket');

    if (trackerRushMode) {
      trackerTimerId = setInterval(() => {
        trackerElapsed += 1;
        const el = document.getElementById('trackerTimerVal');
        if (el) el.textContent = `${trackerElapsed}с`;
      }, 1000);
    }
  }

  function initCards() {
    let pool = DATA.abbreviations;
    if (cardFilter === 'weak') {
      const w = pool.filter(a => !state.mastery[a.id] || state.mastery[a.id].box < 2);
      pool = w.length ? w : pool;
    } else if (cardFilter !== 'all') pool = pool.filter(a => a.cat === cardFilter);
    cardDeck = shuffle(pool);
    cardIdx = 0;
    cardFlipped = false;
    cardHistory = [];
  }

  function buildAbbrCatalogHtml() {
    const q = abbrSearch.trim().toLowerCase();
    const items = DATA.abbreviations.filter(a => !q || a.abbr.toLowerCase().includes(q) || a.name.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
    return `
      <div class="ref-grid">
        ${items.map(a => {
          const m = state.mastery[a.id];
          const dot = !m ? '' : m.box >= 2 ? 'good' : m.bad > 0 ? 'bad' : '';
          const cat = getCat(a.cat);
          return `
            <div class="ref-card">
              <div class="ref-top">
                <span class="ref-code">${a.abbr}</span>
                <span style="font-size:11.5px;color:var(--ink-3);display:inline-flex;align-items:center;gap:6px;">
                  ${cat.label} <span class="ref-dot ${dot}"></span>
                </span>
              </div>
              <div style="font-size:14.5px;font-weight:700;">${a.name}</div>
              <div style="font-size:12px;color:var(--deep);font-family:var(--mono);">Гор: ${a.hot} · Хол: ${a.cold}</div>
              <div style="font-size:12.5px;color:var(--ink-2);">${a.hint}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderAbbrPage() {
    const st = getStats();
    let content = '';

    if (abbrTab === 'quiz') {
      if (!quizCurrent) buildQuizQuestion();
      const { target, options } = quizCurrent;
      const cat = getCat(target.cat);
      const promptMain = quizDir === 'abbr2name' ? target.abbr : quizDir === 'name2abbr' ? target.name : `${target.abbr} · ${target.name}`;
      const promptSub = quizDir === 'abbr2name' ? 'Выбери правильную расшифровку' : quizDir === 'name2abbr' ? 'Как это пишется на трекере?' : 'Выбери правильную дозировку';

      content = `
        <div class="chip-row">
          <button class="chip ${quizDir === 'abbr2name' ? 'active' : ''}" data-qdir="abbr2name" type="button">Код → Название</button>
          <button class="chip ${quizDir === 'name2abbr' ? 'active' : ''}" data-qdir="name2abbr" type="button">Название → Код</button>
          <button class="chip ${quizDir === 'dosage' ? 'active' : ''}" data-qdir="dosage" type="button">Дозировки</button>
          ${quizTwinPool ? `<button class="chip active" id="exitTwinQuiz" type="button">${ico('cross', 14)} Выйти из сложных пар</button>` : ''}
        </div>

        ${!quizTwinPool ? `
          <div class="chip-row">
            <button class="chip ${quizFilter === 'all' ? 'active' : ''}" data-qcat="all" type="button">Все (${DATA.abbreviations.length})</button>
            <button class="chip ${quizFilter === 'weak' ? 'active' : ''}" data-qcat="weak" type="button">Невыученные</button>
            ${DATA.categories.map(c => `<button class="chip ${quizFilter === c.id ? 'active' : ''}" data-qcat="${c.id}" type="button">${c.label}</button>`).join('')}
          </div>
        ` : ''}

        <div class="quiz-stage">
          <div class="quiz-card">
            <div class="quiz-cat">${ico(cat.icon, 14)} ${cat.label}</div>
            <div class="quiz-code ${quizDir !== 'abbr2name' ? 'long' : ''}">${promptMain}</div>
            <div class="quiz-sub">${promptSub}</div>
          </div>

          <div class="options-grid">
            ${options.map((opt, idx) => {
              let cls = '';
              if (quizAnswered) {
                if (opt.correct) cls = 'correct';
                else if (idx === quizCurrent.selectedIdx) cls = 'wrong';
              }
              return `<button class="opt-btn ${cls}" data-opt="${idx}" type="button" ${quizAnswered ? 'disabled' : ''}><span class="opt-key">${idx + 1}</span><span>${opt.label}</span></button>`;
            }).join('')}
          </div>

          ${quizAnswered ? `
            <div class="feedback-box ${options[quizCurrent.selectedIdx].correct ? 'ok' : 'bad'}">
              <div>
                <div class="feedback-title">
                  ${ico(options[quizCurrent.selectedIdx].correct ? 'check' : 'cross', 18)}
                  <span>${options[quizCurrent.selectedIdx].correct ? 'Верно' : `Правильно: ${target.abbr} — ${target.name}`}</span>
                </div>
                <div class="feedback-hint">${target.hint}</div>
                <div class="feedback-dosage">Горяч: ${target.hot} · Холод: ${target.cold}</div>
              </div>
              <button class="btn btn-cobalt" id="btnNextQuiz" type="button">Дальше ${ico('arrowRight', 16)}</button>
            </div>
          ` : ''}
        </div>
      `;
    } else if (abbrTab === 'tracker') {
      if (!trackerState) generateTicket(true);
      const ts = trackerState;
      const isFinished = ts.qIdx >= ts.questions.length;
      const curQ = !isFinished ? ts.questions[ts.qIdx] : null;

      content = `
        <div class="helper-note">
          ${ico('hint', 18)}
          <span>Перед тобой заказ с экрана бариста. Подсвеченный код нужно расшифровать — и так до конца чека.</span>
        </div>

        <div class="chip-row">
          <button class="chip ${trackerRushMode ? 'active' : ''}" id="toggleRushBtn" type="button">${ico('clock', 14)} ${trackerRushMode ? 'Таймер включён' : 'Включить таймер'}</button>
          <button class="chip" id="newTicketBtn" type="button">${ico('refresh', 14)} Новый чек</button>
        </div>

        <div class="tracker-shell">
          <div class="tracker-head">
            <span>ЭКРАН БАРИСТА · 400 МЛ</span>
            <span>${trackerRushMode ? `${trackerElapsed}с · ` : ''}ШАГ ${Math.min(ts.qIdx + 1, ts.questions.length)} / ${ts.questions.length}</span>
          </div>
          <div class="ticket-card">
            <div class="ticket-top">
              <span class="ticket-num">Заказ #${ts.orderNum}</span>
              <span class="ticket-badge">Холодный бар</span>
            </div>
            <div class="ticket-title ${curQ && curQ.pillIdx === -1 ? 'active-q' : ''}">${ts.recipe.code}</div>
            <div class="ticket-mods">
              ${ts.mods.map((m, i) => {
                const cls = ts.solvedPills.has(i) ? 'solved' : curQ && curQ.pillIdx === i ? 'active-q' : '';
                return `<span class="mod-pill ${cls}">${m.abbr}</span>`;
              }).join('')}
            </div>
          </div>
        </div>

        ${!isFinished ? `
          <div style="font-size:17px;font-weight:700;margin-bottom:14px;">${curQ.prompt}</div>
          <div class="options-grid">
            ${curQ.options.map((o, idx) => {
              let cls = '';
              if (ts.answered) {
                if (o.correct) cls = 'correct';
                else if (idx === ts.selectedIdx) cls = 'wrong';
              }
              return `<button class="opt-btn ${cls}" data-topt="${idx}" type="button" ${ts.answered ? 'disabled' : ''}><span class="opt-key">${idx + 1}</span><span>${o.label}</span></button>`;
            }).join('')}
          </div>

          ${ts.answered ? `
            <div class="feedback-box ${curQ.options[ts.selectedIdx].correct ? 'ok' : 'bad'}">
              <div>
                <div class="feedback-title">
                  ${ico(curQ.options[ts.selectedIdx].correct ? 'check' : 'cross', 18)}
                  <span>${curQ.options[ts.selectedIdx].correct ? 'Верно' : `Правильно: ${curQ.options.find(x => x.correct).label}`}</span>
                </div>
                ${curQ.hint ? `<div class="feedback-hint">${curQ.hint}</div>` : ''}
              </div>
              <button class="btn btn-cobalt" id="nextTrackerQ" type="button">Дальше ${ico('arrowRight', 16)}</button>
            </div>
          ` : ''}
        ` : `
          <div class="feedback-box ok">
            <div>
              <div class="feedback-title">${ico('check', 20)} Заказ #${ts.orderNum} разобран (${ts.score} из ${ts.questions.length}${trackerRushMode ? ` · ${trackerElapsed}с` : ''})</div>
              <div class="feedback-hint"><b>${ts.recipe.name}</b> · ${ts.mods.map(m => `${m.abbr} (${m.name})`).join(', ')}</div>
            </div>
            <button class="btn btn-cobalt" id="nextTicketBtn" type="button">Следующий заказ ${ico('arrowRight', 16)}</button>
          </div>
        `}
      `;
    } else if (abbrTab === 'twins') {
      const allTwinIds = [...new Set(DATA.twins.flatMap(g => g.items))];
      content = `
        <div class="helper-note" style="justify-content:space-between;flex-wrap:wrap;">
          <span>Коды, которые путают почти все новички. Посмотри отличия и прогони тест только по ним.</span>
          <button class="btn btn-sm btn-cobalt" id="drillAllTwins" type="button">Тест по всем парам (${allTwinIds.length})</button>
        </div>
        ${DATA.twins.map((grp, idx) => `
          <div class="twin-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div style="font-size:16px;font-weight:700;">${idx + 1}. ${grp.title}</div>
              <button class="btn btn-sm" data-drill-grp="${idx}" type="button">Потренировать</button>
            </div>
            <div class="twin-items">
              ${grp.items.map(id => {
                const a = getAbbrById(id);
                if (!a) return '';
                return `<div class="twin-pill"><div class="code">${a.abbr}</div><div class="name">${a.name}</div></div>`;
              }).join('')}
            </div>
            <div style="font-size:13px;color:var(--deep);">${grp.tip}</div>
          </div>
        `).join('')}
      `;
    } else if (abbrTab === 'cards') {
      if (!cardDeck.length) initCards();
      const isEnd = cardIdx >= cardDeck.length;
      const item = !isEnd ? cardDeck[cardIdx] : null;
      const cat = item ? getCat(item.cat) : null;

      content = `
        <div class="chip-row">
          <button class="chip ${!cardReverse ? 'active' : ''}" id="cDir1" type="button">Код → Название</button>
          <button class="chip ${cardReverse ? 'active' : ''}" id="cDir2" type="button">Название → Код</button>
          <button class="chip ${cardFilter === 'all' ? 'active' : ''}" data-ccat="all" type="button">Все (${DATA.abbreviations.length})</button>
          <button class="chip ${cardFilter === 'weak' ? 'active' : ''}" data-ccat="weak" type="button">Только невыученные</button>
        </div>

        ${!isEnd ? `
          <div style="text-align:center;font-family:var(--mono);font-size:12.5px;color:var(--ink-2);margin-bottom:12px;">${cardIdx + 1} / ${cardDeck.length}</div>
          <div class="flash-wrap">
            <div class="flashcard ${cardFlipped ? 'flipped' : ''}" id="flashCardEl">
              <div class="flash-face flash-front">
                <div class="quiz-cat">${cat.label}</div>
                <div class="${cardReverse ? 'flash-name' : 'flash-abbr'}">${cardReverse ? item.name : item.abbr}</div>
                <div style="font-size:13px;color:rgba(255,255,255,0.75);margin-top:8px;">Нажми, чтобы перевернуть</div>
              </div>
              <div class="flash-face flash-back">
                <div class="ticket-badge">${item.abbr}</div>
                <div class="flash-name">${item.name}</div>
                <div class="flash-dosage"><div><b>Горячие:</b> ${item.hot}</div><div><b>Холодные:</b> ${item.cold}</div></div>
                <div class="flash-hint">${item.hint}</div>
              </div>
            </div>
            <div class="flash-actions">
              <button class="btn btn-err" id="btnCardBad" type="button">Не помню</button>
              <button class="btn" id="btnCardUndo" type="button" ${cardHistory.length === 0 ? 'disabled' : ''}>${ico('undo', 16)}</button>
              <button class="btn btn-ok" id="btnCardGood" type="button">Знаю</button>
            </div>
          </div>
        ` : `
          <div class="feedback-box ok" style="max-width:480px;margin:0 auto;">
            <div class="feedback-title">${ico('check', 20)} Колода пройдена</div>
            <button class="btn btn-cobalt" id="restartCards" type="button">Заново</button>
          </div>
        `}
      `;
    } else {
      content = `
        <div class="search-wrap">
          <span class="search-ico">${ico('search', 18)}</span>
          <input class="search-input" id="abbrSearchInput" placeholder="Поиск: Мкк, СЫР, оМо, КрО, блёстки..." value="${abbrSearch.replace(/"/g, '&quot;')}" />
        </div>
        <div id="abbrCatalogMount">${buildAbbrCatalogHtml()}</div>
      `;
    }

    root.innerHTML = `
      <div class="page-head">
        <h1 class="page-h1">Сокращения трекера</h1>
        <p class="page-sub">86 кодов с дозировками · Выучено ${st.abbrDone} из ${st.abbrTotal}</p>
      </div>

      <div class="subnav-bar">
        <button class="subnav-tab ${abbrTab === 'quiz' ? 'active' : ''}" data-atab="quiz" type="button">${ico('bolt', 15)} Тест (4 варианта)</button>
        <button class="subnav-tab ${abbrTab === 'tracker' ? 'active' : ''}" data-atab="tracker" type="button">${ico('terminal', 15)} Чеки смены</button>
        <button class="subnav-tab ${abbrTab === 'twins' ? 'active' : ''}" data-atab="twins" type="button">${ico('split', 15)} Сложные пары</button>
        <button class="subnav-tab ${abbrTab === 'cards' ? 'active' : ''}" data-atab="cards" type="button">${ico('cards', 15)} Карточки</button>
        <button class="subnav-tab ${abbrTab === 'catalog' ? 'active' : ''}" data-atab="catalog" type="button">${ico('search', 15)} Все 86 кодов</button>
      </div>

      ${content}
    `;

    root.querySelectorAll('[data-atab]').forEach(b => { b.onclick = () => navigate('abbr', b.dataset.atab); });

    if (abbrTab === 'quiz') {
      root.querySelectorAll('[data-qdir]').forEach(b => { b.onclick = () => { playSound('tap'); quizDir = b.dataset.qdir; buildQuizQuestion(); renderAbbrPage(); }; });
      root.querySelectorAll('[data-qcat]').forEach(b => { b.onclick = () => { playSound('tap'); quizFilter = b.dataset.qcat; buildQuizQuestion(); renderAbbrPage(); }; });
      const exitTwin = document.getElementById('exitTwinQuiz');
      if (exitTwin) exitTwin.onclick = () => { quizTwinPool = null; buildQuizQuestion(); renderAbbrPage(); };
      root.querySelectorAll('[data-opt]').forEach(b => { b.onclick = () => answerQuiz(Number(b.dataset.opt)); });
      const nextBtn = document.getElementById('btnNextQuiz');
      if (nextBtn) nextBtn.onclick = () => { playSound('tap'); buildQuizQuestion(); renderAbbrPage(); };
    } else if (abbrTab === 'tracker') {
      document.getElementById('toggleRushBtn').onclick = () => { trackerRushMode = !trackerRushMode; generateTicket(); renderAbbrPage(); };
      document.getElementById('newTicketBtn').onclick = () => { generateTicket(); renderAbbrPage(); };
      root.querySelectorAll('[data-topt]').forEach(b => { b.onclick = () => answerTracker(Number(b.dataset.topt)); });
      const nextQ = document.getElementById('nextTrackerQ');
      if (nextQ) nextQ.onclick = () => {
        trackerState.qIdx += 1; trackerState.answered = false; trackerState.selectedIdx = null;
        if (trackerState.qIdx >= trackerState.questions.length) { stopTrackerTimer(); playSound('win'); }
        renderAbbrPage();
      };
      const nextTicket = document.getElementById('nextTicketBtn');
      if (nextTicket) nextTicket.onclick = () => { generateTicket(); renderAbbrPage(); };
    } else if (abbrTab === 'twins') {
      const allTwinIds = [...new Set(DATA.twins.flatMap(g => g.items))];
      document.getElementById('drillAllTwins').onclick = () => { quizTwinPool = allTwinIds; quizDir = 'abbr2name'; buildQuizQuestion(); navigate('abbr', 'quiz'); };
      root.querySelectorAll('[data-drill-grp]').forEach(b => {
        b.onclick = () => { quizTwinPool = DATA.twins[Number(b.dataset.drillGrp)].items; quizDir = 'abbr2name'; buildQuizQuestion(); navigate('abbr', 'quiz'); };
      });
    } else if (abbrTab === 'cards') {
      document.getElementById('cDir1').onclick = () => { playSound('tap'); cardReverse = false; cardFlipped = false; renderAbbrPage(); };
      document.getElementById('cDir2').onclick = () => { playSound('tap'); cardReverse = true; cardFlipped = false; renderAbbrPage(); };
      root.querySelectorAll('[data-ccat]').forEach(b => { b.onclick = () => { playSound('tap'); cardFilter = b.dataset.ccat; initCards(); renderAbbrPage(); }; });
      const el = document.getElementById('flashCardEl');
      if (el) el.onclick = () => { playSound('tap'); cardFlipped = !cardFlipped; renderAbbrPage(); };
      const bBad = document.getElementById('btnCardBad');
      if (bBad) bBad.onclick = () => gradeCard(false);
      const bGood = document.getElementById('btnCardGood');
      if (bGood) bGood.onclick = () => gradeCard(true);
      const bUndo = document.getElementById('btnCardUndo');
      if (bUndo) bUndo.onclick = () => undoCard();
      const bRes = document.getElementById('restartCards');
      if (bRes) bRes.onclick = () => { initCards(); renderAbbrPage(); };
    } else {
      const inp = document.getElementById('abbrSearchInput');
      if (inp) inp.oninput = (e) => { abbrSearch = e.target.value; document.getElementById('abbrCatalogMount').innerHTML = buildAbbrCatalogHtml(); };
    }
  }

  function answerQuiz(idx) {
    if (quizAnswered || !quizCurrent) return;
    quizAnswered = true;
    quizCurrent.selectedIdx = idx;
    recordResult(quizCurrent.target.id, quizCurrent.options[idx].correct);
    renderAbbrPage();
  }

  function answerTracker(idx) {
    const ts = trackerState;
    if (!ts || ts.answered) return;
    ts.answered = true;
    ts.selectedIdx = idx;
    const q = ts.questions[ts.qIdx];
    const ok = q.options[idx].correct;
    if (ok) { ts.score += 1; if (q.pillIdx >= 0) ts.solvedPills.add(q.pillIdx); }
    recordResult(q.refId, ok);
    renderAbbrPage();
  }

  function gradeCard(isOk) {
    if (cardIdx >= cardDeck.length) return;
    cardHistory.push({ idx: cardIdx });
    recordResult(cardDeck[cardIdx].id, isOk);
    cardIdx += 1;
    cardFlipped = false;
    renderAbbrPage();
  }

  function undoCard() {
    if (!cardHistory.length) return;
    playSound('tap');
    cardIdx = cardHistory.pop().idx;
    cardFlipped = false;
    renderAbbrPage();
  }

  function renderGuides() {
    root.innerHTML = `
      <div class="page-head">
        <h1 class="page-h1">7 правил за 3 минуты</h1>
        <p class="page-sub">Прочитай перед тренировкой — сразу поймёшь систему, и учить станет легко</p>
      </div>

      <div class="rules-grid" style="margin-bottom:24px;">
        ${DATA.goldenRules.map(r => `
          <div class="rule-card">
            <span class="rule-num">${r.num}</span>
            <div style="font-size:17px;font-weight:700;letter-spacing:-0.02em;">${r.title}</div>
            <div class="rule-body">${r.body}</div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-cobalt" id="gGoAbbr" type="button">Шаг 2: Учить сокращения ${ico('arrowRight', 16)}</button>
        <button class="btn" id="gGoCold" type="button">Шаг 3: Холодный бар ${ico('arrowRight', 16)}</button>
      </div>
    `;

    document.getElementById('gGoAbbr').onclick = () => navigate('abbr', 'quiz');
    document.getElementById('gGoCold').onclick = () => navigate('cold', 'roadmap');
  }

  function render() {
    if (section === 'hub') renderHub();
    else if (section === 'cold') renderColdBar();
    else if (section === 'abbr') renderAbbrPage();
    else if (section === 'guides') renderGuides();
  }

  document.getElementById('brandHome').onclick = () => navigate('hub');
  document.getElementById('btnSound').onclick = () => { state.sound = !state.sound; saveState(); if (state.sound) playSound('tap'); };

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (section === 'cold' && coldTab === 'builder' && builderState) {
      const done = builderState.stepIdx >= builderState.steps.length;
      if (!done && ['1', '2', '3', '4'].includes(e.key)) pickBuilderOption(Number(e.key) - 1);
      else if (done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); startBuilder(); renderColdBar(); }
    } else if (section === 'abbr' && abbrTab === 'quiz') {
      if (!quizAnswered && ['1', '2', '3', '4'].includes(e.key)) answerQuiz(Number(e.key) - 1);
      else if (quizAnswered && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); buildQuizQuestion(); renderAbbrPage(); }
    } else if (section === 'abbr' && abbrTab === 'tracker' && trackerState) {
      const done = trackerState.qIdx >= trackerState.questions.length;
      if (!done && !trackerState.answered && ['1', '2', '3', '4'].includes(e.key)) answerTracker(Number(e.key) - 1);
      else if (!done && trackerState.answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        trackerState.qIdx += 1; trackerState.answered = false; trackerState.selectedIdx = null;
        if (trackerState.qIdx >= trackerState.questions.length) { stopTrackerTimer(); playSound('win'); }
        renderAbbrPage();
      } else if (done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); generateTicket(); renderAbbrPage(); }
    } else if (section === 'abbr' && abbrTab === 'cards') {
      if (e.key === ' ') { e.preventDefault(); playSound('tap'); cardFlipped = !cardFlipped; renderAbbrPage(); }
      else if (e.key === 'ArrowLeft') gradeCard(false);
      else if (e.key === 'ArrowRight') gradeCard(true);
      else if (e.key.toLowerCase() === 'z') undoCard();
    }
  });

  function initFromHash() {
    const h = window.location.hash.replace(/^#/, '');
    if (h.startsWith('cold')) { section = 'cold'; const sub = h.split('/')[1]; if (sub) coldTab = sub; }
    else if (h.startsWith('abbr')) { section = 'abbr'; const sub = h.split('/')[1]; if (sub) abbrTab = sub; }
    else if (h === 'guides') section = 'guides';
  }

  initFromHash();
  mountChrome();
  updateTopStats();
  render();

  const A2HS_KEY = 'drinkit_a2hs_dismissed';
  let deferredInstallPrompt = null;

  const isStandalone = () =>
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches;

  const isIos = () =>
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const isSafari = () =>
    /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);

  const installBtn = document.getElementById('btnInstall');
  installBtn.innerHTML = ico('installApp', 17);
  if (isStandalone()) installBtn.classList.add('btn-hidden');

  function closeInstallSheet(remember = true) {
    const mount = document.getElementById('a2hsMount');
    if (mount) mount.innerHTML = '';
    if (remember) {
      try { localStorage.setItem(A2HS_KEY, '1'); } catch (_) {}
    }
  }

  function openInstallSheet() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
      });
      return;
    }

    const ios = isIos();
    const safari = isSafari();
    const mount = document.getElementById('a2hsMount');
    mount.innerHTML = `
      <div class="a2hs-backdrop" id="a2hsBackdrop" role="dialog" aria-modal="true" aria-label="Добавить на экран Домой">
        <div class="a2hs-sheet">
          <div class="a2hs-handle"></div>
          <div class="a2hs-head">
            <img class="a2hs-app-icon" src="assets/apple-touch-icon-v2.png" alt="Дринкит Обучение" width="56" height="56" />
            <div>
              <div class="a2hs-title">Установить «Дринкит Обучение»</div>
              <div class="a2hs-sub">Откроется на весь экран и будет работать без интернета</div>
            </div>
          </div>

          <div class="a2hs-steps">
            ${ios && !safari ? `
              <div class="a2hs-step">
                <span class="a2hs-ios-ico">${ico('iosShare', 19)}</span>
                <span>Откройте эту ссылку в <b>Safari</b> — на iPhone установка работает через Safari</span>
              </div>
            ` : `
              <div class="a2hs-step">
                <span class="a2hs-ios-ico">${ico('iosShare', 19)}</span>
                <span>Нажмите <b>«Поделиться»</b> на панели Safari внизу экрана</span>
              </div>
              <div class="a2hs-step">
                <span class="a2hs-ios-ico dark">${ico('iosAddHome', 19)}</span>
                <span>Пролистайте вниз и выберите <b>«На экран „Домой“»</b></span>
              </div>
            `}
          </div>

          <div class="a2hs-actions">
            <button class="btn btn-cobalt" id="a2hsCloseBtn" type="button">Понятно</button>
          </div>
          ${ios && safari ? '<div class="a2hs-arrow"></div>' : ''}
        </div>
      </div>
    `;

    document.getElementById('a2hsCloseBtn').onclick = () => closeInstallSheet(true);
    document.getElementById('a2hsBackdrop').onclick = (e) => {
      if (e.target.id === 'a2hsBackdrop') closeInstallSheet(true);
    };
  }

  installBtn.onclick = () => {
    playSound('tap');
    openInstallSheet();
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.remove('btn-hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.classList.add('btn-hidden');
    closeInstallSheet(true);
  });

  if (isIos() && !isStandalone()) {
    let dismissed = false;
    try { dismissed = localStorage.getItem(A2HS_KEY) === '1'; } catch (_) {}
    if (!dismissed) {
      setTimeout(() => openInstallSheet(), 1200);
    }
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
