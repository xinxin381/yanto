/* Angry Molly · 心火怒放 — H5 logic */
(() => {
  'use strict';

  const DATA = [
    {
      id: 'red', no: '01', cn: '爱火', en: 'LOVE FLAME', secret: false,
      img: 'images/molly/01-red.jpg',
      mood: '把生气穿在身上，红色最显眼。',
      quote: '“我不是生气了，我是在燃烧。”',
      desc: '最经典的一只。红裙子、绿绒帽、金色卷发，一整套都是它最骄傲的样子。整盒里第一眼被认出的通常就是它。'
    },
    {
      id: 'green', no: '02', cn: '翠火', en: 'MOSS FLAME', secret: false,
      img: 'images/molly/02-green.jpg',
      mood: '闷闷的，像夏天草地里的一点火。',
      quote: '“我不吵，我只是在心里冒烟。”',
      desc: '绿色的一只气得很安静。它不喜欢把不高兴说出来，只会把帽檐压低一点，让你自己发现。'
    },
    {
      id: 'pink', no: '03', cn: '粉火', en: 'BLUSH FLAME', secret: false,
      img: 'images/molly/03-pink.jpg',
      mood: '连生气都是可爱的颜色。',
      quote: '“哄我一下，我就原谅你。”',
      desc: '粉头发、粉裙子、粉绒帽，气鼓鼓但没什么杀伤力。六只里最容易被先抱走的一只。'
    },
    {
      id: 'cyan', no: '04', cn: '碧火', en: 'COOL FLAME', secret: false,
      img: 'images/molly/04-cyan.jpg',
      mood: '冷冷的，气到结冰那种。',
      quote: '“别跟我说话，我在降温。”',
      desc: '蓝绿色的一只，生气时反而更安静。挂件环是它最爱甩来甩去的东西，甩得越快说明越不高兴。'
    },
    {
      id: 'purple', no: '05', cn: '紫火', en: 'VIOLET FLAME', secret: false,
      img: 'images/molly/05-purple.jpg',
      mood: '闷在心里慢慢烧，谁劝都没用。',
      quote: '“我的火，是紫色的。”',
      desc: '颜色最深的一只，白发配紫帽，眼神里有一点不服气。适合放在书包上，替你把不开心都挂住。'
    },
    {
      id: 'brown', no: '06', cn: '栗火', en: 'CARAMEL FLAME', secret: false,
      img: 'images/molly/06-brown.jpg',
      mood: '气完了就想吃点甜的。',
      quote: '“先给我一块栗子蛋糕。”',
      desc: '棕帽棕裙、黄头发的一只，是三只小只里最憨的。生气的保质期很短，通常一顿甜点就结束了。'
    },
    {
      id: 'gold', no: 'SE', cn: '金焰', en: 'GOLDEN FLAME · SECRET', secret: true,
      img: 'images/molly/se-gold.jpg',
      mood: '传说中全身镀金的那一只。',
      quote: '“气到发光，也是一种本事。”',
      desc: '隐藏款。整只换成香槟金的珠光材质，连眼睛都换成了宝石红。整盒里如果有它，就是当天的运气。'
    }
  ];


  const FAMILY = [
    { ip:'MOLLY', nick:'嘟嘴女孩', name:'MOLLY', en:'POP MART IP', no:'SINCE 2006', img:'images/family/molly.jpg',
      quote:'“我不高兴，但我很可爱。”',
      desc:'金色卷发、湖绿色大眼睛、永远嘟着的小嘴——POP MART 最早被记住的一张脸。心火怒放的 Molly 就是她“生气版本”的样子。' },
    { ip:'CRYBABY', nick:'爱哭鬼', name:'CRYBABY', en:'POP MART IP', no:'SINCE 2017', img:'images/family/crybaby.jpg',
      quote:'“眼泪掉下来，也是一种说话方式。”',
      desc:'抱着小红花和奶瓶的哭泣婴儿，眼角的泪珠是她的标志。她的每一次哭，都像在替大人把情绪说出来。' },
    { ip:'SKULLPANDA', nick:'熊猫骷髅', name:'SKULLPANDA', en:'POP MART IP', no:'SINCE 2019', img:'images/family/skullpanda.jpg',
      quote:'“乖和酷，可以同时长在脸上。”',
      desc:'骷髅形状的熊猫兜帽、黑纱裙、深红唇。她把哥特和可爱缝在一起，是家族里最冷也最上镜的一位。' },
    { ip:'DIMOO', nick:'云朵男孩', name:'DIMOO', en:'POP MART IP', no:'SINCE 2019', img:'images/family/dimoo.jpg',
      quote:'“我在云上，慢慢想事情。”',
      desc:'头发是一团云的小男孩，身边总飘着星星。他不吵不闹，把世界看得很轻，也很认真。' },
    { ip:'HIRONO', nick:'熊耳帽', name:'HIRONO', en:'POP MART IP', no:'SINCE 2021', img:'images/family/hirono.jpg',
      quote:'“不高兴，也可以不说。”',
      desc:'戴熊耳连帽的小个子男孩，垂着眼、抿着嘴。他代表那类“什么都不说，但你都懂”的情绪。' }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const STORE = 'molly.collection.v1';

  const state = { found: new Set(), unlocked: new Set(), last: null };

  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || '{}');
    if (Array.isArray(saved.found)) state.found = new Set(saved.found);
    if (Array.isArray(saved.unlocked)) state.unlocked = new Set(saved.unlocked);
  } catch (_) { /* ignore */ }

  const save = () => {
    try {
      localStorage.setItem(STORE, JSON.stringify({
        found: [...state.found],
        unlocked: [...state.unlocked]
      }));
    } catch (_) { /* ignore */ }
  };

  /* ---------------- gallery ---------------- */
  const grid = $('#grid');
  const countEl = $('#count');
  const owned = () => new Set([...state.found, ...state.unlocked]);
  const syncCount = () => { countEl.textContent = `图鉴 ${owned().size} / ${DATA.length}`; };

  const renderGrid = () => {
    grid.innerHTML = DATA.map(d => {
      const locked = d.secret && !state.unlocked.has(d.id);
      return `
        <button class="card${locked ? ' locked' : ''}" data-id="${d.id}" aria-label="${locked ? '隐藏款，点击窥探' : d.cn}">
          <div class="card-figure">
            <img src="${d.img}" alt="${d.cn}" loading="lazy" width="900" height="900">
            <span class="card-no">NO.${d.no}</span>
            <span class="card-tag${d.secret ? ' secret' : ''}">${d.secret ? '隐藏款' : '常规款'}</span>
            ${locked ? '<span class="lock-badge">?</span>' : ''}
          </div>
          <div class="card-body">
            <h3>${locked ? '？？？' : d.cn}</h3>
            <p class="card-en">${locked ? 'SECRET' : d.en}</p>
            <p class="card-mood">${locked ? '拆开盲盒才有机会见到它。' : d.mood}</p>
          </div>
        </button>`;
    }).join('');
    syncCount();
  };

  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const d = DATA.find(x => x.id === card.dataset.id);
    if (!d) return;
    if (d.secret && !state.unlocked.has(d.id)) {
      state.unlocked.add(d.id);
      save();
      card.classList.remove('locked');
      const badge = card.querySelector('.lock-badge');
      if (badge) badge.remove();
      card.querySelector('h3').textContent = d.cn;
      card.querySelector('.card-en').textContent = d.en;
      card.querySelector('.card-mood').textContent = d.mood;
      syncCount();
      openModal(d);
      return;
    }
    openModal(d);
  });


  /* ---------------- family ---------------- */
  const familyScroll = $('#familyScroll');
  if (familyScroll) {
    familyScroll.innerHTML = FAMILY.map((f, i) => `
      <button class="family-card" data-i="${i}" aria-label="${f.name}">
        <span class="family-img"><img src="${f.img}" alt="${f.name}" loading="lazy" width="900" height="900"></span>
        <span class="family-body">
          <span class="family-ip">${f.nick}</span>
          <span class="family-name">${f.name}</span>
          <span class="family-since">${f.no}</span>
        </span>
      </button>`).join('');

    familyScroll.addEventListener('click', e => {
      const card = e.target.closest('.family-card');
      if (!card) return;
      const f = FAMILY[+card.dataset.i];
      openModal({ tag: f.ip, no: f.no, cn: f.name, en: f.en, quote: f.quote, desc: f.desc, img: f.img, secret: false });
    });
  }

  /* ---------------- modal ---------------- */
  const modal = $('#modal');
  let lastFocus = null;

  const openModal = d => {
    lastFocus = document.activeElement;
    $('#modalNo').textContent = String(d.no || '').startsWith('SINCE') ? d.no : `NO.${d.no}`;
    $('#modalName').textContent = d.cn;
    $('#modalEn').textContent = d.en || 'POP MART';
    $('#modalQuote').textContent = d.quote;
    $('#modalDesc').textContent = d.desc;
    const tag = $('#modalTag');
    tag.textContent = d.tag ? d.tag : (d.secret ? '隐藏款' : '常规款');
    tag.classList.toggle('secret', d.secret);
    const img = $('#modalImg');
    img.src = d.img;
    img.alt = d.cn;
    modal.hidden = false;
    document.body.classList.add('locked');
    $('.modal-close').focus({ preventScroll: true });
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
  $('#modalDraw').addEventListener('click', () => {
    closeModal();
    document.querySelector('#draw').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------------- blind box ---------------- */
  const boxes = $$('.box');
  const reveal = $('#reveal');
  const hint = $('#drawHint');
  let busy = false;

  const pick = () => {
    const secret = Math.random() < 1 / 24;
    if (secret) return DATA.find(d => d.secret);
    const pool = DATA.filter(d => !d.secret && d.id !== state.last);
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const showReveal = d => {
    state.last = d.id;
    if (d.secret) state.unlocked.add(d.id);
    state.found.add(d.id);
    save();
    renderGrid();

    $('#revealTag').textContent = d.secret ? '隐藏款' : '常规款';
    $('#revealTag').classList.toggle('secret', d.secret);
    const img = $('#revealImg');
    img.src = d.img;
    img.alt = d.cn;
    $('#revealName').textContent = d.cn;
    $('#revealEn').textContent = `${d.en} · NO.${d.no}`;
    $('#revealQuote').textContent = d.quote;
    reveal.hidden = false;
    hint.textContent = d.secret ? '✨ 稀有！隐藏款出现了' : '👆 换个盒子再试试';
    reveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
    burst(d.secret);
  };

  const holdBox = (box) => {
    if (busy) return;
    busy = true;
    const bar = box.querySelector('.box-progress');
    box.classList.add('shaking');
    let start = 0;
    const DUR = 1000;
    const step = now => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / DUR);
      bar.style.width = `${p * 100}%`;
      if (p < 1) { box._raf = requestAnimationFrame(step); }
      else { finish(); }
    };
    const finish = () => {
      cancelAnimationFrame(box._raf);
      box.classList.remove('shaking');
      bar.style.width = '0%';
      busy = false;
      showReveal(pick());
    };
    box._finish = finish;
    box._raf = requestAnimationFrame(step);
  };

  const cancelHold = box => {
    if (!box._raf || !busy) return;
    cancelAnimationFrame(box._raf);
    box.classList.remove('shaking');
    box.querySelector('.box-progress').style.width = '0%';
    busy = false;
    hint.textContent = '要按住不放哦，按住 1 秒再松手';
  };

  boxes.forEach(box => {
    box.addEventListener('pointerdown', e => { e.preventDefault(); holdBox(box); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev =>
      box.addEventListener(ev, () => cancelHold(box))
    );
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); holdBox(box); }
    });
    box.addEventListener('keyup', () => cancelHold(box));
  });

  $('#againBtn').addEventListener('click', () => {
    reveal.hidden = true;
    hint.textContent = '👆 长按盲盒 1 秒 · 松手即开';
  });

  /* ---------------- confetti ---------------- */
  const burst = secret => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:130';
    document.body.appendChild(cv);
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    const colors = secret
      ? ['#C89A5A', '#EBCB96', '#F6E3B4', '#E2542C']
      : ['#E2542C', '#F0A24E', '#57B8B0', '#D65E8E'];
    const parts = Array.from({ length: secret ? 90 : 56 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 120,
      y: innerHeight / 2 + (Math.random() - .5) * 60,
      vx: (Math.random() - .5) * 14,
      vy: -(Math.random() * 12 + 2),
      s: 4 + Math.random() * 7,
      r: Math.random() * Math.PI,
      vr: (Math.random() - .5) * .3,
      c: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    let t0 = performance.now();
    const tick = now => {
      const dt = Math.min(32, now - t0) / 16.67;
      t0 = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      let alive = false;
      parts.forEach(p => {
        p.vy += 0.42 * dt; p.vx *= 0.995; p.x += p.vx * dt; p.y += p.vy * dt;
        p.r += p.vr * dt; p.life -= 0.008 * dt;
        if (p.life > 0 && p.y < innerHeight + 40) alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .62);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(tick); else cv.remove();
    };
    requestAnimationFrame(tick);
  };

  /* ---------------- quiz ---------------- */
  const MAP = {
    anger: ['red', 'green'],
    calm: ['green', 'cyan'],
    soft: ['pink', 'brown'],
    wet: ['cyan', 'purple'],
    night: ['cyan', 'purple'],
    glow: ['pink', 'red'],
    loud: ['red', 'pink'],
    dream: ['purple', 'cyan']
  };

  $('#quizForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const a = fd.get('q1'), b = fd.get('q2');
    if (!a || !b) return;
    const tally = {};
    [...MAP[a], ...MAP[b]].forEach(id => { tally[id] = (tally[id] || 0) + 2; });
    [...MAP[a], ...MAP[b]].forEach(id => { tally[id] = (tally[id] || 0) + 1; });
    const best = Object.entries(tally).sort((x, y) => y[1] - x[1])[0][0];
    const d = DATA.find(x => x.id === best);
    const box = $('#quizResult');
    box.hidden = false;
    box.innerHTML = `
      <img src="${d.img}" alt="${d.cn}">
      <div>
        <h3>你是「${d.cn}」</h3>
        <p>${d.quote}<br>${d.mood}</p>
        <button class="btn btn-primary" type="button" data-open="${d.id}">看看它</button>
      </div>`;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('#quizResult').addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (!b) return;
    const d = DATA.find(x => x.id === b.dataset.open);
    if (d) openModal(d);
  });

  /* ---------------- chrome ---------------- */
  const topbar = $('#topbar');
  addEventListener('scroll', () => { topbar.classList.toggle('stuck', scrollY > 12); }, { passive: true });

  const lineup = $('.lineup');
  if (lineup && matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const wrap = $('.cover');
    wrap.addEventListener('pointermove', e => {
      const r = lineup.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      lineup.style.transform = `translate3d(${dx * -8}px, ${dy * -6}px, 0) rotateX(${dy * 2}deg) rotateY(${dx * -2}deg)`;
    });
    wrap.addEventListener('pointerleave', () => { lineup.style.transform = ''; });
  }

  syncCount();
  renderGrid();
})();
