import { AppInstance } from './finder';
import { vfs } from '../vfs';
import { appStore } from '../../state/store';
import { FINISH_META, OFFICIAL_SPECS, formatStorage } from '../../config/specs';

interface TermLine {
  type: 'cmd' | 'out' | 'err' | 'sys';
  text: string;
}

export function createTerminalApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-terminal';

  let cwdId = 'home';
  const history: string[] = [];
  let histIdx = 0;

  const lines: TermLine[] = [
    {
      type: 'sys',
      text: `Last login: ${new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })} on ttys000`,
    },
    {
      type: 'sys',
      text: 'MAC//PRO 沙箱终端（与模拟 Finder 虚拟文件系统实时联动，不执行宿主机命令）· 输入 help 查看命令',
    },
  ];

  const promptPath = () => {
    const p = vfs.getPath(cwdId);
    if (p === '/Users/creator') return '~';
    if (p.startsWith('/Users/creator/')) return '~/' + p.slice('/Users/creator/'.length);
    return p;
  };

  const pushLine = (type: TermLine['type'], text: string) => {
    lines.push({ type, text });
    if (lines.length > 260) lines.splice(0, lines.length - 260);
  };

  const buildTree = (folderId: string, prefix = ''): string[] => {
    const kids = vfs.getChildren(folderId);
    const out: string[] = [];
    kids.forEach((child, idx) => {
      const isLast = idx === kids.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      out.push(`${prefix}${connector}${child.name}${child.type === 'folder' ? '/' : ''}`);
      if (child.type === 'folder') {
        out.push(...buildTree(child.id, prefix + (isLast ? '    ' : '│   ')));
      }
    });
    return out;
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    pushLine('cmd', `creator@MacBook-Pro ${promptPath()} % ${trimmed}`);
    if (!trimmed) {
      render();
      return;
    }
    history.push(trimmed);
    histIdx = history.length;

    // Support basic output redirection: echo "hello" > file.txt
    const redirMatch = trimmed.match(/^echo\s+([\s\S]+?)\s*>\s*([^\s]+)$/);
    if (redirMatch) {
      const textVal = redirMatch[1].replace(/^["']|["']$/g, '');
      const targetName = redirMatch[2];
      vfs.createFile(cwdId, targetName, textVal + '\n');
      pushLine('out', `已写入虚拟文件：${targetName}`);
      render();
      return;
    }

    // Tokenize respecting quotes
    const tokens = (trimmed.match(/"[^"]*"|'[^']*'|[^\s]+/g) ?? []).map((t) =>
      t.replace(/^["']|["']$/g, '')
    );
    const cmd = tokens[0];
    const args = tokens.slice(1);

    switch (cmd) {
      case 'help':
        pushLine(
          'out',
          [
            '可用沙箱命令：',
            '  help               显示帮助列表',
            '  clear              清空终端屏幕',
            '  ls [-l] [path]     列出目录内容',
            '  pwd                显示当前路径',
            '  cd [path]          切换目录（支持 ~, .., /）',
            '  mkdir <name>       在当前目录创建文件夹（同步至 Finder）',
            '  touch <name>       创建空文本文件（同步至 Finder）',
            '  cat <file>         读取文本文件内容',
            '  echo <text> [> f]  输出文本或重定向写入文件',
            '  rm <name>          将文件/文件夹移入模拟废纸篓',
            '  tree               以树形结构列出当前目录',
            '  date               显示当前日期时间',
            '  whoami             显示当前模拟用户名',
            '  uname [-a]         显示系统内核标识（模拟）',
            '  neofetch           查看 MacBook Pro 16" M4 Pro 硬件摘要',
          ].join('\n')
        );
        break;
      case 'clear':
        lines.length = 0;
        break;
      case 'pwd':
        pushLine('out', vfs.getPath(cwdId));
        break;
      case 'whoami':
        pushLine('out', 'creator');
        break;
      case 'date':
        pushLine('out', new Date().toString());
        break;
      case 'uname':
        pushLine(
          'out',
          args.includes('-a')
            ? 'Darwin MacBook-Pro.local 24.1.0 Darwin Kernel Version 24.1.0 (Simulated Sandbox) arm64'
            : 'Darwin'
        );
        break;
      case 'echo':
        pushLine('out', args.join(' '));
        break;
      case 'ls': {
        const longFmt = args.some((a) => a.startsWith('-') && a.includes('l'));
        const pathArg = args.find((a) => !a.startsWith('-'));
        const target = pathArg ? vfs.resolvePath(cwdId, pathArg) : vfs.getNode(cwdId);
        if (!target) {
          pushLine('err', `ls: ${pathArg}: No such file or directory`);
        } else if (target.type === 'file') {
          pushLine('out', target.name);
        } else {
          const kids = vfs.getChildren(target.id);
          if (kids.length === 0) {
            pushLine('out', '(empty)');
          } else if (longFmt) {
            pushLine(
              'out',
              kids
                .map((k) => {
                  const perm = k.type === 'folder' ? 'drwxr-xr-x' : '-rw-r--r--';
                  const sz = k.type === 'folder' ? '128' : String((k.content ?? '').length);
                  return `${perm}  1 creator  staff  ${sz.padStart(5, ' ')}  ${k.name}${k.type === 'folder' ? '/' : ''}`;
                })
                .join('\n')
            );
          } else {
            pushLine(
              'out',
              kids.map((k) => (k.type === 'folder' ? `${k.name}/` : k.name)).join('   ')
            );
          }
        }
        break;
      }
      case 'cd': {
        const dest = args[0] ?? '~';
        const node = vfs.resolvePath(cwdId, dest);
        if (!node) {
          pushLine('err', `cd: no such file or directory: ${dest}`);
        } else if (node.type !== 'folder') {
          pushLine('err', `cd: not a directory: ${dest}`);
        } else {
          cwdId = node.id;
        }
        break;
      }
      case 'mkdir': {
        if (!args[0]) {
          pushLine('err', 'usage: mkdir <directory_name>');
        } else {
          const created = vfs.createFolder(cwdId, args[0]);
          pushLine('out', `created directory '${created.name}'`);
        }
        break;
      }
      case 'touch': {
        if (!args[0]) {
          pushLine('err', 'usage: touch <file_name>');
        } else {
          const created = vfs.createFile(cwdId, args[0], '');
          pushLine('out', `touched '${created.name}'`);
        }
        break;
      }
      case 'cat': {
        if (!args[0]) {
          pushLine('err', 'usage: cat <file>');
        } else {
          const node = vfs.resolvePath(cwdId, args[0]);
          if (!node) pushLine('err', `cat: ${args[0]}: No such file or directory`);
          else if (node.type === 'folder') pushLine('err', `cat: ${args[0]}: Is a directory`);
          else pushLine('out', node.content || '');
        }
        break;
      }
      case 'rm': {
        const targetArg = args.find((a) => !a.startsWith('-'));
        if (!targetArg) {
          pushLine('err', 'usage: rm <file_or_folder>');
        } else {
          const node = vfs.resolvePath(cwdId, targetArg);
          if (!node) pushLine('err', `rm: ${targetArg}: No such file or directory`);
          else if (!vfs.moveToTrash(node.id)) pushLine('err', `rm: cannot remove system directory '${targetArg}'`);
          else pushLine('out', `moved '${node.name}' to Trash`);
        }
        break;
      }
      case 'tree': {
        const cur = vfs.getNode(cwdId);
        pushLine('out', [cur?.name ?? '/', ...buildTree(cwdId)].join('\n'));
        break;
      }
      case 'neofetch': {
        const cfg = appStore.getState().config;
        pushLine(
          'out',
          [
            `       .:'        creator@MacBook-Pro`,
            `   __ :'__        -------------------`,
            `.'\`__\`-'__\`\`.     OS: ${OFFICIAL_SPECS.osName}`,
            `:________.-'      Host: MacBook Pro 16-inch (2024) · ${OFFICIAL_SPECS.modelIdentifier}`,
            `:_________:       Chip: Apple M4 Pro (14-core CPU / 20-core GPU)`,
            ` :_________\`-;    Memory: ${cfg.memoryGB}GB Unified (273 GB/s)`,
            `  \`.__.-.__.'     Storage: ${formatStorage(cfg.storageGB)} SSD`,
            `                  Finish: ${FINISH_META[cfg.finish].name} (${FINISH_META[cfg.finish].en})`,
            `                  Display: 16.2" Liquid Retina XDR (3456x2234 @ 120Hz)`,
          ].join('\n')
        );
        break;
      }
      default:
        pushLine('err', `zsh: command not found: ${cmd}（输入 help 查看支持的命令）`);
    }
    render();
  };

  const render = () => {
    el.innerHTML = `
      <div class="term-scroll">
        ${lines
          .map((l) => `<pre class="term-line ${l.type}">${escapeHtml(l.text)}</pre>`)
          .join('')}
        <form class="term-input-row">
          <span class="term-prompt">creator@MacBook-Pro ${escapeHtml(promptPath())} %</span>
          <input class="term-input" type="text" autocomplete="off" spellcheck="false" aria-label="终端输入" />
        </form>
      </div>
    `;

    const scroll = el.querySelector<HTMLElement>('.term-scroll')!;
    const input = el.querySelector<HTMLInputElement>('.term-input')!;
    const form = el.querySelector<HTMLFormElement>('.term-input-row')!;

    scroll.scrollTop = scroll.scrollHeight;
    el.onclick = () => input.focus();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      execute(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (history.length > 0) {
          histIdx = Math.max(0, histIdx - 1);
          input.value = history[histIdx] ?? '';
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (history.length > 0) {
          histIdx = Math.min(history.length, histIdx + 1);
          input.value = history[histIdx] ?? '';
        }
      }
    });

    setTimeout(() => input.focus(), 0);
  };

  render();

  return {
    element: el,
    refresh: () => {},
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
