import { AppInstance } from './finder';
import { OFFICIAL_SPECS, formatStorage } from '../../config/specs';
import { appStore } from '../../state/store';

interface SafariTab {
  id: string;
  title: string;
  url: string;
  history: string[];
  historyIdx: number;
}

const BOOKMARKS = [
  { title: 'Apple · MacBook Pro', url: 'apple.com/macbook-pro' },
  { title: 'M4 Pro 技术规格', url: 'macpro.local/specs' },
  { title: '芯片与接口架构', url: 'macpro.local/architecture' },
  { title: '快捷键与交互指南', url: 'macpro.local/guide' },
];

export function createSafariApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-safari';

  const makeTab = (url = 'apple.com/macbook-pro'): SafariTab => ({
    id: `tab_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title: titleForUrl(url),
    url,
    history: [url],
    historyIdx: 0,
  });

  const tabs: SafariTab[] = [makeTab('apple.com/macbook-pro'), makeTab('macpro.local/specs')];
  let activeTabId = tabs[0].id;

  function titleForUrl(url: string): string {
    if (url.includes('apple.com/macbook-pro')) return 'MacBook Pro 16 英寸 (M4 Pro) - Apple';
    if (url.includes('macpro.local/specs')) return '官方技术规格 · A3403';
    if (url.includes('macpro.local/architecture')) return 'M4 Pro 与 Thunderbolt 5';
    if (url.includes('macpro.local/guide')) return 'MAC//PRO 体验指南';
    return url.replace(/^https?:\/\//i, '').slice(0, 26) || '起始页';
  }

  function normalizeInput(raw: string): string {
    const t = raw.trim();
    if (!t) return 'apple.com/macbook-pro';
    if (t.startsWith('apple.com') || t.startsWith('macpro.local')) return t;
    if (/^https?:\/\//i.test(t)) return t;
    if (t.includes('.') && !t.includes(' ')) return `https://${t}`;
    return `macpro.local/search?q=${encodeURIComponent(t)}`;
  }

  function navigate(url: string): void {
    const tab = tabs.find((t) => t.id === activeTabId);
    if (!tab) return;
    const norm = normalizeInput(url);
    tab.history = tab.history.slice(0, tab.historyIdx + 1);
    tab.history.push(norm);
    tab.historyIdx = tab.history.length - 1;
    tab.url = norm;
    tab.title = titleForUrl(norm);
    render();
  }

  function renderPageHtml(url: string): string {
    const cfg = appStore.getState().config;
    const finishName = cfg.finish === 'space-black' ? '深空黑色' : '银色';
    const glassName = cfg.displayGlass === 'nano-texture' ? '纳米纹理显示屏' : '标准显示屏玻璃';

    if (url.includes('apple.com/macbook-pro')) {
      return `
        <article class="saf-page saf-apple-hero">
          <div class="saf-apple-kicker">MacBook Pro · 2024 年款 · 16 英寸</div>
          <h1 class="saf-apple-h1">超强实力，浑然一体。</h1>
          <p class="saf-apple-lead">搭载 Apple M4 Pro 芯片（14 核中央处理器 · 20 核图形处理器），配备 Liquid Retina XDR 显示屏与三个 Thunderbolt 5 端口。</p>
          <div class="saf-apple-pills">
            <span class="saf-pill">当前外观：${finishName}</span>
            <span class="saf-pill">${cfg.memoryGB}GB 统一内存</span>
            <span class="saf-pill">${formatStorage(cfg.storageGB)} SSD</span>
            <span class="saf-pill">${glassName}</span>
          </div>
          <div class="saf-apple-grid">
            <div class="saf-card">
              <div class="saf-card-eyebrow">Apple 芯片</div>
              <div class="saf-card-val">14 核 CPU / 20 核 GPU</div>
              <p>10 颗性能核心与 4 颗能效核心，配合 273GB/s 内存带宽与硬件加速光线追踪。</p>
            </div>
            <div class="saf-card">
              <div class="saf-card-eyebrow">Liquid Retina XDR</div>
              <div class="saf-card-val">3456 × 2234 · 120Hz</div>
              <p>XDR 持续亮度 1000 尼特、HDR 峰值 1600 尼特，户外 SDR 最高 1000 尼特，支持选配纳米纹理玻璃。</p>
            </div>
            <div class="saf-card">
              <div class="saf-card-eyebrow">高速连接</div>
              <div class="saf-card-val">Thunderbolt 5</div>
              <p>最高 120Gb/s 传输速率，搭配 MagSafe 3、HDMI（最高 8K@60Hz）、SDXC 卡槽与高阻抗耳机孔。</p>
            </div>
          </div>
          <div class="saf-cta-row">
            <button class="saf-btn" data-nav="macpro.local/specs">查看完整技术规格 →</button>
            <button class="saf-btn ghost" data-nav="macpro.local/architecture">了解接口与芯片架构</button>
          </div>
        </article>
      `;
    }

    if (url.includes('macpro.local/specs')) {
      return `
        <article class="saf-page saf-doc">
          <h1>MacBook Pro（16 英寸，2024）官方技术规格</h1>
          <p class="saf-doc-note">数据核对自 Apple Support 官方技术规格档案（Model ${OFFICIAL_SPECS.modelNumber} / ${OFFICIAL_SPECS.modelIdentifier}）。</p>
          <table class="saf-spec-table">
            <tr><th>芯片</th><td>${OFFICIAL_SPECS.chipName} · ${OFFICIAL_SPECS.chipDetail}</td></tr>
            <tr><th>统一内存</th><td>当前选配 ${cfg.memoryGB}GB（M4 Pro 支持 24GB / 48GB · ${OFFICIAL_SPECS.memoryBandwidth}）</td></tr>
            <tr><th>固态硬盘</th><td>当前选配 ${formatStorage(cfg.storageGB)}（M4 Pro 支持 512GB / 1TB / 2TB / 4TB）</td></tr>
            <tr><th>显示屏</th><td>${OFFICIAL_SPECS.displaySummary} · ${glassName}</td></tr>
            <tr><th>亮度</th><td>${OFFICIAL_SPECS.displayBrightness}</td></tr>
            <tr><th>摄像头</th><td>${OFFICIAL_SPECS.camera}</td></tr>
            <tr><th>音频</th><td>${OFFICIAL_SPECS.audio}</td></tr>
            <tr><th>接口</th><td>${OFFICIAL_SPECS.ports}</td></tr>
            <tr><th>尺寸与重量</th><td>${OFFICIAL_SPECS.dimensions} · ${OFFICIAL_SPECS.weight}</td></tr>
            <tr><th>无线网络</th><td>${OFFICIAL_SPECS.wireless}</td></tr>
            <tr><th>电源</th><td>${OFFICIAL_SPECS.powerAdapter}</td></tr>
          </table>
        </article>
      `;
    }

    if (url.includes('macpro.local/architecture')) {
      return `
        <article class="saf-page saf-doc">
          <h1>M4 Pro 机身接口与工业设计解析</h1>
          <div class="saf-two-col">
            <div class="saf-card">
              <h3>机身左侧（由后向前）</h3>
              <ul>
                <li><strong>MagSafe 3</strong>：磁吸充电口（含 5 枚镀金触点，支持 140W 快充）</li>
                <li><strong>2× Thunderbolt 5 (USB-C)</strong>：最高 120Gb/s 双向带宽、DisplayPort 2.1</li>
                <li><strong>3.5 mm 耳机插孔</strong>：支持高阻抗专业监听耳机</li>
                <li><strong>底部侧沿进风槽</strong>：与双风扇散热通道联动</li>
              </ul>
            </div>
            <div class="saf-card">
              <h3>机身右侧（由后向前）</h3>
              <ul>
                <li><strong>HDMI 端口</strong>：支持单台 8K@60Hz 或 4K@240Hz 外接显示</li>
                <li><strong>1× Thunderbolt 5 (USB-C)</strong>：第三组高速雷雳端口</li>
                <li><strong>SDXC 卡插槽</strong>：影像工作流高速素材直读</li>
                <li><strong>底部侧沿进风槽</strong>：对称隐藏式进风开口</li>
              </ul>
            </div>
          </div>
          <div class="saf-card" style="margin-top:16px;">
            <h3>后部转轴与六扬声器声学结构</h3>
            <p>键盘槽两侧的宽幅微孔阵列服务于四个振动抵消低音单元与两个高音单元；热风则通过转轴后部隐藏散热开口排出。</p>
          </div>
        </article>
      `;
    }

    if (url.includes('macpro.local/guide')) {
      return `
        <article class="saf-page saf-doc">
          <h1>MAC//PRO · 交互与快捷键指南</h1>
          <div class="saf-card">
            <h3>三维交互方式</h3>
            <ul>
              <li><strong>拖动旋转 / 滚轮缩放</strong>：在产品展示模式下 360° 自由观察机身、接口与底部细节</li>
              <li><strong>直接拖动屏幕上盖边缘</strong>：沿屏幕顶部边框上下拖动，连续调节 0°–135° 开合角度</li>
              <li><strong>点击三维 Touch ID 电源键</strong>：体验休眠、锁屏、启动进度条与唤醒演示</li>
              <li><strong>三维 Force Touch 触控板</strong>：指针滑过三维触控板即可在屏幕中操控光标并轻点交互</li>
              <li><strong>全屏系统模式</strong>：与三维屏幕共享完全一致的窗口、文件与备忘录实时状态</li>
            </ul>
          </div>
          <div class="saf-card" style="margin-top:14px;">
            <h3>模拟系统快捷键（聚焦模拟系统时生效）</h3>
            <ul>
              <li><code>Ctrl / ⌘ + Space</code>：打开 Spotlight 聚焦搜索</li>
              <li><code>Ctrl / ⌘ + W</code>：关闭当前活动窗口</li>
              <li><code>Ctrl / ⌘ + M</code>：最小化当前活动窗口</li>
              <li><code>Ctrl / ⌘ + N</code>：新建文档 / 笔记 / 标签页</li>
            </ul>
          </div>
        </article>
      `;
    }

    if (url.startsWith('macpro.local/search')) {
      const q = decodeURIComponent(url.split('q=')[1] ?? '');
      return `
        <article class="saf-page saf-doc">
          <h1>离线本地检索：“${escapeHtml(q)}”</h1>
          <p class="saf-doc-note">当前处于内置演示网页沙箱，已为你匹配以下内置文档：</p>
          <div class="saf-search-results">
            ${BOOKMARKS.map(
              (b) => `
              <button class="saf-result-card" data-nav="${b.url}">
                <div class="saf-result-title">${b.title}</div>
                <div class="saf-result-url">https://${b.url}</div>
              </button>`
            ).join('')}
          </div>
        </article>
      `;
    }

    // External URL: honest security / CORS notice + direct open in real browser!
    const safeExt = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    return `
      <article class="saf-page saf-external">
        <div class="saf-ext-badge">安全沙箱提示</div>
        <h2>外部网页受浏览器安全策略保护</h2>
        <p>由于现代网站普遍启用 <code>X-Frame-Options</code> / <code>CSP frame-ancestors</code> 跨域隔离策略，模拟 Safari 不会伪造或尝试绕过站点安全限制。</p>
        <div class="saf-ext-url">${escapeHtml(safeExt)}</div>
        <div class="saf-cta-row">
          <a class="saf-btn" href="${escapeHtml(safeExt)}" target="_blank" rel="noopener noreferrer">在真实浏览器中打开 ↗</a>
          <button class="saf-btn ghost" data-nav="apple.com/macbook-pro">返回 Apple 内置演示页</button>
        </div>
      </article>
    `;
  }

  const render = () => {
    const active = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
    const canBack = active.historyIdx > 0;
    const canFwd = active.historyIdx < active.history.length - 1;

    el.innerHTML = `
      <div class="saf-chrome">
        <div class="saf-toolbar">
          <div class="saf-nav-btns">
            <button class="mac-tool-btn" data-act="back" ${canBack ? '' : 'disabled'}>◀</button>
            <button class="mac-tool-btn" data-act="fwd" ${canFwd ? '' : 'disabled'}>▶</button>
          </div>
          <form class="saf-address-form">
            <span class="saf-lock">🔒</span>
            <input class="saf-address-input" type="text" value="${escapeHtml(active.url)}" aria-label="地址栏" />
            <button type="button" class="saf-reload" data-act="reload" title="刷新">↻</button>
          </form>
          <button class="mac-tool-btn" data-act="new-tab" title="新建标签页">＋</button>
        </div>

        <div class="saf-tabs">
          ${tabs
            .map(
              (t) => `
            <div class="saf-tab ${t.id === active.id ? 'active' : ''}" data-tab="${t.id}">
              <span class="saf-tab-title">${escapeHtml(t.title)}</span>
              ${tabs.length > 1 ? `<button class="saf-tab-close" data-close-tab="${t.id}">×</button>` : ''}
            </div>`
            )
            .join('')}
        </div>

        <div class="saf-bookmarks">
          ${BOOKMARKS.map(
            (b) => `<button class="saf-bm-btn" data-nav="${b.url}">${b.title}</button>`
          ).join('')}
        </div>
      </div>

      <div class="saf-viewport">
        ${renderPageHtml(active.url)}
      </div>
    `;

    el.querySelector('[data-act="back"]')?.addEventListener('click', () => {
      if (active.historyIdx > 0) {
        active.historyIdx--;
        active.url = active.history[active.historyIdx];
        active.title = titleForUrl(active.url);
        render();
      }
    });

    el.querySelector('[data-act="fwd"]')?.addEventListener('click', () => {
      if (active.historyIdx < active.history.length - 1) {
        active.historyIdx++;
        active.url = active.history[active.historyIdx];
        active.title = titleForUrl(active.url);
        render();
      }
    });

    el.querySelector('[data-act="reload"]')?.addEventListener('click', () => render());

    el.querySelector('[data-act="new-tab"]')?.addEventListener('click', () => {
      const nt = makeTab('apple.com/macbook-pro');
      tabs.push(nt);
      activeTabId = nt.id;
      render();
    });

    el.querySelector<HTMLFormElement>('.saf-address-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = el.querySelector<HTMLInputElement>('.saf-address-input');
      if (input) navigate(input.value);
    });

    el.querySelectorAll<HTMLElement>('[data-tab]').forEach((tabEl) => {
      tabEl.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('[data-close-tab]')) return;
        activeTabId = tabEl.dataset.tab!;
        render();
      });
    });

    el.querySelectorAll<HTMLButtonElement>('[data-close-tab]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.closeTab!;
        const idx = tabs.findIndex((t) => t.id === id);
        if (idx >= 0 && tabs.length > 1) {
          tabs.splice(idx, 1);
          if (activeTabId === id) {
            activeTabId = tabs[Math.max(0, idx - 1)].id;
          }
          render();
        }
      });
    });

    el.querySelectorAll<HTMLElement>('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav!));
    });
  };

  render();

  return {
    element: el,
    refresh: render,
    onNewAction: () => {
      const nt = makeTab('apple.com/macbook-pro');
      tabs.push(nt);
      activeTabId = nt.id;
      render();
    },
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
