import { vfs } from '../vfs';
import { osStore } from '../osStore';
import { VfsNode } from '../types';
import { soundEngine } from '../../audio/soundEngine';

export interface AppInstance {
  element: HTMLElement;
  refresh: () => void;
  onKeyDown?: (e: KeyboardEvent) => boolean;
  onNewAction?: () => void;
  dispose?: () => void;
}

const SIDEBAR_ITEMS: { id: string; label: string; icon: string }[] = [
  { id: 'desktop', label: '桌面', icon: '🖥️' },
  { id: 'documents', label: '文稿', icon: '📄' },
  { id: 'downloads', label: '下载', icon: '⬇️' },
  { id: 'pictures', label: '图片', icon: '🖼️' },
  { id: 'home', label: '主目录', icon: '🏠' },
  { id: 'trash', label: '废纸篓', icon: '🗑️' },
];

export function createFinderApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-finder';

  let selectedId: string | null = null;
  let editingFileId: string | null = null;
  let searchQuery = '';

  const openFolder = (folderId: string) => {
    osStore.finderFolderId = folderId;
    selectedId = null;
    editingFileId = null;
    render();
  };

  const renderFileIconSvg = (node: VfsNode): string => {
    if (node.type === 'folder') {
      return `<svg viewBox="0 0 64 52" class="finder-svg-icon"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69c4ff"/><stop offset="100%" stop-color="#2c8ae8"/></linearGradient></defs><path d="M4 10c0-3 2.5-5.5 5.5-5.5h14l4.5 5H54.5c3 0 5.5 2.5 5.5 5.5v27c0 3-2.5 5.5-5.5 5.5h-45C6.5 47.5 4 45 4 42V10z" fill="url(#fg)"/><rect x="4" y="15" width="56" height="32.5" rx="5.5" fill="rgba(255,255,255,0.12)"/></svg>`;
    }
    if (node.imageDataUrl) {
      return `<img class="finder-img-thumb" src="${node.imageDataUrl}" alt="${escapeHtml(node.name)}" />`;
    }
    return `<svg viewBox="0 0 52 64" class="finder-svg-icon"><path d="M8 4h24l12 12v42a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#f3f6fa" stroke="#c5ccd6" stroke-width="1.5"/><path d="M32 4v12h12" fill="#dde3ec"/><line x1="12" y1="26" x2="38" y2="26" stroke="#9aa4b2" stroke-width="2.5" stroke-linecap="round"/><line x1="12" y1="35" x2="36" y2="35" stroke="#b0b8c5" stroke-width="2.5" stroke-linecap="round"/><line x1="12" y1="44" x2="30" y2="44" stroke="#b0b8c5" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  };

  const render = () => {
    const folderId = osStore.finderFolderId;
    const isTrash = folderId === 'trash';
    const items = isTrash
      ? vfs.getTrash()
      : searchQuery.trim()
      ? vfs.searchAll(searchQuery)
      : vfs.getChildren(folderId);

    const selectedNode = selectedId ? vfs.getNode(selectedId) : null;
    const currentFolderNode = !isTrash ? vfs.getNode(folderId) : null;
    const folderTitle = isTrash
      ? '废纸篓'
      : SIDEBAR_ITEMS.find((s) => s.id === folderId)?.label ?? currentFolderNode?.name ?? '访达';

    el.innerHTML = `
      <aside class="finder-sidebar">
        <div class="finder-sidebar-group">个人收藏</div>
        ${SIDEBAR_ITEMS.map(
          (item) => `
          <button class="finder-side-btn ${folderId === item.id ? 'active' : ''}" data-folder="${item.id}">
            <span class="finder-side-ico">${item.icon}</span>
            <span>${item.label}</span>
          </button>`
        ).join('')}
        <div class="finder-sidebar-group" style="margin-top:14px;">位置</div>
        <button class="finder-side-btn ${folderId === 'root' ? 'active' : ''}" data-folder="root">
          <span class="finder-side-ico">💾</span>
          <span>Macintosh HD</span>
        </button>
      </aside>

      <section class="finder-main">
        <header class="finder-toolbar">
          <div class="finder-toolbar-left">
            <button class="mac-tool-btn" data-action="up" title="上级目录" ${isTrash || !currentFolderNode?.parentId ? 'disabled' : ''}>◀</button>
            <span class="finder-path-title">${escapeHtml(folderTitle)}</span>
          </div>
          <div class="finder-toolbar-actions">
            <div class="finder-view-seg">
              <button class="${osStore.finderViewMode === 'icons' ? 'active' : ''}" data-view="icons" title="图标视图">▦</button>
              <button class="${osStore.finderViewMode === 'list' ? 'active' : ''}" data-view="list" title="列表视图">☰</button>
            </div>
            ${
              isTrash
                ? `<button class="mac-tool-btn danger" data-action="empty-trash" ${items.length === 0 ? 'disabled' : ''}>清倒废纸篓</button>`
                : `
                <button class="mac-tool-btn" data-action="new-folder">+ 文件夹</button>
                <button class="mac-tool-btn" data-action="new-file">+ 文稿</button>
                <label class="mac-tool-btn" style="cursor:pointer;">导入本地<input type="file" data-action="import-file" hidden /></label>
                `
            }
            <input class="finder-search" type="search" placeholder="搜索" value="${escapeHtml(searchQuery)}" />
          </div>
        </header>

        <div class="finder-workspace">
          <div class="finder-items ${osStore.finderViewMode === 'list' ? 'list-mode' : 'icon-mode'}">
            ${
              items.length === 0
                ? `<div class="finder-empty">${isTrash ? '废纸篓为空' : '此文件夹为空'}</div>`
                : items
                    .map((n) => {
                      const active = n.id === selectedId ? 'selected' : '';
                      const dateStr = new Date(n.updatedAt).toLocaleString('zh-CN', {
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      });
                      const kind = n.type === 'folder' ? '文件夹' : n.imageDataUrl ? '图像' : '文本文稿';
                      return `
                        <div class="finder-item ${active}" data-id="${n.id}" data-type="${n.type}">
                          <div class="finder-item-icon">${renderFileIconSvg(n)}</div>
                          <div class="finder-item-name">${escapeHtml(n.name)}</div>
                          ${
                            osStore.finderViewMode === 'list'
                              ? `<div class="finder-item-meta">${kind}</div><div class="finder-item-meta">${dateStr}</div>`
                              : ''
                          }
                        </div>
                      `;
                    })
                    .join('')
            }
          </div>

          <aside class="finder-preview ${selectedNode ? 'has-item' : ''}">
            ${
              selectedNode
                ? `
                <div class="finder-preview-head">
                  <div class="finder-preview-title">${escapeHtml(selectedNode.name)}</div>
                  <div class="finder-preview-sub">${selectedNode.type === 'folder' ? '文件夹' : '虚拟沙箱文件'} · ${vfs.getPath(selectedNode.id)}</div>
                </div>
                <div class="finder-preview-body">
                  ${
                    selectedNode.imageDataUrl
                      ? `<img class="finder-preview-img" src="${selectedNode.imageDataUrl}" alt="${escapeHtml(selectedNode.name)}" />`
                      : selectedNode.type === 'file'
                      ? editingFileId === selectedNode.id
                        ? `<textarea class="finder-editor" data-edit-id="${selectedNode.id}">${escapeHtml(selectedNode.content ?? '')}</textarea>`
                        : `<pre class="finder-text-preview">${escapeHtml(selectedNode.content || '（空文稿）')}</pre>`
                      : `<div class="finder-folder-summary">包含 ${vfs.getChildren(selectedNode.id).length} 个项目 · 双击打开</div>`
                  }
                </div>
                <div class="finder-preview-actions">
                  ${
                    isTrash
                      ? `<button class="mac-tool-btn primary" data-action="restore">放回原处</button>`
                      : `
                      ${
                        selectedNode.type === 'file' && !selectedNode.imageDataUrl
                          ? `<button class="mac-tool-btn" data-action="toggle-edit">${editingFileId === selectedNode.id ? '完成保存' : '编辑内容'}</button>`
                          : ''
                      }
                      <button class="mac-tool-btn" data-action="rename">重命名</button>
                      <button class="mac-tool-btn danger" data-action="trash">移到废纸篓</button>
                      `
                  }
                </div>
              `
                : `<div class="finder-preview-empty">选中任意项目以预览或编辑</div>`
            }
          </aside>
        </div>

        <footer class="finder-statusbar">
          <span>${items.length} 个项目</span>
          <span>路径：${isTrash ? '/.Trash' : vfs.getPath(folderId)}</span>
        </footer>
      </section>
    `;

    // Wire events
    el.querySelectorAll<HTMLButtonElement>('[data-folder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchQuery = '';
        openFolder(btn.dataset.folder!);
      });
    });

    el.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        osStore.finderViewMode = btn.dataset.view as 'icons' | 'list';
        render();
      });
    });

    el.querySelector<HTMLInputElement>('.finder-search')?.addEventListener('input', (e) => {
      searchQuery = (e.target as HTMLInputElement).value;
      render();
    });

    el.querySelector('[data-action="up"]')?.addEventListener('click', () => {
      if (currentFolderNode?.parentId) openFolder(currentFolderNode.parentId);
    });

    el.querySelector('[data-action="new-folder"]')?.addEventListener('click', () => {
      if (isTrash) return;
      const created = vfs.createFolder(folderId, '未命名文件夹');
      selectedId = created.id;
      soundEngine.playTrackpadClick();
      render();
    });

    el.querySelector('[data-action="new-file"]')?.addEventListener('click', () => {
      if (isTrash) return;
      const created = vfs.createFile(folderId, '新建文稿.txt', '在 macOS 模拟环境中创建的沙箱文稿。\n');
      selectedId = created.id;
      editingFileId = created.id;
      soundEngine.playTrackpadClick();
      render();
    });

    el.querySelector<HTMLInputElement>('[data-action="import-file"]')?.addEventListener('change', (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file || isTrash) return;
      const reader = new FileReader();
      if (file.type.startsWith('image/')) {
        reader.onload = () => {
          const node = vfs.createFile(folderId, file.name, '', file.type, String(reader.result));
          selectedId = node.id;
          render();
        };
        reader.readAsDataURL(file);
      } else {
        reader.onload = () => {
          const node = vfs.createFile(folderId, file.name, String(reader.result).slice(0, 60000), 'text/plain');
          selectedId = node.id;
          render();
        };
        reader.readAsText(file);
      }
    });

    el.querySelector('[data-action="empty-trash"]')?.addEventListener('click', () => {
      vfs.emptyTrash();
      selectedId = null;
      soundEngine.playSystemAlert();
      render();
    });

    el.querySelector('[data-action="restore"]')?.addEventListener('click', () => {
      if (!selectedId) return;
      vfs.restoreFromTrash(selectedId);
      selectedId = null;
      render();
    });

    el.querySelector('[data-action="trash"]')?.addEventListener('click', () => {
      if (!selectedId) return;
      vfs.moveToTrash(selectedId);
      selectedId = null;
      editingFileId = null;
      render();
    });

    el.querySelector('[data-action="rename"]')?.addEventListener('click', () => {
      if (!selectedId) return;
      const node = vfs.getNode(selectedId);
      if (!node) return;
      const next = window.prompt('输入新名称：', node.name);
      if (next && next.trim()) {
        vfs.rename(selectedId, next.trim());
        render();
      }
    });

    el.querySelector('[data-action="toggle-edit"]')?.addEventListener('click', () => {
      if (!selectedId) return;
      if (editingFileId === selectedId) {
        const ta = el.querySelector<HTMLTextAreaElement>('.finder-editor');
        if (ta) vfs.updateFileContent(selectedId, ta.value);
        editingFileId = null;
      } else {
        editingFileId = selectedId;
      }
      render();
    });

    el.querySelector<HTMLTextAreaElement>('.finder-editor')?.addEventListener('input', (e) => {
      if (selectedId) vfs.updateFileContent(selectedId, (e.target as HTMLTextAreaElement).value);
    });

    el.querySelectorAll<HTMLElement>('.finder-item').forEach((row) => {
      row.addEventListener('click', () => {
        selectedId = row.dataset.id!;
        editingFileId = null;
        render();
      });
      row.addEventListener('dblclick', () => {
        const id = row.dataset.id!;
        const node = vfs.getNode(id);
        if (!node) return;
        if (node.type === 'folder' && !isTrash) {
          openFolder(node.id);
        } else if (node.type === 'file' && !node.imageDataUrl) {
          selectedId = node.id;
          editingFileId = node.id;
          render();
        }
      });
    });
  };

  const unsubVfs = vfs.subscribe(render);
  render();

  return {
    element: el,
    refresh: render,
    onNewAction: () => {
      if (osStore.finderFolderId !== 'trash') {
        const created = vfs.createFolder(osStore.finderFolderId, '未命名文件夹');
        selectedId = created.id;
        render();
      }
    },
    dispose: () => unsubVfs(),
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
