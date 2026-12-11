/* 焰团 YANTO · 情绪火花 — H5 logic */
(() => {
  'use strict';

  const DATA = [
    {
      id: 'angry', no: '01', cn: '怒焰', en: 'ANGRY FLAME', secret: false,
      img: 'images/01-angry.jpg',
      mood: '火苗竖得笔直，谁都能看出它在生气。',
      quote: '“我今天很生气，但还是很可爱。”',
      desc: '最容易点燃的一只。生气时火苗会分叉成尖角，胸口那枚小火焰徽章也会跟着发烫；只要有人递上一颗糖，火苗就会慢慢软下来。'
    },
    {
      id: 'calm', no: '02', cn: '静焰', en: 'CALM FLAME', secret: false,
      img: 'images/02-calm.jpg',
      mood: '把火收进围巾里，安静待机。',
      quote: '“不说话的时候，我在充电。”',
      desc: '围巾是它的开关，系上就进入省电模式。火苗垂下来，呼吸变慢，适合放在电脑旁边陪你打字。'
    },
    {
      id: 'warm', no: '03', cn: '暖焰', en: 'WARM FLAME', secret: false,
      img: 'images/03-warm.jpg',
      mood: '抱着一颗星星，负责温暖别人。',
      quote: '“星星很轻，但抱久了也会累。”',
      desc: '系列里最好脾气的一只。怀里那颗小星星是它捡来的，谁要是冷，它就把星星借给谁。'
    },
    {
      id: 'star', no: '04', cn: '星焰', en: 'STAR FLAME', secret: false,
      img: 'images/04-star.jpg',
      mood: '身体里住着一小片夜空。',
      quote: '“别看我现在安静，我体内有星系。”',
      desc: '深蓝的身体里散着细小的金色星点。深夜出门时，它头上的火苗会变成导航灯。'
    },
    {
      id: 'mist', no: '05', cn: '雾焰', en: 'MIST FLAME', secret: false,
      img: 'images/05-mist.jpg',
      mood: '半梦半醒，像一层薄纱。',
      quote: '“你说什么？我刚睡醒。”',
      desc: '火苗不再燃烧，而是化成轻烟。它总在下午三点犯困，眼睛半睁不睁，说话也慢半拍。'
    },
    {
      id: 'tear', no: '06', cn: '泪焰', en: 'TEAR FLAME', secret: false,
      img: 'images/06-tear.jpg',
      mood: '委屈的时候，眼睛会漏水。',
      quote: '“我没有哭，是火苗在滴水。”',
      desc: '情绪最细的一只。被误会时眼角会挂一颗小水珠，看得人会忍不住先道歉。'
    },
    {
      id: 'glow', no: '07', cn: '光焰', en: 'GLOW FLAME', secret: false,
      img: 'images/07-glow.jpg',
      mood: '轻轻发亮，是它存在的方式。',
      quote: '“不用很亮，亮着就好。”',
      desc: '奶油色的身体配香槟金的火苗，夜里会透出很淡的光。它喜欢待在窗台上，替房间留一盏小灯。'
    },
    {
      id: 'boom', no: '08', cn: '爆焰', en: 'BOOM FLAME', secret: false,
      img: 'images/08-boom.jpg',
      mood: '能量过载，火苗炸成烟花。',
      quote: '“我控制不住我自己的快乐！”',
      desc: '最吵的一只。开心到极点时，头顶的火会炸成好几个分叉，脸上的星星贴纸也会跟着亮。'
    },
    {
      id: 'gold', no: 'SE', cn: '金焰', en: 'GOLD FLAME · SECRET', secret: true,
      img: 'images/09-gold.jpg',
      mood: '把火苗修成王冠的那一只。',
      quote: '“传说中，它只在很热的城市出现。”',
      desc: '隐藏款。全身珠光金，火苗修成了小皇冠，眼睛是宝石红。拆到它的人会被要求立刻许一个愿。'
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const STORE = 'yanto.collection.v1';

  const state = {
    found: new Set(),
    unlocked: new Set(),
    last: null
  };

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
  const syncCount = () => { countEl.textContent = `图鉴 ${owned().size} / 9`; };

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
      const fig = card.querySelector('.card-figure');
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

  /* ---------------- modal ---------------- */
  const modal = $('#modal');
  let lastFocus = null;

  const openModal = d => {
    lastFocus = document.activeElement;
    $('#modalNo').textContent = `NO.${d.no}`;
    $('#modalName').textContent = d.cn;
    $('#modalEn').textContent = d.en;
    $('#modalQuote').textContent = d.quote;
    $('#modalDesc').textContent = d.desc;
    const tag = $('#modalTag');
    tag.textContent = d.secret ? '隐藏款' : '常规款';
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

  modal.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeModal();
  });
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
    syncCount();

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
      if (p < 1) {
        box._raf = requestAnimationFrame(step);
      } else {
        finish();
      }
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
      : ['#E2542C', '#F0A24E', '#C89A5A', '#2E3B52'];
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
    anger: ['angry', 'boom'],
    calm: ['calm', 'glow'],
    soft: ['warm', 'glow'],
    wet: ['tear', 'mist'],
    night: ['star', 'mist'],
    glow: ['glow', 'calm'],
    loud: ['boom', 'angry'],
    dream: ['mist', 'star']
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
  addEventListener('scroll', () => {
    topbar.classList.toggle('stuck', scrollY > 12);
  }, { passive: true });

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
