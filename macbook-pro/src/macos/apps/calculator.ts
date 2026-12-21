import { AppInstance } from './finder';
import { soundEngine } from '../../audio/soundEngine';

type Op = '+' | '-' | '*' | '/' | null;

export function createCalculatorApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-calc';

  let display = '0';
  let exprLine = '';
  let accumulator: number | null = null;
  let pendingOp: Op = null;
  let resetNext = false;

  const formatNum = (val: number): string => {
    if (!Number.isFinite(val)) return '错误';
    const rounded = Number(val.toPrecision(12));
    const str = String(rounded);
    return str.length > 13 ? val.toExponential(6) : str;
  };

  const applyOp = (a: number, b: number, op: Op): number => {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  };

  const opSymbol = (op: Op) => (op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : op ?? '');

  const handleInput = (token: string) => {
    soundEngine.playKeyTap((Math.random() - 0.5) * 0.5);

    if (token === 'AC') {
      display = '0';
      exprLine = '';
      accumulator = null;
      pendingOp = null;
      resetNext = false;
      render();
      return;
    }

    if (token === 'neg') {
      const n = parseFloat(display);
      if (Number.isFinite(n)) display = formatNum(-n);
      render();
      return;
    }

    if (token === '%') {
      const n = parseFloat(display);
      if (Number.isFinite(n)) display = formatNum(n / 100);
      render();
      return;
    }

    if (token === 'back') {
      if (resetNext || display === '错误') {
        display = '0';
        resetNext = false;
      } else {
        display = display.length > 1 ? display.slice(0, -1) : '0';
      }
      render();
      return;
    }

    if (/^[0-9]$/.test(token)) {
      if (resetNext || display === '0' || display === '错误') {
        display = token;
        resetNext = false;
      } else if (display.length < 13) {
        display += token;
      }
      render();
      return;
    }

    if (token === '.') {
      if (resetNext || display === '错误') {
        display = '0.';
        resetNext = false;
      } else if (!display.includes('.')) {
        display += '.';
      }
      render();
      return;
    }

    if (token === '+' || token === '-' || token === '*' || token === '/') {
      const cur = parseFloat(display);
      if (accumulator === null) {
        accumulator = cur;
      } else if (pendingOp && !resetNext) {
        accumulator = applyOp(accumulator, cur, pendingOp);
        display = formatNum(accumulator);
      }
      pendingOp = token;
      exprLine = `${formatNum(accumulator ?? 0)} ${opSymbol(token)}`;
      resetNext = true;
      render();
      return;
    }

    if (token === '=') {
      if (pendingOp && accumulator !== null) {
        const cur = parseFloat(display);
        const res = applyOp(accumulator, cur, pendingOp);
        exprLine = `${formatNum(accumulator)} ${opSymbol(pendingOp)} ${formatNum(cur)} =`;
        display = formatNum(res);
        accumulator = null;
        pendingOp = null;
        resetNext = true;
        render();
      }
    }
  };

  const keys: { label: string; token: string; cls: string }[] = [
    { label: 'AC', token: 'AC', cls: 'fn' },
    { label: '±', token: 'neg', cls: 'fn' },
    { label: '%', token: '%', cls: 'fn' },
    { label: '÷', token: '/', cls: 'op' },
    { label: '7', token: '7', cls: 'num' },
    { label: '8', token: '8', cls: 'num' },
    { label: '9', token: '9', cls: 'num' },
    { label: '×', token: '*', cls: 'op' },
    { label: '4', token: '4', cls: 'num' },
    { label: '5', token: '5', cls: 'num' },
    { label: '6', token: '6', cls: 'num' },
    { label: '−', token: '-', cls: 'op' },
    { label: '1', token: '1', cls: 'num' },
    { label: '2', token: '2', cls: 'num' },
    { label: '3', token: '3', cls: 'num' },
    { label: '+', token: '+', cls: 'op' },
    { label: '0', token: '0', cls: 'num wide' },
    { label: '.', token: '.', cls: 'num' },
    { label: '=', token: '=', cls: 'op' },
  ];

  const render = () => {
    const clearLbl = display === '0' && accumulator === null ? 'AC' : 'C';
    el.innerHTML = `
      <div class="calc-display">
        <div class="calc-expr">${exprLine}</div>
        <div class="calc-value ${display.length > 9 ? 'compact' : ''}">${display}</div>
      </div>
      <div class="calc-grid">
        ${keys
          .map((k) => {
            const label = k.token === 'AC' ? clearLbl : k.label;
            const active = k.token === pendingOp && resetNext ? 'active-op' : '';
            return `<button class="calc-btn ${k.cls} ${active}" data-token="${k.token}">${label}</button>`;
          })
          .join('')}
      </div>
    `;

    el.querySelectorAll<HTMLButtonElement>('.calc-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleInput(btn.dataset.token!));
    });
  };

  render();

  return {
    element: el,
    refresh: render,
    onKeyDown: (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        handleInput(e.key);
        return true;
      }
      if (e.key === '.') {
        handleInput('.');
        return true;
      }
      if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        handleInput(e.key);
        return true;
      }
      if (e.key === 'Enter' || e.key === '=') {
        handleInput('=');
        return true;
      }
      if (e.key === 'Backspace') {
        handleInput('back');
        return true;
      }
      if (e.key === 'Escape') {
        handleInput('AC');
        return true;
      }
      if (e.key === '%') {
        handleInput('%');
        return true;
      }
      return false;
    },
  };
}
