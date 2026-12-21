import {
  CAMERA_PRESETS,
  CameraPresetId,
  DisplayGlassOption,
  FINISH_META,
  FinishId,
  GLASS_OPTIONS,
  MEMORY_OPTIONS,
  MemoryOption,
  OFFICIAL_SPECS,
  PRODUCT_HOTSPOTS,
  STORAGE_OPTIONS,
  StorageOption,
  STUDIO_PRESETS,
  StudioPresetId,
  formatStorage,
} from '../config/specs';
import { appStore } from '../state/store';
import { osStore } from '../macos/osStore';
import { soundEngine } from '../audio/soundEngine';
import { HotspotProjection } from '../scene/sceneManager';

export interface ShowcaseUIHandlers {
  onSelectCameraPreset: (id: CameraPresetId) => void;
  onTriggerBoot: () => void;
  onTouchIdAction: () => void;
}

export class ShowcaseUI {
  private hotspotNodes = new Map<string, HTMLButtonElement>();
  private hotspotCardEl: HTMLDivElement;

  constructor(
    private uiRoot: HTMLElement,
    private hotspotOverlay: HTMLElement,
    private handlers: ShowcaseUIHandlers
  ) {
    // Collapse config drawer by default on compact tablets & phones so 3D MacBook Pro dominates viewport
    if (window.innerWidth < 1120) {
      appStore.setConfigPanelOpen(false);
    }

    this.hotspotCardEl = document.createElement('div');
    this.hotspotCardEl.className = 'hotspot-card hidden';
    this.hotspotOverlay.appendChild(this.hotspotCardEl);

    for (const hs of PRODUCT_HOTSPOTS) {
      const btn = document.createElement('button');
      btn.className = 'hotspot-pin hidden';
      btn.dataset.hsId = hs.id;
      btn.innerHTML = `<span class="hotspot-dot"></span><span class="hotspot-tag">${hs.title}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const active = appStore.getState().activeHotspotId === hs.id;
        appStore.setActiveHotspot(active ? null : hs.id);
        if (!active) {
          this.handlers.onSelectCameraPreset(hs.cameraPreset);
        }
        soundEngine.playTrackpadClick();
      });
      this.hotspotOverlay.appendChild(btn);
      this.hotspotNodes.set(hs.id, btn);
    }

    this.render();
    appStore.subscribe((_, changed) => {
      // Avoid rebuilding full DOM during smooth per-frame lidAngle damping; update angle readout in place!
      if (changed.size === 1 && changed.has('lidAngle')) {
        this.updateLidAngleDisplay();
        return;
      }
      this.render();
      this.updateHotspotCard();
    });
  }

  private updateLidAngleDisplay(): void {
    const s = appStore.getState();
    const angleVal = this.uiRoot.querySelector<HTMLElement>('[data-live="lid-deg"]');
    if (angleVal) angleVal.textContent = `${Math.round(s.lidAngle)}°`;
    const slider = this.uiRoot.querySelector<HTMLInputElement>('[data-input="lid-slider"]');
    if (slider && document.activeElement !== slider) {
      slider.value = String(Math.round(s.targetLidAngle));
    }
  }

  updateHotspotProjections(list: HotspotProjection[]): void {
    const visibleIds = new Set<string>();
    const activeId = appStore.getState().activeHotspotId;

    for (const p of list) {
      const node = this.hotspotNodes.get(p.id);
      if (!node) continue;
      if (p.visible) {
        visibleIds.add(p.id);
        node.classList.remove('hidden');
        node.classList.toggle('active', activeId === p.id);
        node.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
      } else {
        node.classList.add('hidden');
      }
    }

    for (const [id, node] of this.hotspotNodes.entries()) {
      if (!visibleIds.has(id)) node.classList.add('hidden');
    }
  }

  private updateHotspotCard(): void {
    const state = appStore.getState();
    const hs = state.showHotspots
      ? PRODUCT_HOTSPOTS.find((h) => h.id === state.activeHotspotId)
      : undefined;

    if (!hs || state.mode !== 'showcase') {
      this.hotspotCardEl.classList.add('hidden');
      return;
    }

    this.hotspotCardEl.classList.remove('hidden');
    this.hotspotCardEl.innerHTML = `
      <div class="hs-card-top">
        <div>
          <div class="hs-card-title">${hs.title}</div>
          <div class="hs-card-sub">${hs.subtitle}</div>
        </div>
        <button class="hs-card-close" data-hs-close title="关闭">×</button>
      </div>
      <p class="hs-card-desc">${hs.description}</p>
    `;
    this.hotspotCardEl.querySelector('[data-hs-close]')?.addEventListener('click', () => {
      appStore.setActiveHotspot(null);
    });
  }

  private render(): void {
    const s = appStore.getState();
    const finishMeta = FINISH_META[s.config.finish];
    const glassMeta = GLASS_OPTIONS.find((g) => g.value === s.config.displayGlass)!;

    // In Fullscreen macOS mode, hide showcase outer chrome cleanly (macOS menu bar handles exit!)
    if (s.mode === 'fullscreen') {
      this.uiRoot.innerHTML = '';
      return;
    }

    // In macOS 3D Interactive Mode: ultra-clean minimal top exit bar so screen & keyboard shine!
    if (s.mode === 'macos') {
      this.uiRoot.innerHTML = `
        <div class="macos-mode-bar">
          <button class="pill-btn primary" data-act="mode-showcase">← 返回产品展示</button>
          <span class="mode-bar-sep"></span>
          <span class="mode-bar-label">macOS 交互模式 · 可直接点按屏幕、使用实体键盘或三维触控板</span>
          <span class="mode-bar-sep"></span>
          <button class="pill-btn" data-act="mode-fullscreen">⛶ 全屏系统</button>
          <button class="pill-btn" data-act="touch-id">🔒 锁屏/唤醒</button>
        </div>
      `;
      this.uiRoot.querySelector('[data-act="mode-showcase"]')?.addEventListener('click', () => {
        appStore.setMode('showcase');
        soundEngine.playTrackpadClick();
      });
      this.uiRoot.querySelector('[data-act="mode-fullscreen"]')?.addEventListener('click', () => {
        appStore.setMode('fullscreen');
        soundEngine.playTrackpadClick();
      });
      this.uiRoot.querySelector('[data-act="touch-id"]')?.addEventListener('click', () => {
        this.handlers.onTouchIdAction();
      });
      return;
    }

    // Immersive HUD hidden mode: show single subtle restore pill
    if (s.hudImmersive) {
      this.uiRoot.innerHTML = `
        <button class="immersive-restore-btn" data-act="exit-immersive">显示控制面板</button>
      `;
      this.uiRoot.querySelector('[data-act="exit-immersive"]')?.addEventListener('click', () => {
        appStore.setHudImmersive(false);
      });
      return;
    }

    // Standard Apple Commercial Product Showcase HUD
    this.uiRoot.innerHTML = `
      ${
        s.storageWarning
          ? `<div class="storage-banner">本地存储当前不可用，配置与模拟系统更改将在本次会话内生效但无法持久化保存。</div>`
          : ''
      }

      <!-- Top Left Brand & Product Hero Title -->
      <header class="hero-brand">
        <div class="brand-mark">MAC//PRO <span class="brand-dot">·</span> 性能之境</div>
        <h1 class="hero-title">${OFFICIAL_SPECS.productName}</h1>
        <div class="hero-model">${OFFICIAL_SPECS.modelLine}</div>
        <p class="hero-tagline">14 核中央处理器 · 20 核图形处理器 · 16.2 英寸 Liquid Retina XDR · 3× Thunderbolt 5</p>
        <div class="hero-summary-pill">
          <span class="swatch-mini" style="background:${finishMeta.swatch}; border-color:${finishMeta.ring};"></span>
          <span>${finishMeta.name}</span>
          <span class="dot">·</span>
          <span>${s.config.memoryGB}GB</span>
          <span class="dot">·</span>
          <span>${formatStorage(s.config.storageGB)}</span>
          <span class="dot">·</span>
          <span>${glassMeta.value === 'nano-texture' ? '纳米纹理' : '标准玻璃'}</span>
        </div>
      </header>

      <!-- Top Center / Right Mode & Utility Controls -->
      <div class="top-actions">
        <div class="mode-switch-group">
          <button class="pill-btn active" data-act="mode-showcase">产品展示</button>
          <button class="pill-btn accent" data-act="mode-macos">使用 macOS</button>
          <button class="pill-btn" data-act="mode-fullscreen">全屏系统</button>
        </div>
        <div class="util-group">
          <button class="icon-pill ${s.showHotspots ? 'active' : ''}" data-act="toggle-hotspots" title="产品结构热点">热点</button>
          <button class="icon-pill ${s.autoRotate ? 'active' : ''}" data-act="toggle-rotate" title="自动转台展示">旋转</button>
          <button class="icon-pill ${s.muted ? '' : 'active'}" data-act="toggle-mute" title="音效开关">${s.muted ? '静音' : '音效'}</button>
          <button class="icon-pill" data-act="enter-immersive" title="隐藏全部控制面板">纯净</button>
          <button class="icon-pill ${s.configPanelOpen ? 'active' : ''}" data-act="toggle-drawer" title="展开/收起配置与光影面板">配置</button>
        </div>
      </div>

      <!-- Right Floating Glass Configurator & Studio Controls -->
      <aside class="config-drawer ${s.configPanelOpen ? 'open' : 'collapsed'}" aria-label="产品配置与展示控制">
        <div class="drawer-scroll">
          <!-- Section 1: Finish & Hardware Config -->
          <section class="panel-sec">
            <div class="sec-head">
              <span>外观配色</span>
              <span class="sec-val">${finishMeta.name}</span>
            </div>
            <div class="finish-row">
              {FINISHES}
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>屏幕开合角度</span>
              <span class="sec-val" data-live="lid-deg">${Math.round(s.lidAngle)}°</span>
            </div>
            <input
              class="studio-range"
              type="range"
              min="0"
              max="135"
              step="1"
              value="${Math.round(s.targetLidAngle)}"
              data-input="lid-slider"
              aria-label="屏幕开合角度"
            />
            <div class="quick-4">
              <button class="mini-btn ${Math.round(s.targetLidAngle) === 0 ? 'active' : ''}" data-lid="0">闭合 0°</button>
              <button class="mini-btn ${Math.round(s.targetLidAngle) === 45 ? 'active' : ''}" data-lid="45">半开 45°</button>
              <button class="mini-btn ${Math.round(s.targetLidAngle) === 108 ? 'active' : ''}" data-lid="108">办公 108°</button>
              <button class="mini-btn ${Math.round(s.targetLidAngle) === 135 ? 'active' : ''}" data-lid="135">最大 ~135°</button>
            </div>
            <div class="sec-hint">可上下拖动三维屏幕上盖边缘连续开合（135° 为展示近似角）</div>
            <div class="quick-3" style="margin-top:8px;">
              <button class="mini-btn" data-power="boot">开机演示</button>
              <button class="mini-btn" data-power="lock">锁屏</button>
              <button class="mini-btn" data-power="sleep">休眠</button>
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>摄影棚光照</span>
              <span class="sec-val">${STUDIO_PRESETS[s.studio].label}</span>
            </div>
            <div class="quick-2">
              ${(Object.keys(STUDIO_PRESETS) as StudioPresetId[])
                .map(
                  (id) => `
                <button class="mini-btn ${s.studio === id ? 'active' : ''}" data-studio="${id}">${STUDIO_PRESETS[id].label}</button>`
                )
                .join('')}
            </div>

            <div class="slider-pair">
              <div class="sec-head" style="margin-top:10px;">
                <span>屏幕亮度</span>
                <span class="sec-val">${Math.round(s.screenBrightness * 100)}%</span>
              </div>
              <input class="studio-range" type="range" min="15" max="100" value="${Math.round(s.screenBrightness * 100)}" data-input="screen-bright" />

              <div class="sec-head" style="margin-top:8px;">
                <span>键盘白色背光</span>
                <span class="sec-val">${Math.round(s.keyboardBacklight * 100)}%</span>
              </div>
              <input class="studio-range" type="range" min="0" max="100" value="${Math.round(s.keyboardBacklight * 100)}" data-input="kb-bright" />
            </div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>M4 Pro 官方配置</span>
              <span class="sec-val">14核 CPU · 20核 GPU</span>
            </div>

            <div class="sub-label">统一内存（273GB/s 带宽）</div>
            <div class="quick-2">
              ${MEMORY_OPTIONS.map(
                (m) => `
                <button class="mini-btn ${s.config.memoryGB === m.value ? 'active' : ''}" data-mem="${m.value}">${m.value}GB</button>`
              ).join('')}
            </div>

            <div class="sub-label">固态硬盘容量</div>
            <div class="quick-4">
              ${STORAGE_OPTIONS.map(
                (st) => `
                <button class="mini-btn ${s.config.storageGB === st.value ? 'active' : ''}" data-ssd="${st.value}">${formatStorage(st.value)}</button>`
              ).join('')}
            </div>

            <div class="sub-label">显示屏玻璃</div>
            <div class="quick-2">
              ${GLASS_OPTIONS.map(
                (g) => `
                <button class="mini-btn ${s.config.displayGlass === g.value ? 'active' : ''}" data-glass="${g.value}">${g.value === 'nano-texture' ? '纳米纹理' : '标准玻璃'}</button>`
              ).join('')}
            </div>
            <div class="sec-hint">${glassMeta.note} · 配置更改实时同步至「关于本机」</div>
          </section>

          <section class="panel-sec">
            <div class="sec-head">
              <span>画质与数据管理</span>
              <span class="sec-val">${s.quality === 'high' ? '高保真' : '均衡'}</span>
            </div>
            <div class="quick-2">
              <button class="mini-btn ${s.quality === 'high' ? 'active' : ''}" data-quality="high">高保真画质</button>
              <button class="mini-btn ${s.quality === 'balanced' ? 'active' : ''}" data-quality="balanced">均衡性能</button>
            </div>
            <div class="reset-stack">
              <button class="link-btn" data-reset="showcase">恢复产品展示默认设置</button>
              <button class="link-btn" data-reset="macos-prefs">恢复模拟系统默认偏好</button>
              <button class="link-btn danger" data-reset="user-data">清除模拟系统用户数据…</button>
            </div>
          </section>
        </div>
      </aside>

      <!-- Bottom Camera Viewpoints Bar -->
      <nav class="camera-bar" aria-label="快捷观察视角">
        <div class="camera-bar-scroll">
          ${CAMERA_PRESETS.map(
            (cam) => `
            <button class="cam-pill ${s.activeCameraPreset === cam.id ? 'active' : ''}" data-cam="${cam.id}">${cam.label}</button>`
          ).join('')}
          <button class="cam-pill reset" data-cam="hero" title="复位至经典视角">↺ 复位</button>
        </div>
      </nav>
    `.replace(
      '{FINISHES}',
      (['space-black', 'silver'] as FinishId[])
        .map((fid) => {
          const fm = FINISH_META[fid];
          return `
            <button class="finish-chip ${s.config.finish === fid ? 'active' : ''}" data-finish="${fid}">
              <span class="finish-swatch" style="background:${fm.swatch}; border-color:${fm.ring};"></span>
              <span>${fm.name}</span>
            </button>`;
        })
        .join('')
    );

    this.bindEvents();
  }

  private bindEvents(): void {
    this.uiRoot.querySelector('[data-act="mode-macos"]')?.addEventListener('click', () => {
      appStore.setMode('macos');
      soundEngine.playTrackpadClick();
    });
    this.uiRoot.querySelector('[data-act="mode-fullscreen"]')?.addEventListener('click', () => {
      appStore.setMode('fullscreen');
      soundEngine.playTrackpadClick();
    });
    this.uiRoot.querySelector('[data-act="toggle-hotspots"]')?.addEventListener('click', () => {
      appStore.setShowHotspots(!appStore.getState().showHotspots);
      soundEngine.playTrackpadClick();
    });
    this.uiRoot.querySelector('[data-act="toggle-rotate"]')?.addEventListener('click', () => {
      appStore.setAutoRotate(!appStore.getState().autoRotate);
      soundEngine.playTrackpadClick();
    });
    this.uiRoot.querySelector('[data-act="toggle-mute"]')?.addEventListener('click', () => {
      appStore.setMuted(!appStore.getState().muted);
    });
    this.uiRoot.querySelector('[data-act="enter-immersive"]')?.addEventListener('click', () => {
      appStore.setHudImmersive(true);
    });
    this.uiRoot.querySelector('[data-act="toggle-drawer"]')?.addEventListener('click', () => {
      appStore.setConfigPanelOpen(!appStore.getState().configPanelOpen);
    });

    // Finish buttons
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-finish]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setConfig({ finish: b.dataset.finish as FinishId });
        soundEngine.playTrackpadClick();
      });
    });

    // Lid continuous slider & presets
    this.uiRoot.querySelector<HTMLInputElement>('[data-input="lid-slider"]')?.addEventListener('input', (e) => {
      appStore.setTargetLidAngle(Number((e.target as HTMLInputElement).value));
    });
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-lid]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setTargetLidAngle(Number(b.dataset.lid));
        soundEngine.playTrackpadClick();
      });
    });

    // Power actions
    this.uiRoot.querySelector('[data-power="boot"]')?.addEventListener('click', () => {
      if (appStore.getState().targetLidAngle < 35) appStore.setTargetLidAngle(108);
      this.handlers.onTriggerBoot();
    });
    this.uiRoot.querySelector('[data-power="lock"]')?.addEventListener('click', () => {
      if (appStore.getState().targetLidAngle < 35) appStore.setTargetLidAngle(108);
      appStore.setPowerState('locked');
      soundEngine.playTrackpadClick();
    });
    this.uiRoot.querySelector('[data-power="sleep"]')?.addEventListener('click', () => {
      appStore.setPowerState('sleeping');
      soundEngine.playTrackpadClick();
    });

    // Studio presets & brightness sliders
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-studio]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setStudio(b.dataset.studio as StudioPresetId);
        soundEngine.playTrackpadClick();
      });
    });
    this.uiRoot.querySelector<HTMLInputElement>('[data-input="screen-bright"]')?.addEventListener('input', (e) => {
      appStore.setScreenBrightness(Number((e.target as HTMLInputElement).value) / 100);
    });
    this.uiRoot.querySelector<HTMLInputElement>('[data-input="kb-bright"]')?.addEventListener('input', (e) => {
      appStore.setKeyboardBacklight(Number((e.target as HTMLInputElement).value) / 100);
    });

    // Hardware specs
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-mem]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setConfig({ memoryGB: Number(b.dataset.mem) as MemoryOption });
        soundEngine.playTrackpadClick();
      });
    });
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-ssd]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setConfig({ storageGB: Number(b.dataset.ssd) as StorageOption });
        soundEngine.playTrackpadClick();
      });
    });
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-glass]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setConfig({ displayGlass: b.dataset.glass as DisplayGlassOption });
        soundEngine.playTrackpadClick();
      });
    });

    // Quality
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-quality]').forEach((b) => {
      b.addEventListener('click', () => {
        appStore.setQuality(b.dataset.quality as 'high' | 'balanced');
      });
    });

    // Independent reset actions
    this.uiRoot.querySelector('[data-reset="showcase"]')?.addEventListener('click', () => {
      appStore.resetShowcaseDefaults();
      this.handlers.onSelectCameraPreset('hero');
      soundEngine.playSystemAlert();
    });
    this.uiRoot.querySelector('[data-reset="macos-prefs"]')?.addEventListener('click', () => {
      osStore.resetSystemPreferences();
      soundEngine.playSystemAlert();
    });
    this.uiRoot.querySelector('[data-reset="user-data"]')?.addEventListener('click', () => {
      const confirmed = window.confirm(
        '确定要清除本项目模拟系统中的所有虚拟文件、自建备忘录与导入图片吗？\n（仅清除 MAC//PRO 专属命名空间数据，不影响其他网站数据）'
      );
      if (confirmed) {
        osStore.clearSimulatedUserData();
        soundEngine.playSystemAlert();
      }
    });

    // Camera presets
    this.uiRoot.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((b) => {
      b.addEventListener('click', () => {
        this.handlers.onSelectCameraPreset(b.dataset.cam as CameraPresetId);
        soundEngine.playTrackpadClick();
      });
    });
  }
}
