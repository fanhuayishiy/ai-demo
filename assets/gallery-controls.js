(() => {
  const grid = document.querySelector('.grid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll('.card')];
  const totalCount = cards.length;
  const searchInput = document.getElementById('gallery-search');
  const searchKbd = document.getElementById('gallery-search-kbd');
  const clearBtn = document.getElementById('gallery-clear');
  const filterBar = document.getElementById('gallery-filters');
  const sortButtons = [...document.querySelectorAll('[data-sort]')];
  const viewButtons = [...document.querySelectorAll('[data-view]')];
  const randomBtn = document.getElementById('gallery-random');
  const countEl = document.getElementById('gallery-visible-count');
  const emptyEl = document.getElementById('gallery-empty');
  const emptyResetBtn = document.getElementById('gallery-empty-reset');
  const heroTotalEl = document.getElementById('hero-project-count');
  const backToTopBtn = document.getElementById('back-to-top');

  const CATEGORIES = [
    { id: 'all', label: '全部项目', match: () => true },
    {
      id: 'arch',
      label: '建筑与古建',
      match: (txt) => /(教堂|祈年殿|圣家堂|古建筑|哥特式|建筑|三坊七巷|校园|栖居|3d home|天空岛|霓虹)/.test(txt),
    },
    {
      id: 'diorama',
      label: '微缩与体素',
      match: (txt) => /(体素|微缩|沙盘|voxel|miniature|小镇|街角|游乐园|收藏箱|房车|牧场|虹桥|山城|幼儿园|拉面摊|工地|港口|瓶中)/.test(txt),
    },
    {
      id: 'mech',
      label: '机械与载具',
      match: (txt) => /(拆解|blender|洗烘|波音|空气开关|拖拉机|霸王龙|蜘蛛|星舰|agras|直升机|四驱|键盘|邮船|roadster|夕空飞行|飞行阶段|航空)/.test(txt) && !/祈年殿/.test(txt),
    },
    {
      id: 'interactive',
      label: '孪生与互动',
      match: (txt) => /(数字孪生|能源|仓储|消防|机房|发电|交通|锦鲤|浅海|魔方|钢琴|水景|互动|大屏|仿真|webgl 2|css 3d|小游戏)/.test(txt),
    },
  ];

  // Annotate each card in original chronological index (1 .. N) without altering static HTML markup
  const cardMeta = cards.map((card, index) => {
    const num = index + 1;
    const isRecent = index >= totalCount - 4;
    const title = card.querySelector('h2')?.textContent ?? '';
    const tag = card.querySelector('.tag')?.textContent ?? '';
    const summaryEl = card.querySelector('p');
    const summary = summaryEl?.textContent ?? '';
    const href = card.querySelector('a.badge.cover')?.getAttribute('href') ?? '';
    const dir = href.replace(/^\.\//u, '').split('/')[0] ?? '';
    const searchBlob = `${dir} ${title} ${tag} ${summary}`.toLowerCase();

    if (summaryEl && summary && !summaryEl.title) {
      summaryEl.title = summary;
    }

    // Add discreet numbered index badge at top-left of thumbnail (top-right stays reserved for .shot-zoom)
    const badge = document.createElement('span');
    badge.className = isRecent ? 'card-index is-new' : 'card-index';
    badge.textContent = isRecent ? `#${String(num).padStart(2, '0')} · NEW` : `#${String(num).padStart(2, '0')}`;
    badge.setAttribute('aria-hidden', 'true');
    card.prepend(badge);

    const matchedCats = new Set(['all']);
    for (const cat of CATEGORIES) {
      if (cat.id !== 'all' && cat.match(searchBlob)) matchedCats.add(cat.id);
    }
    if (matchedCats.size === 1) matchedCats.add('interactive');

    return { card, num, searchBlob, matchedCats };
  });

  if (heroTotalEl) heroTotalEl.textContent = `${totalCount} 个可交互项目`;

  // Build smart category pills with live counts
  const catButtons = [];
  if (filterBar) {
    for (const cat of CATEGORIES) {
      const count = cardMeta.filter((m) => m.matchedCats.has(cat.id)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = cat.id === 'all' ? 'filter-pill active' : 'filter-pill';
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', cat.id === 'all' ? 'true' : 'false');
      btn.innerHTML = `<span>${cat.label}</span><span class="pill-count">${count}</span>`;
      filterBar.append(btn);
      catButtons.push(btn);
    }
  }

  let activeCat = 'all';
  let activeSort = 'newest'; // Default newest-first in interactive browser view
  let query = '';
  let highlightTimer = null;

  function applySortOrder() {
    const ordered = activeSort === 'newest' ? [...cardMeta].reverse() : cardMeta;
    const frag = document.createDocumentFragment();
    for (const item of ordered) frag.appendChild(item.card);
    grid.appendChild(frag);
    sortButtons.forEach((btn) => {
      const on = btn.dataset.sort === activeSort;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function applyFilters() {
    const terms = query.trim().toLowerCase().split(/\s+/u).filter(Boolean);
    let visibleCount = 0;

    for (const item of cardMeta) {
      const catOk = item.matchedCats.has(activeCat);
      const searchOk = terms.length === 0 || terms.every((t) => item.searchBlob.includes(t));
      const show = catOk && searchOk;
      item.card.hidden = !show;
      if (show) visibleCount++;
    }

    if (countEl) {
      countEl.textContent = visibleCount === totalCount
        ? `共 ${totalCount} 个项目`
        : `显示 ${visibleCount} / ${totalCount} 个项目`;
    }
    if (clearBtn) clearBtn.hidden = query.length === 0;
    if (searchKbd) searchKbd.hidden = query.length > 0;
    if (emptyEl) emptyEl.hidden = visibleCount > 0;
    grid.hidden = visibleCount === 0;
  }

  function resetAll() {
    activeCat = 'all';
    query = '';
    if (searchInput) searchInput.value = '';
    catButtons.forEach((b) => {
      const on = b.dataset.category === 'all';
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    applyFilters();
  }

  // Events
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCat = btn.dataset.category || 'all';
      catButtons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
  }

  sortButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.sort;
      if (!next || next === activeSort) return;
      activeSort = next;
      applySortOrder();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.view;
      const compact = mode === 'compact';
      grid.classList.toggle('compact', compact);
      viewButtons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      query = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      applyFilters();
    });
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAll);
  }

  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const visible = cardMeta.filter((m) => !m.card.hidden);
      const pool = visible.length ? visible : cardMeta;
      if (visible.length === 0) resetAll();
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick) return;
      cards.forEach((c) => c.classList.remove('is-spotlight'));
      pick.card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pick.card.classList.add('is-spotlight');
      clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => pick.card.classList.remove('is-spotlight'), 2600);
    });
  }

  // Keyboard "/" quick search focus (only outside inputs/dialogs)
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.querySelector('dialog[open]')) return;
      e.preventDefault();
      searchInput?.focus();
      searchInput?.select();
    } else if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value) {
      e.preventDefault();
      query = '';
      searchInput.value = '';
      applyFilters();
    }
  });

  if (backToTopBtn) {
    const syncTopBtn = () => {
      backToTopBtn.hidden = window.scrollY < 420;
    };
    window.addEventListener('scroll', syncTopBtn, { passive: true });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    syncTopBtn();
  }

  // Initialize newest-first display & live counts
  applySortOrder();
  applyFilters();
})();
