import { VfsNode } from './types';
import { loadJSON, removeKey, saveJSON, STORAGE_KEYS } from '../state/storage';

const NOW = Date.now();

function createDefaultVfs(): VfsNode[] {
  return [
    { id: 'root', name: 'Macintosh HD', type: 'folder', parentId: null, createdAt: NOW, updatedAt: NOW },
    { id: 'users', name: 'Users', type: 'folder', parentId: 'root', createdAt: NOW, updatedAt: NOW },
    { id: 'home', name: 'creator', type: 'folder', parentId: 'users', createdAt: NOW, updatedAt: NOW },
    { id: 'desktop', name: 'Desktop', type: 'folder', parentId: 'home', createdAt: NOW, updatedAt: NOW },
    { id: 'documents', name: 'Documents', type: 'folder', parentId: 'home', createdAt: NOW, updatedAt: NOW },
    { id: 'downloads', name: 'Downloads', type: 'folder', parentId: 'home', createdAt: NOW, updatedAt: NOW },
    { id: 'pictures', name: 'Pictures', type: 'folder', parentId: 'home', createdAt: NOW, updatedAt: NOW },
    { id: 'projects', name: 'M4Pro_Studio', type: 'folder', parentId: 'desktop', createdAt: NOW, updatedAt: NOW },
    {
      id: 'readme-desktop',
      name: '欢迎体验 MacBook Pro.txt',
      type: 'file',
      parentId: 'desktop',
      mime: 'text/plain',
      content:
        '欢迎来到 MAC//PRO · 性能之境\n\n目标机型：Apple MacBook Pro 16 英寸 (2024 年款 · M4 Pro)\n系统体验：macOS Sequoia 网页轻量模拟环境\n\n你可以尝试：\n1. 在 Finder 中新建文件夹、创建文稿或拖入回收站\n2. 打开终端输入 ls / cd / mkdir / touch / cat / neofetch 与此文件系统实时联动\n3. 在系统设置中调节屏幕亮度、键盘背光或切换壁纸，三维 MacBook Pro 将同步响应\n4. 使用真实键盘打字，观察三维妙控键盘键帽按压动画',
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'specs-doc',
      name: 'M4_Pro_技术规格摘要.md',
      type: 'file',
      parentId: 'documents',
      mime: 'text/markdown',
      content:
        '# MacBook Pro (16-inch, 2024) · M4 Pro\n\n- 监管型号：A3403 (Mac16,7)\n- 芯片：14 核 CPU (10P + 4E) / 20 核 GPU / 16 核神经网络引擎\n- 内存带宽：273 GB/s\n- 屏幕：16.2 英寸 Liquid Retina XDR (3456 × 2234, 254 ppi, 120Hz ProMotion)\n- 扩展接口：3× Thunderbolt 5 (最高 120Gb/s)、MagSafe 3、HDMI、SDXC、3.5mm\n- 尺寸：355.7 × 248.1 × 16.8 mm · 重量：2.14 kg',
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'workflow-note',
      name: '后期剪辑清单.txt',
      type: 'file',
      parentId: 'projects',
      mime: 'text/plain',
      content:
        'ProRes 422 HQ 剪辑工程清单\n- 素材导入：SDXC 卡槽直读 RAW 序列\n- 色彩空间：Display P3 / XDR 参考模式\n- 外接监视器：Thunderbolt 5 输出 6K @ 60Hz\n- 导出状态：待渲染',
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'sample-script',
      name: 'render_check.sh',
      type: 'file',
      parentId: 'downloads',
      mime: 'text/plain',
      content:
        '#!/bin/zsh\necho "Apple M4 Pro · 14-Core CPU · 20-Core GPU"\necho "Virtual sandbox filesystem active."\n',
      createdAt: NOW,
      updatedAt: NOW,
    },
  ];
}

export class VirtualFileSystem {
  private nodes: VfsNode[];
  private listeners = new Set<() => void>();

  constructor() {
    const saved = loadJSON<VfsNode[] | null>(STORAGE_KEYS.MACOS_VFS, null);
    this.nodes = Array.isArray(saved) && saved.length >= 6 ? saved : createDefaultVfs();
  }

  subscribe(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private commit(): void {
    saveJSON(STORAGE_KEYS.MACOS_VFS, this.nodes);
    this.listeners.forEach((l) => l());
  }

  getNode(id: string): VfsNode | undefined {
    return this.nodes.find((n) => n.id === id);
  }

  getChildren(parentId: string, includeTrashed = false): VfsNode[] {
    return this.nodes
      .filter((n) => n.parentId === parentId && (includeTrashed || !n.trashed))
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.name.localeCompare(b.name, 'zh-CN');
      });
  }

  getTrash(): VfsNode[] {
    return this.nodes
      .filter((n) => n.trashed)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  searchAll(query: string): VfsNode[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return this.nodes.filter(
      (n) => !n.trashed && n.parentId !== null && n.name.toLowerCase().includes(q)
    );
  }

  getPath(nodeId: string): string {
    const parts: string[] = [];
    let cur = this.getNode(nodeId);
    let guard = 0;
    while (cur && guard++ < 20) {
      if (cur.id === 'root') break;
      parts.unshift(cur.name);
      cur = cur.parentId ? this.getNode(cur.parentId) : undefined;
    }
    return '/' + parts.join('/');
  }

  resolvePath(cwdId: string, inputPath: string): VfsNode | null {
    const trimmed = inputPath.trim();
    if (!trimmed || trimmed === '.') return this.getNode(cwdId) ?? null;
    if (trimmed === '~') return this.getNode('home') ?? null;
    if (trimmed === '/') return this.getNode('root') ?? null;

    let current: VfsNode | undefined;
    let remaining = trimmed;
    if (remaining.startsWith('~/')) {
      current = this.getNode('home');
      remaining = remaining.slice(2);
    } else if (remaining.startsWith('/')) {
      current = this.getNode('root');
      remaining = remaining.slice(1);
    } else {
      current = this.getNode(cwdId);
    }

    const segments = remaining.split('/').filter(Boolean);
    for (const seg of segments) {
      if (!current) return null;
      if (seg === '.') continue;
      if (seg === '..') {
        current = current.parentId ? this.getNode(current.parentId) : current;
        continue;
      }
      const child = this.nodes.find(
        (n) => n.parentId === current!.id && !n.trashed && n.name === seg
      );
      if (!child) return null;
      current = child;
    }
    return current ?? null;
  }

  private uniqueName(parentId: string, desired: string): string {
    const siblings = new Set(this.getChildren(parentId).map((n) => n.name));
    if (!siblings.has(desired)) return desired;
    const dot = desired.lastIndexOf('.');
    const stem = dot > 0 ? desired.slice(0, dot) : desired;
    const ext = dot > 0 ? desired.slice(dot) : '';
    let idx = 2;
    while (siblings.has(`${stem} ${idx}${ext}`)) idx++;
    return `${stem} ${idx}${ext}`;
  }

  createFolder(parentId: string, name = '未命名文件夹'): VfsNode {
    const now = Date.now();
    const node: VfsNode = {
      id: `dir_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name: this.uniqueName(parentId, name.trim() || '未命名文件夹'),
      type: 'folder',
      parentId,
      createdAt: now,
      updatedAt: now,
    };
    this.nodes.push(node);
    this.commit();
    return node;
  }

  createFile(
    parentId: string,
    name: string,
    content = '',
    mime = 'text/plain',
    imageDataUrl?: string
  ): VfsNode {
    const now = Date.now();
    const existing = this.nodes.find(
      (n) => n.parentId === parentId && !n.trashed && n.type === 'file' && n.name === name
    );
    if (existing) {
      existing.content = content;
      existing.updatedAt = now;
      if (imageDataUrl) existing.imageDataUrl = imageDataUrl;
      this.commit();
      return existing;
    }
    const node: VfsNode = {
      id: `file_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name: this.uniqueName(parentId, name.trim() || '新建文稿.txt'),
      type: 'file',
      parentId,
      content,
      mime,
      imageDataUrl,
      createdAt: now,
      updatedAt: now,
    };
    this.nodes.push(node);
    this.commit();
    return node;
  }

  updateFileContent(id: string, content: string): void {
    const node = this.getNode(id);
    if (!node || node.type !== 'file') return;
    node.content = content;
    node.updatedAt = Date.now();
    this.commit();
  }

  rename(id: string, newName: string): boolean {
    const trimmed = newName.trim();
    if (!trimmed) return false;
    const protectedIds = new Set(['root', 'users', 'home', 'desktop', 'documents', 'downloads', 'pictures']);
    if (protectedIds.has(id)) return false;
    const node = this.getNode(id);
    if (!node || !node.parentId) return false;
    node.name = trimmed;
    node.updatedAt = Date.now();
    this.commit();
    return true;
  }

  moveToTrash(id: string): boolean {
    const protectedIds = new Set(['root', 'users', 'home', 'desktop', 'documents', 'downloads', 'pictures']);
    if (protectedIds.has(id)) return false;
    const node = this.getNode(id);
    if (!node) return false;
    node.trashed = true;
    node.originalParentId = node.parentId;
    node.updatedAt = Date.now();
    this.commit();
    return true;
  }

  restoreFromTrash(id: string): void {
    const node = this.getNode(id);
    if (!node || !node.trashed) return;
    node.trashed = false;
    node.parentId = node.originalParentId ?? 'desktop';
    node.updatedAt = Date.now();
    this.commit();
  }

  emptyTrash(): void {
    const trashedIds = new Set(this.nodes.filter((n) => n.trashed).map((n) => n.id));
    // Also remove descendants of trashed folders
    let grew = true;
    while (grew) {
      grew = false;
      for (const n of this.nodes) {
        if (!trashedIds.has(n.id) && n.parentId && trashedIds.has(n.parentId)) {
          trashedIds.add(n.id);
          grew = true;
        }
      }
    }
    this.nodes = this.nodes.filter((n) => !trashedIds.has(n.id));
    this.commit();
  }

  resetToDefaults(): void {
    removeKey(STORAGE_KEYS.MACOS_VFS);
    this.nodes = createDefaultVfs();
    this.commit();
  }
}

export const vfs = new VirtualFileSystem();
