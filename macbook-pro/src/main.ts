import './styles/showcase.css';
import './styles/macos.css';
import { MBP } from './config/geometry';
import { appStore } from './state/store';
import { soundEngine } from './audio/soundEngine';
import { SceneManager } from './scene/sceneManager';
import { MacOSDesktopRoot } from './macos/macosRoot';
import { ShowcaseUI } from './ui/showcaseUI';

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function showFatalFallback(title: string, message: string): void {
  const el = document.getElementById('fatal-error');
  if (!el) return;
  el.classList.remove('hidden');
  el.innerHTML = `
    <div class="fatal-card">
      <div class="fatal-kicker">MAC//PRO · 性能之境</div>
      <h2>${title}</h2>
      <p>${message}</p>
      <button onclick="location.reload()">重新加载页面</button>
    </div>
  `;
}

function bootstrap(): void {
  const stageEl = document.getElementById('stage-container');
  const webglHost = document.getElementById('webgl-layer');
  const cssHost = document.getElementById('css3d-layer');
  const hotspotOverlay = document.getElementById('hotspot-overlay');
  const fullscreenHost = document.getElementById('macos-fullscreen-host');
  const uiOverlay = document.getElementById('ui-overlay');

  if (!stageEl || !webglHost || !cssHost || !hotspotOverlay || !fullscreenHost || !uiOverlay) {
    showFatalFallback('页面容器初始化异常', '未能找到完整的展示画布容器节点，请重新加载。');
    return;
  }

  if (!detectWebGLSupport()) {
    showFatalFallback(
      '当前浏览器环境不支持 WebGL 三维渲染',
      '请确认浏览器已启用硬件加速与 WebGL，或使用最新版 Safari、Chrome、Edge 打开本页面。'
    );
    return;
  }

  try {
    // 1. Create SINGLE unified macOS Sequoia live DOM instance (shared across 3D screen & Fullscreen mode!)
    const macos = new MacOSDesktopRoot();

    // 2. Initialize synchronized Three.js WebGL + CSS3D Scene
    const sceneManager = new SceneManager(stageEl, webglHost, cssHost, macos.element, {
      onMove: (nx, ny) => macos.moveTrackpadCursor(nx, ny),
      onClick: (nx, ny) => macos.clickTrackpadCursor(nx, ny),
      onWheel: (deltaY) => macos.scrollTrackpadCursor(deltaY),
      onLeave: () => macos.hideTrackpadCursor(),
      onTouchIdClick: () => {
        sceneManager.model.keyboard.pulseKey('TouchID');
        macos.handleTouchIdPress();
      },
      onScreenTap: () => {
        appStore.setMode('macos');
        soundEngine.playTrackpadClick();
      },
    });

    // 3. Build Apple Commercial Showcase HUD & Hotspots
    const showcaseUI = new ShowcaseUI(uiOverlay, hotspotOverlay, {
      onSelectCameraPreset: (id) => sceneManager.cameraCtrl.goToPreset(id),
      onTriggerBoot: () => macos.triggerBootSequence(),
      onTouchIdAction: () => {
        sceneManager.model.keyboard.pulseKey('TouchID');
        macos.handleTouchIdPress();
      },
    });
    sceneManager.setHotspotProjector((list) => showcaseUI.updateHotspotProjections(list));

    // 4. Seamless SINGLE-INSTANCE reparenting between 3D CSS3D Screen & Fullscreen macOS Host!
    const fsFrame = document.createElement('div');
    fsFrame.className = 'macos-fs-frame';
    const fsNotch = document.createElement('div');
    fsNotch.className = 'macos-fs-notch';
    fsNotch.innerHTML = `<span class="fs-cam-lens"></span>`;
    const fsStage = document.createElement('div');
    fsStage.className = 'macos-fs-stage';
    fsFrame.append(fsStage, fsNotch);
    fullscreenHost.appendChild(fsFrame);

    const updateFullscreenScale = () => {
      if (appStore.getState().mode !== 'fullscreen') return;
      const pad = window.innerWidth < 720 ? 10 : 28;
      const availW = Math.max(320, window.innerWidth - pad * 2);
      const availH = Math.max(240, window.innerHeight - pad * 2);
      const scale = Math.min(availW / MBP.MACOS_LOGICAL_W, availH / MBP.MACOS_LOGICAL_H);
      fsFrame.style.width = `${Math.round(MBP.MACOS_LOGICAL_W * scale)}px`;
      fsFrame.style.height = `${Math.round(MBP.MACOS_LOGICAL_H * scale)}px`;
      macos.element.style.transform = `scale(${scale})`;
      macos.element.style.transformOrigin = 'top left';
      fsNotch.style.width = `${Math.round(185 * scale)}px`;
      fsNotch.style.height = `${Math.round(32 * scale)}px`;
    };

    appStore.subscribe((state, changed) => {
      if (!changed.has('mode')) return;
      if (state.mode === 'fullscreen') {
        // Move the EXACT live #macos-root DOM node into fullscreen host — zero state loss!
        fullscreenHost.classList.remove('hidden');
        fsStage.appendChild(macos.element);
        updateFullscreenScale();
      } else {
        // Return the EXACT live #macos-root DOM node seamlessly back onto the 3D MacBook Pro screen!
        fullscreenHost.classList.add('hidden');
        macos.element.style.transform = '';
        macos.element.style.transformOrigin = '';
        sceneManager.getCssMountWrapper().appendChild(macos.element);
      }
    });
    window.addEventListener('resize', updateFullscreenScale);

    // 5. Physical Keyboard <-> 3D Magic Keyboard Animation & macOS Shortcut Bridge
    window.addEventListener('keydown', (e) => {
      // Animate matching 3D keycap on the virtual MacBook Pro!
      sceneManager.model.keyboard.pressKey(e.code, true);
      if (e.getModifierState) {
        sceneManager.model.keyboard.setCapsLockLed(e.getModifierState('CapsLock'));
      }
      if (!e.repeat) {
        soundEngine.playKeyTap((Math.random() - 0.5) * 0.8);
      }

      const mode = appStore.getState().mode;
      const activeInsideMac =
        mode === 'fullscreen' ||
        mode === 'macos' ||
        (document.activeElement instanceof HTMLElement &&
          macos.element.contains(document.activeElement));

      // Function keys F1/F2 adjust real 3D screen brightness; F10/F11/F12 adjust volume!
      if (e.code === 'F1') {
        appStore.setScreenBrightness(appStore.getState().screenBrightness - 0.08);
      } else if (e.code === 'F2') {
        appStore.setScreenBrightness(appStore.getState().screenBrightness + 0.08);
      } else if (e.code === 'F10') {
        appStore.setMuted(!appStore.getState().muted);
      } else if (e.code === 'F11') {
        appStore.setVolume(appStore.getState().volume - 0.1);
      } else if (e.code === 'F12') {
        appStore.setVolume(appStore.getState().volume + 0.1);
      }

      if (activeInsideMac) {
        macos.handleKeyDown(e);
      }
    });

    window.addEventListener('keyup', (e) => {
      sceneManager.model.keyboard.pressKey(e.code, false);
      if (e.getModifierState) {
        sceneManager.model.keyboard.setCapsLockLed(e.getModifierState('CapsLock'));
      }
    });

    window.addEventListener('beforeunload', () => {
      sceneManager.dispose();
      macos.dispose();
    });
  } catch (err) {
    console.error('[MAC//PRO] Fatal initialization error:', err);
    showFatalFallback(
      '三维场景初始化失败',
      err instanceof Error ? err.message : '未知渲染错误，请尝试刷新页面或检查浏览器 WebGL 支持。'
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
