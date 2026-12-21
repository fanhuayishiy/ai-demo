import { AppInstance } from './finder';
import { osStore } from '../osStore';
import { WALLPAPERS } from '../wallpapers';
import { appStore } from '../../state/store';
import { FINISH_META, OFFICIAL_SPECS, formatStorage } from '../../config/specs';
import { soundEngine } from '../../audio/soundEngine';

const PANES = [
  { id: 'about', label: '关于本机', icon: '💻' },
  { id: 'appearance', label: '外观', icon: '🎨' },
  { id: 'wallpaper', label: '墙纸', icon: '🌄' },
  { id: 'display', label: '显示器', icon: '☀️' },
  { id: 'keyboard', label: '键盘', icon: '⌨️' },
  { id: 'sound', label: '声音', icon: '🔊' },
  { id: 'dock', label: '桌面与程序坞', icon: '🧭' },
];

export function createSettingsApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-settings';

  const render = () => {
    const pane = osStore.activeSettingsPane;
    const prefs = osStore.prefs;
    const hw = appStore.getState();
    const finishMeta = FINISH_META[hw.config.finish];
    const glassName = hw.config.displayGlass === 'nano-texture' ? '纳米纹理显示屏' : '标准显示屏玻璃';

    let contentHtml = '';
    if (pane === 'about') {
      contentHtml = `
        <div class="set-about-hero">
          <div class="set-about-badge">模拟展示</div>
          <div class="set-about-icon">
            <div class="set-mini-laptop ${hw.config.finish}"></div>
          </div>
          <h2>MacBook Pro</h2>
          <p class="set-about-sub">16 英寸，2024 年款 · ${finishMeta.name}（${finishMeta.en}）</p>
        </div>
        <div class="set-card">
          <div class="set-row"><span>芯片</span><strong>${OFFICIAL_SPECS.chipName}（14 核 CPU · 20 核 GPU）</strong></div>
          <div class="set-row"><span>统一内存</span><strong>${hw.config.memoryGB} GB（273 GB/s 内存带宽）</strong></div>
          <div class="set-row"><span>固态硬盘</span><strong>${formatStorage(hw.config.storageGB)} Apple SSD</strong></div>
          <div class="set-row"><span>显示屏</span><strong>16.2 英寸 Liquid Retina XDR · ${glassName}</strong></div>
          <div class="set-row"><span>原生分辨率</span><strong>3456 × 2234（254 ppi · ProMotion 120Hz）</strong></div>
          <div class="set-row"><span>机型标识 / 型号</span><strong>${OFFICIAL_SPECS.modelIdentifier} / ${OFFICIAL_SPECS.modelNumber}</strong></div>
          <div class="set-row"><span>操作系统</span><strong>${OFFICIAL_SPECS.osName}</strong></div>
        </div>
        <p class="set-footnote">以上硬件规格已对照 Apple 2024 年款 16 英寸 M4 Pro 官方技术规格核实，并与右侧产品选配器实时同步；本界面为网页端交互模拟展示，不代表真实本机硬件参数。</p>
      `;
    } else if (pane === 'appearance') {
      contentHtml = `
        <h3 class="set-heading">外观</h3>
        <div class="set-card">
          <div class="set-row">
            <span>系统界面外观</span>
            <div class="set-seg">
              <button class="${prefs.appearance === 'light' ? 'active' : ''}" data-appearance="light">浅色</button>
              <button class="${prefs.appearance === 'dark' ? 'active' : ''}" data-appearance="dark">深色</button>
            </div>
          </div>
        </div>
        <div class="set-card">
          <div class="set-row">
            <span>三维机身外观联动</span>
            <div class="set-seg">
              <button class="${hw.config.finish === 'space-black' ? 'active' : ''}" data-finish="space-black">深空黑色</button>
              <button class="${hw.config.finish === 'silver' ? 'active' : ''}" data-finish="silver">银色</button>
            </div>
          </div>
        </div>
      `;
    } else if (pane === 'wallpaper') {
      contentHtml = `
        <h3 class="set-heading">桌面墙纸</h3>
        <p class="set-subnote">切换壁纸会实时更新桌面背景，并同步调整三维键盘与掌托表面的微弱屏幕环境光反射色相。</p>
        <div class="set-wp-grid">
          ${WALLPAPERS.map(
            (w) => `
            <button class="set-wp-card ${prefs.wallpaper === w.id ? 'active' : ''}" data-wp="${w.id}">
              <div class="set-wp-swatch" style="background:${w.previewGradient};"></div>
              <div class="set-wp-name">${w.name}</div>
              <div class="set-wp-en">${w.subtitle}</div>
            </button>`
          ).join('')}
        </div>
      `;
    } else if (pane === 'display') {
      contentHtml = `
        <h3 class="set-heading">Liquid Retina XDR 显示器</h3>
        <div class="set-card">
          <div class="set-row">
            <span>显示屏亮度（联动三维屏幕）</span>
            <span class="set-val">${Math.round(hw.screenBrightness * 100)}%</span>
          </div>
          <input class="set-range" type="range" min="15" max="100" value="${Math.round(hw.screenBrightness * 100)}" data-range="brightness" />
        </div>
        <div class="set-card">
          <div class="set-row">
            <span>显示屏表面玻璃</span>
            <div class="set-seg">
              <button class="${hw.config.displayGlass === 'standard' ? 'active' : ''}" data-glass="standard">标准玻璃</button>
              <button class="${hw.config.displayGlass === 'nano-texture' ? 'active' : ''}" data-glass="nano-texture">纳米纹理</button>
            </div>
          </div>
          <div class="set-row"><span>刷新率</span><strong>ProMotion（最高 120Hz）</strong></div>
          <div class="set-row"><span>分辨率</span><strong>3456 × 2234（默认缩放 1728 × 1117）</strong></div>
        </div>
      `;
    } else if (pane === 'keyboard') {
      contentHtml = `
        <h3 class="set-heading">背光妙控键盘</h3>
        <div class="set-card">
          <div class="set-row">
            <span>三维键盘白色背光亮度</span>
            <span class="set-val">${Math.round(hw.keyboardBacklight * 100)}%</span>
          </div>
          <input class="set-range" type="range" min="0" max="100" value="${Math.round(hw.keyboardBacklight * 100)}" data-range="kb-backlight" />
          <p class="set-subnote" style="margin-top:8px;">背光仅通过键帽字符及细微键隙呈现克制的白色照明效果，实时联动三维模型。</p>
        </div>
      `;
    } else if (pane === 'sound') {
      contentHtml = `
        <h3 class="set-heading">六扬声器音响与提示音</h3>
        <div class="set-card">
          <div class="set-row">
            <span>模拟输出音量</span>
            <span class="set-val">${hw.muted ? '静音' : `${Math.round(hw.volume * 100)}%`}</span>
          </div>
          <input class="set-range" type="range" min="0" max="100" value="${hw.muted ? 0 : Math.round(hw.volume * 100)}" data-range="volume" />
          <div class="set-row" style="margin-top:12px;">
            <span>全局静音</span>
            <label class="set-switch">
              <input type="checkbox" ${hw.muted ? 'checked' : ''} data-toggle="muted" />
              <span></span>
            </label>
          </div>
          <div class="set-row">
            <span>提示音效测试</span>
            <button class="mac-tool-btn" data-act="test-sound">播放提示音</button>
          </div>
        </div>
      `;
    } else if (pane === 'dock') {
      contentHtml = `
        <h3 class="set-heading">桌面与程序坞</h3>
        <div class="set-card">
          <div class="set-row">
            <span>程序坞图标大小</span>
            <span class="set-val">${prefs.dockSize} px</span>
          </div>
          <input class="set-range" type="range" min="44" max="70" value="${prefs.dockSize}" data-range="dock-size" />
          <div class="set-row" style="margin-top:12px;">
            <span>悬停图标放大效果</span>
            <label class="set-switch">
              <input type="checkbox" ${prefs.dockMagnification ? 'checked' : ''} data-toggle="dock-mag" />
              <span></span>
            </label>
          </div>
          <div class="set-row">
            <span>自动隐藏和显示程序坞</span>
            <label class="set-switch">
              <input type="checkbox" ${prefs.dockAutoHide ? 'checked' : ''} data-toggle="dock-autohide" />
              <span></span>
            </label>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <aside class="set-sidebar">
        <div class="set-user-card">
          <div class="set-avatar">M4</div>
          <div>
            <div class="set-user-name">M4 Pro 创作者</div>
            <div class="set-user-sub">Apple 账户（本地模拟）</div>
          </div>
        </div>
        ${PANES.map(
          (p) => `
          <button class="set-side-btn ${pane === p.id ? 'active' : ''}" data-pane="${p.id}">
            <span>${p.icon}</span>
            <span>${p.label}</span>
          </button>`
        ).join('')}
      </aside>
      <section class="set-content">${contentHtml}</section>
    `;

    el.querySelectorAll<HTMLButtonElement>('[data-pane]').forEach((b) => {
      b.addEventListener('click', () => {
        osStore.activeSettingsPane = b.dataset.pane!;
        render();
      });
    });

    el.querySelectorAll<HTMLButtonElement>('[data-appearance]').forEach((b) => {
      b.addEventListener('click', () => osStore.setAppearance(b.dataset.appearance as 'light' | 'dark'));
    });

    el.querySelectorAll<HTMLButtonElement>('[data-finish]').forEach((b) => {
      b.addEventListener('click', () => appStore.setConfig({ finish: b.dataset.finish as 'space-black' | 'silver' }));
    });

    el.querySelectorAll<HTMLButtonElement>('[data-glass]').forEach((b) => {
      b.addEventListener('click', () => appStore.setConfig({ displayGlass: b.dataset.glass as 'standard' | 'nano-texture' }));
    });

    el.querySelectorAll<HTMLButtonElement>('[data-wp]').forEach((b) => {
      b.addEventListener('click', () => {
        osStore.setWallpaper(b.dataset.wp as never);
        soundEngine.playTrackpadClick();
      });
    });

    el.querySelector<HTMLInputElement>('[data-range="brightness"]')?.addEventListener('input', (e) => {
      appStore.setScreenBrightness(Number((e.target as HTMLInputElement).value) / 100);
    });

    el.querySelector<HTMLInputElement>('[data-range="kb-backlight"]')?.addEventListener('input', (e) => {
      appStore.setKeyboardBacklight(Number((e.target as HTMLInputElement).value) / 100);
    });

    el.querySelector<HTMLInputElement>('[data-range="volume"]')?.addEventListener('input', (e) => {
      appStore.setVolume(Number((e.target as HTMLInputElement).value) / 100);
    });

    el.querySelector<HTMLInputElement>('[data-toggle="muted"]')?.addEventListener('change', (e) => {
      appStore.setMuted((e.target as HTMLInputElement).checked);
    });

    el.querySelector('[data-act="test-sound"]')?.addEventListener('click', () => {
      soundEngine.playSystemAlert();
    });

    el.querySelector<HTMLInputElement>('[data-range="dock-size"]')?.addEventListener('input', (e) => {
      osStore.setPrefs({ dockSize: Number((e.target as HTMLInputElement).value) });
    });

    el.querySelector<HTMLInputElement>('[data-toggle="dock-mag"]')?.addEventListener('change', (e) => {
      osStore.setPrefs({ dockMagnification: (e.target as HTMLInputElement).checked });
    });

    el.querySelector<HTMLInputElement>('[data-toggle="dock-autohide"]')?.addEventListener('change', (e) => {
      osStore.setPrefs({ dockAutoHide: (e.target as HTMLInputElement).checked });
    });
  };

  const unsubApp = appStore.subscribe(() => render());
  render();

  return {
    element: el,
    refresh: render,
    dispose: () => unsubApp(),
  };
}
