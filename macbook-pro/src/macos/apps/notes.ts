import { AppInstance } from './finder';
import { osStore } from '../osStore';
import { soundEngine } from '../../audio/soundEngine';

export function createNotesApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-notes';

  let selectedId: string = osStore.notes[0]?.id ?? '';
  let search = '';
  let saveLabel = '已自动保存';

  const renderListOnly = () => {
    const listWrap = el.querySelector('.notes-list-items');
    if (!listWrap) return;
    const filtered = osStore.notes.filter(
      (n) =>
        !search.trim() ||
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.body.toLowerCase().includes(search.toLowerCase())
    );
    listWrap.innerHTML = filtered
      .map((n) => {
        const dt = new Date(n.updatedAt).toLocaleString('zh-CN', {
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        });
        const snippet = n.body.replace(/\s+/g, ' ').slice(0, 44) || '无附加文本';
        return `
          <button class="notes-item ${n.id === selectedId ? 'active' : ''}" data-note-id="${n.id}">
            <div class="notes-item-title">${escapeHtml(n.title || '无标题备忘录')}</div>
            <div class="notes-item-meta"><span>${dt}</span> · ${escapeHtml(snippet)}</div>
          </button>
        `;
      })
      .join('');

    listWrap.querySelectorAll<HTMLButtonElement>('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.noteId!;
        render();
      });
    });
  };

  const render = () => {
    if (!osStore.notes.some((n) => n.id === selectedId)) {
      selectedId = osStore.notes[0]?.id ?? '';
    }
    const current = osStore.notes.find((n) => n.id === selectedId);
    const updatedStr = current
      ? new Date(current.updatedAt).toLocaleString('zh-CN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '';

    el.innerHTML = `
      <aside class="notes-sidebar">
        <div class="notes-side-top">
          <input class="notes-search" type="search" placeholder="搜索备忘录" value="${escapeHtml(search)}" />
          <button class="mac-tool-btn" data-act="new" title="新建备忘录">＋</button>
        </div>
        <div class="notes-list-items"></div>
      </aside>
      <section class="notes-editor-pane">
        <div class="notes-editor-bar">
          <span class="notes-date">${updatedStr}</span>
          <div class="notes-bar-right">
            <span class="notes-save-badge">${saveLabel}</span>
            <button class="mac-tool-btn danger" data-act="delete" title="删除备忘录">删除</button>
          </div>
        </div>
        ${
          current
            ? `
          <input class="notes-title-input" type="text" value="${escapeHtml(current.title)}" placeholder="标题" />
          <textarea class="notes-body-input" placeholder="开始记录...">${escapeHtml(current.body)}</textarea>
        `
            : `<div class="finder-empty">点击「＋」新建备忘录</div>`
        }
      </section>
    `;

    renderListOnly();

    el.querySelector<HTMLInputElement>('.notes-search')?.addEventListener('input', (e) => {
      search = (e.target as HTMLInputElement).value;
      renderListOnly();
    });

    el.querySelector('[data-act="new"]')?.addEventListener('click', () => {
      const n = osStore.createNote();
      selectedId = n.id;
      soundEngine.playTrackpadClick();
      render();
      el.querySelector<HTMLInputElement>('.notes-title-input')?.focus();
    });

    el.querySelector('[data-act="delete"]')?.addEventListener('click', () => {
      if (!selectedId) return;
      osStore.deleteNote(selectedId);
      selectedId = osStore.notes[0]?.id ?? '';
      soundEngine.playTrackpadClick();
      render();
    });

    const titleInput = el.querySelector<HTMLInputElement>('.notes-title-input');
    const bodyInput = el.querySelector<HTMLTextAreaElement>('.notes-body-input');
    const saveBadge = el.querySelector<HTMLElement>('.notes-save-badge');

    const handleEdit = () => {
      if (!current || !titleInput || !bodyInput) return;
      osStore.updateNote(current.id, titleInput.value, bodyInput.value);
      saveLabel = `已自动保存 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
      if (saveBadge) saveBadge.textContent = saveLabel;
      renderListOnly();
    };

    titleInput?.addEventListener('input', handleEdit);
    bodyInput?.addEventListener('input', handleEdit);
  };

  render();

  return {
    element: el,
    refresh: render,
    onNewAction: () => {
      const n = osStore.createNote();
      selectedId = n.id;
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
