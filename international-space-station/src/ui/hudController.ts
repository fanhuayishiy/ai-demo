import { ASSEMBLIES, ASSEMBLY_MAP } from '../data/issCatalog';
import {
  AssemblyId,
  LightingMode,
  RegisteredPart,
  StationConfigMode
} from '../data/types';
import { getAgencyColor, renderAgencyBadgeSvg } from './agencyBadges';

export interface HudCallbacks {
  onSelectPart: (partId: string, focusCamera?: boolean) => void;
  onFocusPart: (partId: string) => void;
  onTogglePartVisibility: (partId: string) => void;
  onToggleIsolatePart: (partId: string) => void;
  onExitIsolation: () => void;
  onToggleLocalAssembly: (assemblyId: AssemblyId) => void;
  onSetGlobalExplode: (value: number) => void;
  onResetAssembly: () => void;
  onSetConfigMode: (mode: StationConfigMode) => void;
  onSetLightingMode: (mode: LightingMode) => void;
  onToggleAutoSunTrack: () => void;
  onManualSunPhase: (deg: number) => void;
  onToggleAnnotations: () => void;
  onResetCamera: () => void;
  onExportFullGlb: () => Promise<void>;
  onExportPartGlb: (partId: string) => Promise<void>;
}

export interface HudStateSnapshot {
  selectedId: string | null;
  isolatedId: string | null;
  configMode: StationConfigMode;
  lightingMode: LightingMode;
  autoSunTrack: boolean;
  annotationsEnabled: boolean;
  explodePercent: number;
  sunPhaseDeg: number;
  alphaDeg: number;
  betaDeg: number;
  localExpanded: Record<AssemblyId, boolean>;
  userHiddenIds: Set<string>;
}

export class HudController {
  private root: HTMLElement;
  private parts: RegisteredPart[];
  private callbacks: HudCallbacks;

  private leftCollapsed = false;
  private rightCollapsed = false;
  private searchQuery = '';
  private openGroups = new Set<AssemblyId>(ASSEMBLIES.map((a) => a.id));
  private lastState!: HudStateSnapshot;

  // Cached interactive elements for zero-flicker telemetry updates
  private explodeSlider!: HTMLInputElement;
  private explodeValEl!: HTMLElement;
  private explodeStageEl!: HTMLElement;
  private sunReadoutEl!: HTMLElement;
  private sunPhaseSlider!: HTMLInputElement;
  private toastEl!: HTMLElement;
  private toastTimer: number | null = null;

  constructor(root: HTMLElement, parts: RegisteredPart[], callbacks: HudCallbacks) {
    this.root = root;
    this.parts = parts;
    this.callbacks = callbacks;
    this.mountBaseShell();
  }

  private mountBaseShell(): void {
    this.root.innerHTML = `
      <!-- Top Telemetry & Mode Bar -->
      <header class="hud-topbar" data-hud-obstacle="topbar">
        <div class="topbar-brand">
          <div class="brand-emblem" aria-hidden="true">ISS</div>
          <div class="brand-text">
            <h1>国际空间站 <span>1:1 数字孪生</span></h1>
            <p class="telemetry-strip">
              <span>LEO 408 km</span><i>·</i>
              <span>翼展 108.9 m</span><i>·</i>
              <span id="hud-active-count">43 / 45 分件</span>
            </p>
          </div>
        </div>

        <div class="topbar-controls">
          <div class="segmented-group" role="group" aria-label="构型切换">
            <button type="button" class="seg-btn" id="btn-cfg-normal">常态在轨</button>
            <button type="button" class="seg-btn" id="btn-cfg-full">满载轮换</button>
          </div>

          <div class="segmented-group" role="group" aria-label="光效切换">
            <button type="button" class="seg-btn" id="btn-light-orbital">近地轨道</button>
            <button type="button" class="seg-btn" id="btn-light-studio">工程棚光</button>
          </div>

          <button type="button" class="hud-chip-btn" id="btn-sun-track" title="开启/暂停 SARJ 与 BGA 轨道追日演示">
            <span class="chip-dot"></span>追日演示
          </button>
          <button type="button" class="hud-chip-btn" id="btn-toggle-ann" title="显示或隐藏 3D 空间中文标注">
            空间标注
          </button>
          <button type="button" class="hud-chip-btn" id="btn-reset-cam" title="复位至默认全景视角">
            复位视角
          </button>
          <button type="button" class="hud-primary-btn" id="btn-export-full">
            导出完整 .GLB
          </button>
        </div>
      </header>

      <!-- Floating Isolation Banner -->
      <div class="isolation-banner" id="isolation-banner" data-hud-obstacle="isolation-banner" style="display: none;">
        <span class="iso-dot"></span>
        <span id="isolation-banner-text">正在独立隔离查看分件</span>
        <button type="button" class="iso-exit-btn" id="btn-exit-isolation">退出隔离 (Esc)</button>
      </div>

      <!-- Left Collapsible Assembly Directory Tree -->
      <aside class="hud-sidebar hud-left" id="hud-left-panel" data-hud-obstacle="left-sidebar">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="panel-eyebrow">ASSEMBLY TREE</span>
            <h2>六大总成分件目录</h2>
          </div>
          <button type="button" class="icon-collapse-btn" id="btn-collapse-left" title="折叠左侧目录">‹</button>
        </div>
        <div class="tree-search-wrap">
          <input type="search" id="tree-search-input" placeholder="检索舱段、桁架、机械臂或飞船..." autocomplete="off" />
        </div>
        <div class="tree-scroll" id="tree-list-container"></div>
      </aside>
      <button type="button" class="collapsed-pill collapsed-left" id="pill-expand-left" data-hud-obstacle="left-pill" style="display:none;">
        <span>分件目录</span> ›
      </button>

      <!-- Right Collapsible Technical Dossier Panel -->
      <aside class="hud-sidebar hud-right" id="hud-right-panel" data-hud-obstacle="right-sidebar">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="panel-eyebrow">TECHNICAL DOSSIER</span>
            <h2>分件技术档案</h2>
          </div>
          <button type="button" class="icon-collapse-btn" id="btn-collapse-right" title="折叠右侧档案">›</button>
        </div>
        <div class="dossier-scroll" id="dossier-content"></div>
      </aside>
      <button type="button" class="collapsed-pill collapsed-right" id="pill-expand-right" data-hud-obstacle="right-pill" style="display:none;">
        ‹ <span>技术档案</span>
      </button>

      <!-- Bottom Explosion & Kinematics Control Dock -->
      <section class="hud-bottom-dock" data-hud-obstacle="bottom-dock">
        <div class="dock-left-presets">
          <button type="button" class="preset-btn" id="btn-exp-0" data-exp="0">组装 0%</button>
          <button type="button" class="preset-btn" id="btn-exp-45" data-exp="45">总成分离 45%</button>
          <button type="button" class="preset-btn" id="btn-exp-100" data-exp="100">精密拆解 100%</button>
        </div>

        <div class="dock-slider-zone">
          <div class="slider-meta">
            <span id="hud-explode-stage">组装态 · 严丝合缝</span>
            <span class="mono-val"><strong id="hud-explode-val">0%</strong> <small>(Space 切换)</small></span>
          </div>
          <input type="range" id="hud-explode-slider" min="0" max="100" step="1" value="0" />
          <div class="slider-ticks">
            <span>0% 组装</span>
            <span>45% 大总成脱离</span>
            <span>100% 全分件拆解</span>
          </div>
        </div>

        <div class="dock-kinematics">
          <div class="kin-header">
            <span>追日角</span>
            <span id="hud-sun-readout" class="mono-val">α 219° · β +34°</span>
          </div>
          <input type="range" id="hud-sun-slider" min="0" max="360" step="1" value="39" title="手动微调太阳轨道相位角" />
        </div>
      </section>

      <!-- Status Toast -->
      <div class="hud-toast" id="hud-toast" data-hud-obstacle="toast" role="status" aria-live="polite"></div>
    `;

    this.explodeSlider = document.getElementById('hud-explode-slider') as HTMLInputElement;
    this.explodeValEl = document.getElementById('hud-explode-val')!;
    this.explodeStageEl = document.getElementById('hud-explode-stage')!;
    this.sunReadoutEl = document.getElementById('hud-sun-readout')!;
    this.sunPhaseSlider = document.getElementById('hud-sun-slider') as HTMLInputElement;
    this.toastEl = document.getElementById('hud-toast')!;

    this.bindStaticEvents();
  }

  private bindStaticEvents(): void {
    document.getElementById('btn-cfg-normal')!.addEventListener('click', () =>
      this.callbacks.onSetConfigMode('normal')
    );
    document.getElementById('btn-cfg-full')!.addEventListener('click', () =>
      this.callbacks.onSetConfigMode('full')
    );
    document.getElementById('btn-light-orbital')!.addEventListener('click', () =>
      this.callbacks.onSetLightingMode('orbital')
    );
    document.getElementById('btn-light-studio')!.addEventListener('click', () =>
      this.callbacks.onSetLightingMode('studio')
    );
    document.getElementById('btn-sun-track')!.addEventListener('click', () =>
      this.callbacks.onToggleAutoSunTrack()
    );
    document.getElementById('btn-toggle-ann')!.addEventListener('click', () =>
      this.callbacks.onToggleAnnotations()
    );
    document.getElementById('btn-reset-cam')!.addEventListener('click', () =>
      this.callbacks.onResetCamera()
    );
    document.getElementById('btn-export-full')!.addEventListener('click', () => {
      void this.callbacks.onExportFullGlb();
    });
    document.getElementById('btn-exit-isolation')!.addEventListener('click', () =>
      this.callbacks.onExitIsolation()
    );

    // Collapsible sidebars
    const leftPanel = document.getElementById('hud-left-panel')!;
    const leftPill = document.getElementById('pill-expand-left')!;
    const rightPanel = document.getElementById('hud-right-panel')!;
    const rightPill = document.getElementById('pill-expand-right')!;

    const syncCollapse = () => {
      leftPanel.style.display = this.leftCollapsed ? 'none' : 'flex';
      leftPill.style.display = this.leftCollapsed ? 'flex' : 'none';
      rightPanel.style.display = this.rightCollapsed ? 'none' : 'flex';
      rightPill.style.display = this.rightCollapsed ? 'flex' : 'none';
    };

    document.getElementById('btn-collapse-left')!.addEventListener('click', () => {
      this.leftCollapsed = true;
      syncCollapse();
    });
    leftPill.addEventListener('click', () => {
      this.leftCollapsed = false;
      syncCollapse();
    });
    document.getElementById('btn-collapse-right')!.addEventListener('click', () => {
      this.rightCollapsed = true;
      syncCollapse();
    });
    rightPill.addEventListener('click', () => {
      this.rightCollapsed = false;
      syncCollapse();
    });

    // Search filter
    const searchInput = document.getElementById('tree-search-input') as HTMLInputElement;
    searchInput.addEventListener('input', () => {
      this.searchQuery = searchInput.value.trim().toLowerCase();
      if (this.lastState) this.renderDirectoryTree(this.lastState);
    });

    // Explosion presets & slider
    document.getElementById('btn-exp-0')!.addEventListener('click', () =>
      this.callbacks.onResetAssembly()
    );
    document.getElementById('btn-exp-45')!.addEventListener('click', () =>
      this.callbacks.onSetGlobalExplode(0.45)
    );
    document.getElementById('btn-exp-100')!.addEventListener('click', () =>
      this.callbacks.onSetGlobalExplode(1.0)
    );
    this.explodeSlider.addEventListener('input', () => {
      this.callbacks.onSetGlobalExplode(Number(this.explodeSlider.value) / 100);
    });

    // Sun orbital phase scrub
    this.sunPhaseSlider.addEventListener('input', () => {
      this.callbacks.onManualSunPhase(Number(this.sunPhaseSlider.value));
    });
  }

  public showToast(message: string, tone: 'info' | 'success' | 'warn' = 'info'): void {
    this.toastEl.textContent = message;
    this.toastEl.dataset.tone = tone;
    this.toastEl.classList.add('is-visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
    }, 3200);
  }

  public setPanelsCollapsed(left: boolean, right: boolean): void {
    this.leftCollapsed = left;
    this.rightCollapsed = right;
    document.getElementById('hud-left-panel')!.style.display = left ? 'none' : 'flex';
    document.getElementById('pill-expand-left')!.style.display = left ? 'flex' : 'none';
    document.getElementById('hud-right-panel')!.style.display = right ? 'none' : 'flex';
    document.getElementById('pill-expand-right')!.style.display = right ? 'flex' : 'none';
  }

  /** Lightweight per-frame readout sync without tearing down DOM */
  public updateLiveTelemetry(
    explodePercent: number,
    alphaDeg: number,
    betaDeg: number,
    sunPhaseDeg: number,
    anyLocalExpanded: boolean
  ): void {
    const pct = Math.round(explodePercent);
    this.explodeValEl.textContent = `${pct}%`;
    if (document.activeElement !== this.explodeSlider) {
      this.explodeSlider.value = String(pct);
    }

    if (pct === 0 && !anyLocalExpanded) {
      this.explodeStageEl.textContent = '组装态 · 1:1 严丝合缝';
    } else if (pct === 0 && anyLocalExpanded) {
      this.explodeStageEl.textContent = '局部总成展开中（邻近飞船已自动让位）';
    } else if (pct <= 45) {
      this.explodeStageEl.textContent = '一级拆解 · 大总成 / 桁架 / 飞船沿对接轴脱离';
    } else {
      this.explodeStageEl.textContent = '二级拆解 · 全分件精密分离';
    }

    const betaStr = betaDeg >= 0 ? `+${betaDeg}°` : `${betaDeg}°`;
    this.sunReadoutEl.textContent = `α ${alphaDeg}° · β ${betaStr}`;
    if (document.activeElement !== this.sunPhaseSlider) {
      this.sunPhaseSlider.value = String(sunPhaseDeg);
    }

    document.getElementById('btn-exp-0')!.classList.toggle('is-active', pct === 0 && !anyLocalExpanded);
    document.getElementById('btn-exp-45')!.classList.toggle('is-active', pct >= 42 && pct <= 48);
    document.getElementById('btn-exp-100')!.classList.toggle('is-active', pct >= 98);
  }

  public syncState(state: HudStateSnapshot): void {
    this.lastState = state;

    // Top bar active buttons
    document.getElementById('btn-cfg-normal')!.classList.toggle('is-active', state.configMode === 'normal');
    document.getElementById('btn-cfg-full')!.classList.toggle('is-active', state.configMode === 'full');
    document.getElementById('btn-light-orbital')!.classList.toggle('is-active', state.lightingMode === 'orbital');
    document.getElementById('btn-light-studio')!.classList.toggle('is-active', state.lightingMode === 'studio');
    document.getElementById('btn-sun-track')!.classList.toggle('is-active', state.autoSunTrack);
    document.getElementById('btn-toggle-ann')!.classList.toggle('is-active', state.annotationsEnabled);

    const activeParts = this.parts.filter(
      (p) => state.configMode === 'full' || !p.spec.rotationOnly
    );
    document.getElementById('hud-active-count')!.textContent =
      `${activeParts.length} / ${this.parts.length} 独立分件`;

    // Isolation banner
    const isoBanner = document.getElementById('isolation-banner')!;
    if (state.isolatedId) {
      const isoPart = this.parts.find((p) => p.spec.id === state.isolatedId);
      document.getElementById('isolation-banner-text')!.textContent =
        `独立隔离检视：${isoPart?.spec.nameZh ?? state.isolatedId}`;
      isoBanner.style.display = 'flex';
    } else {
      isoBanner.style.display = 'none';
    }

    this.renderDirectoryTree(state);
    this.renderDossierPanel(state);

    const anyLocal = Object.values(state.localExpanded).some(Boolean);
    this.updateLiveTelemetry(
      state.explodePercent,
      state.alphaDeg,
      state.betaDeg,
      state.sunPhaseDeg,
      anyLocal
    );
  }

  private renderDirectoryTree(state: HudStateSnapshot): void {
    const container = document.getElementById('tree-list-container')!;
    container.innerHTML = '';

    const q = this.searchQuery;

    for (const assembly of ASSEMBLIES) {
      const groupParts = this.parts.filter((p) => {
        if (p.spec.assemblyId !== assembly.id) return false;
        if (state.configMode === 'normal' && p.spec.rotationOnly) return false;
        if (!q) return true;
        return (
          p.spec.nameZh.toLowerCase().includes(q) ||
          p.spec.nameEn.toLowerCase().includes(q) ||
          p.spec.code.toLowerCase().includes(q) ||
          p.spec.agency.toLowerCase().includes(q)
        );
      });

      if (q && groupParts.length === 0) continue;

      const isExpandedGroup = Boolean(q) || this.openGroups.has(assembly.id);
      const isLocallyExploded = state.localExpanded[assembly.id];

      const groupEl = document.createElement('div');
      groupEl.className = 'tree-group';
      groupEl.dataset.assemblyId = assembly.id;

      const headerEl = document.createElement('div');
      headerEl.className = 'tree-group-header';
      headerEl.innerHTML = `
        <button type="button" class="group-toggle-btn" aria-expanded="${isExpandedGroup}">
          <span class="group-caret">${isExpandedGroup ? '▾' : '▸'}</span>
          <span class="group-accent" style="background:${assembly.accentColor}"></span>
          <span class="group-name">${assembly.shortNameZh}</span>
          <span class="group-count">${groupParts.length}</span>
        </button>
        <button type="button" class="group-local-exp-btn ${isLocallyExploded ? 'is-expanded' : ''}" data-local-group="${assembly.id}" title="局部展开或收拢该总成（邻近飞船自动平滑让位）">
          ${isLocallyExploded ? '收拢' : '局部展开'}
        </button>
      `;

      headerEl.querySelector('.group-toggle-btn')!.addEventListener('click', () => {
        if (this.openGroups.has(assembly.id)) this.openGroups.delete(assembly.id);
        else this.openGroups.add(assembly.id);
        this.renderDirectoryTree(state);
      });

      headerEl.querySelector('.group-local-exp-btn')!.addEventListener('click', (e) => {
        e.stopPropagation();
        this.callbacks.onToggleLocalAssembly(assembly.id);
      });

      groupEl.appendChild(headerEl);

      if (isExpandedGroup) {
        const listEl = document.createElement('div');
        listEl.className = 'tree-items';

        for (const p of groupParts) {
          const isSelected = state.selectedId === p.spec.id;
          const isIsolated = state.isolatedId === p.spec.id;
          const isHidden = state.userHiddenIds.has(p.spec.id);

          const row = document.createElement('div');
          row.className = `tree-item ${isSelected ? 'is-selected' : ''} ${isHidden ? 'is-hidden' : ''}`;
          row.dataset.partId = p.spec.id;

          row.innerHTML = `
            <button type="button" class="item-main-btn">
              <span class="agency-dot" style="background:${getAgencyColor(p.spec.agency)}"></span>
              <span class="item-label">
                <strong>${p.spec.nameZh}</strong>
                <small>${p.spec.code}${p.spec.rotationOnly ? ' · 轮换态' : ''}</small>
              </span>
            </button>
            <div class="item-actions">
              <button type="button" class="mini-action-btn ${isIsolated ? 'is-active' : ''}" data-act="isolate" title="单件孤立查看">孤</button>
              <button type="button" class="mini-action-btn ${isHidden ? 'is-muted' : ''}" data-act="vis" title="${isHidden ? '显示此件' : '隐藏此件'}">${isHidden ? '隐' : '显'}</button>
            </div>
          `;

          row.querySelector('.item-main-btn')!.addEventListener('click', () => {
            this.callbacks.onSelectPart(p.spec.id, true);
          });
          row.querySelector('[data-act="isolate"]')!.addEventListener('click', (e) => {
            e.stopPropagation();
            this.callbacks.onToggleIsolatePart(p.spec.id);
          });
          row.querySelector('[data-act="vis"]')!.addEventListener('click', (e) => {
            e.stopPropagation();
            this.callbacks.onTogglePartVisibility(p.spec.id);
          });

          listEl.appendChild(row);
        }

        groupEl.appendChild(listEl);
      }

      container.appendChild(groupEl);
    }
  }

  private renderDossierPanel(state: HudStateSnapshot): void {
    const container = document.getElementById('dossier-content')!;
    const part =
      this.parts.find((p) => p.spec.id === state.selectedId) ??
      this.parts.find((p) => p.spec.id === 'usos_destiny')!;

    const assembly = ASSEMBLY_MAP.get(part.spec.assemblyId)!;
    const isIsolated = state.isolatedId === part.spec.id;
    const isHidden = state.userHiddenIds.has(part.spec.id);
    const isLocalExpanded = state.localExpanded[part.spec.assemblyId];

    container.innerHTML = `
      <div class="dossier-hero">
        <div class="dossier-badge-row">
          ${renderAgencyBadgeSvg(part.spec.agency)}
          <div class="dossier-title-block">
            <div class="dossier-code-line">
              <span class="code-tag">${part.spec.code}</span>
              <span class="year-tag">${part.spec.launchYear}</span>
            </div>
            <h3>${part.spec.nameZh}</h3>
            <p class="en-sub">${part.spec.nameEn}</p>
          </div>
        </div>
        <div class="dossier-agency-bar">
          <span>${part.spec.agencyLabelZh}</span>
          <span class="assembly-chip" style="border-color:${assembly.accentColor}55; color:${assembly.accentColor}">${assembly.shortNameZh}</span>
        </div>
      </div>

      <div class="dossier-metrics">
        <div class="metric-card">
          <label>官方米制尺寸</label>
          <strong>${part.spec.dimensions}</strong>
        </div>
        <div class="metric-card">
          <label>在轨 / 干重质量</label>
          <strong>${part.spec.mass}</strong>
        </div>
        <div class="metric-card metric-wide">
          <label>${part.spec.volumeOrPowerLabel}</label>
          <strong>${part.spec.volumeOrPower}</strong>
        </div>
      </div>

      <div class="dossier-section">
        <h4>核心功能与结构科普</h4>
        <p class="dossier-summary">${part.spec.summaryZh}</p>
      </div>

      <div class="dossier-section">
        <h4>关键工程亮点</h4>
        <ul class="dossier-highlights">
          ${part.spec.highlightsZh.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>

      <div class="dossier-actions">
        <button type="button" class="act-btn ${isIsolated ? 'is-primary' : ''}" id="dossier-btn-isolate">
          ${isIsolated ? '退出独立隔离 (Esc)' : '独立隔离查看 (Esc)'}
        </button>
        <button type="button" class="act-btn" id="dossier-btn-focus">拉近聚焦</button>
        <button type="button" class="act-btn ${isLocalExpanded ? 'is-amber' : ''}" id="dossier-btn-local">
          ${isLocalExpanded ? '收拢所属模块' : '局部展开所属模块'}
        </button>
        <button type="button" class="act-btn" id="dossier-btn-vis">
          ${isHidden ? '显示此分件' : '隐藏此分件'}
        </button>
        <button type="button" class="act-btn act-export-part" id="dossier-btn-export">
          导出此件 .GLB
        </button>
      </div>
    `;

    document.getElementById('dossier-btn-isolate')!.addEventListener('click', () =>
      this.callbacks.onToggleIsolatePart(part.spec.id)
    );
    document.getElementById('dossier-btn-focus')!.addEventListener('click', () =>
      this.callbacks.onFocusPart(part.spec.id)
    );
    document.getElementById('dossier-btn-local')!.addEventListener('click', () =>
      this.callbacks.onToggleLocalAssembly(part.spec.assemblyId)
    );
    document.getElementById('dossier-btn-vis')!.addEventListener('click', () =>
      this.callbacks.onTogglePartVisibility(part.spec.id)
    );
    document.getElementById('dossier-btn-export')!.addEventListener('click', () => {
      void this.callbacks.onExportPartGlb(part.spec.id);
    });
  }
}
