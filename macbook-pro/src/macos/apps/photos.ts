import { AppInstance } from './finder';
import { osStore } from '../osStore';
import { soundEngine } from '../../audio/soundEngine';

export function createPhotosApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-photos';

  let viewingIndex: number | null = null;
  let expanded = false;

  const render = () => {
    const photos = osStore.photos;
    if (viewingIndex !== null && (viewingIndex < 0 || viewingIndex >= photos.length)) {
      viewingIndex = null;
    }

    if (viewingIndex !== null) {
      const item = photos[viewingIndex];
      el.innerHTML = `
        <div class="photos-viewer ${expanded ? 'expanded' : ''}">
          <header class="photos-bar">
            <button class="mac-tool-btn" data-act="back">◀ 图库</button>
            <div class="photos-title-meta">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.subtitle)} · ${escapeHtml(item.resolution)}</span>
            </div>
            <div class="photos-bar-right">
              <button class="mac-tool-btn" data-act="prev">← 上一张</button>
              <button class="mac-tool-btn" data-act="next">下一张 →</button>
              <button class="mac-tool-btn" data-act="expand">${expanded ? '退出全屏视图' : '铺满查看'}</button>
            </div>
          </header>
          <div class="photos-stage">
            <img src="${item.dataUrl}" alt="${escapeHtml(item.title)}" />
          </div>
          <footer class="photos-strip">
            ${photos
              .map(
                (p, idx) => `
              <button class="photos-thumb-mini ${idx === viewingIndex ? 'active' : ''}" data-open="${idx}">
                <img src="${p.dataUrl}" alt="${escapeHtml(p.title)}" />
              </button>`
              )
              .join('')}
          </footer>
        </div>
      `;

      el.querySelector('[data-act="back"]')?.addEventListener('click', () => {
        viewingIndex = null;
        expanded = false;
        render();
      });
      el.querySelector('[data-act="prev"]')?.addEventListener('click', () => {
        viewingIndex = (viewingIndex! - 1 + photos.length) % photos.length;
        render();
      });
      el.querySelector('[data-act="next"]')?.addEventListener('click', () => {
        viewingIndex = (viewingIndex! + 1) % photos.length;
        render();
      });
      el.querySelector('[data-act="expand"]')?.addEventListener('click', () => {
        expanded = !expanded;
        render();
      });
      el.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) => {
        b.addEventListener('click', () => {
          viewingIndex = Number(b.dataset.open);
          render();
        });
      });
      return;
    }

    el.innerHTML = `
      <header class="photos-bar">
        <div class="photos-title-meta">
          <strong>所有照片</strong>
          <span>${photos.length} 张 P3 样张与导入照片</span>
        </div>
        <div class="photos-bar-right">
          <label class="mac-tool-btn primary" style="cursor:pointer;">
            + 导入本地图片
            <input type="file" accept="image/*" data-act="import" hidden />
          </label>
        </div>
      </header>
      <div class="photos-grid">
        ${photos
          .map(
            (p, idx) => `
          <button class="photos-card" data-open="${idx}">
            <div class="photos-card-img"><img src="${p.dataUrl}" alt="${escapeHtml(p.title)}" /></div>
            <div class="photos-card-info">
              <div class="photos-card-title">${escapeHtml(p.title)}</div>
              <div class="photos-card-sub">${escapeHtml(p.date)}</div>
            </div>
          </button>`
          )
          .join('')}
      </div>
    `;

    el.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) => {
      b.addEventListener('click', () => {
        viewingIndex = Number(b.dataset.open);
        soundEngine.playTrackpadClick();
        render();
      });
    });

    el.querySelector<HTMLInputElement>('[data-act="import"]')?.addEventListener('change', (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        osStore.addImportedPhoto(file.name.replace(/\.[^.]+$/, ''), String(reader.result));
        viewingIndex = osStore.photos.length - 1;
        soundEngine.playSystemAlert();
        render();
      };
      reader.readAsDataURL(file);
    });
  };

  render();

  return {
    element: el,
    refresh: render,
    onKeyDown: (e: KeyboardEvent) => {
      if (viewingIndex === null) return false;
      const len = osStore.photos.length;
      if (e.key === 'ArrowRight') {
        viewingIndex = (viewingIndex + 1) % len;
        render();
        return true;
      }
      if (e.key === 'ArrowLeft') {
        viewingIndex = (viewingIndex - 1 + len) % len;
        render();
        return true;
      }
      if (e.key === 'Escape') {
        viewingIndex = null;
        expanded = false;
        render();
        return true;
      }
      return false;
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
