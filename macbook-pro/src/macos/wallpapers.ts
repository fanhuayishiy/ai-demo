import { WallpaperId } from './types';

export interface WallpaperMeta {
  id: WallpaperId;
  name: string;
  subtitle: string;
  dominantHex: string; // drives subtle 3D screen light bounce on keyboard & palm rest!
  previewGradient: string;
}

export const WALLPAPERS: WallpaperMeta[] = [
  {
    id: 'sequoia-sunrise',
    name: '红杉晨曦',
    subtitle: 'Sequoia Sunrise',
    dominantHex: '#4f7a68',
    previewGradient: 'linear-gradient(135deg, #0d2134 0%, #1d4e4f 45%, #d68a4c 82%, #f4c686 100%)',
  },
  {
    id: 'pro-dark-ribbon',
    name: 'Pro 钛黑流影',
    subtitle: 'MacBook Pro 2024',
    dominantHex: '#626d7f',
    previewGradient: 'linear-gradient(135deg, #060709 0%, #1b1f27 52%, #4a5260 100%)',
  },
  {
    id: 'pacific-dusk',
    name: '太平洋暮光',
    subtitle: 'Pacific Twilight',
    dominantHex: '#3f6fc4',
    previewGradient: 'linear-gradient(135deg, #0c1736 0%, #244f8c 50%, #52a4c7 85%, #d8a67b 100%)',
  },
  {
    id: 'monterey-silk',
    name: '丝绸星云',
    subtitle: 'Velvet Aurora',
    dominantHex: '#7d4fc4',
    previewGradient: 'linear-gradient(135deg, #120826 0%, #4b1d7a 45%, #b83b8e 82%, #f07b9b 100%)',
  },
  {
    id: 'silver-studio',
    name: '极简流银',
    subtitle: 'Studio Light',
    dominantHex: '#9cb2d4',
    previewGradient: 'linear-gradient(135deg, #dfe6f2 0%, #b7c8e0 52%, #e8ecf4 100%)',
  },
];

const cache = new Map<WallpaperId, string>();

/**
 * Render crisp 1600x1034 offline procedural desktop wallpapers matching Apple's 2024 visual aesthetic.
 * Zero external image requests — guaranteed 100% offline.
 */
export function getWallpaperDataUrl(id: WallpaperId): string {
  const existing = cache.get(id);
  if (existing) return existing;

  const W = 1440;
  const H = 930;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  if (id === 'sequoia-sunrise') {
    // Golden-hour redwood mist & atmospheric sky inspired by macOS Sequoia
    const sky = ctx.createLinearGradient(0, 0, W * 0.25, H);
    sky.addColorStop(0, '#0a1c2e');
    sky.addColorStop(0.32, '#1a3f4b');
    sky.addColorStop(0.62, '#3d6b66');
    sky.addColorStop(0.84, '#c4844e');
    sky.addColorStop(1, '#1b2824');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Warm sunbreak glow through canopy
    const sun = ctx.createRadialGradient(W * 0.68, H * 0.44, 15, W * 0.68, H * 0.44, 580);
    sun.addColorStop(0, 'rgba(255, 224, 168, 0.82)');
    sun.addColorStop(0.3, 'rgba(230, 152, 92, 0.42)');
    sun.addColorStop(0.65, 'rgba(65, 118, 108, 0.14)');
    sun.addColorStop(1, 'rgba(10, 28, 46, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, W, H);

    // Diagonal misty light shafts
    ctx.save();
    for (let i = 0; i < 7; i++) {
      const gx = W * (0.34 + i * 0.085);
      const shaft = ctx.createLinearGradient(gx + 160, 0, gx - 220, H);
      shaft.addColorStop(0, 'rgba(255, 232, 185, 0)');
      shaft.addColorStop(0.45, 'rgba(255, 226, 175, 0.08)');
      shaft.addColorStop(1, 'rgba(255, 226, 175, 0)');
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(gx + 120, 0);
      ctx.lineTo(gx + 210, 0);
      ctx.lineTo(gx - 120, H);
      ctx.lineTo(gx - 240, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Layered atmospheric Sierra mountain ridges & redwood silhouettes
    const drawRidge = (baseY: number, amp: number, freq: number, phase: number, color: string) => {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 12) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 2.1 - phase) * (amp * 0.42);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    drawRidge(H * 0.64, 48, 0.0042, 0.8, 'rgba(22, 48, 52, 0.68)');
    drawRidge(H * 0.75, 36, 0.0055, 2.3, 'rgba(15, 36, 36, 0.85)');
    drawRidge(H * 0.86, 26, 0.0068, 4.1, 'rgba(9, 22, 22, 0.96)');

    // Towering stylized redwood trunks on left & right framing the desktop cleanly
    const trunks = [
      { x: 92, w: 46, a: 0.9 },
      { x: 185, w: 30, a: 0.72 },
      { x: 256, w: 20, a: 0.5 },
      { x: W - 115, w: 52, a: 0.92 },
      { x: W - 215, w: 32, a: 0.7 },
    ];
    for (const t of trunks) {
      const tg = ctx.createLinearGradient(t.x - t.w / 2, 0, t.x + t.w / 2, 0);
      tg.addColorStop(0, `rgba(8, 16, 16, ${t.a})`);
      tg.addColorStop(0.7, `rgba(22, 34, 30, ${t.a})`);
      tg.addColorStop(1, `rgba(90, 74, 52, ${t.a * 0.55})`);
      ctx.fillStyle = tg;
      ctx.fillRect(t.x - t.w / 2, 0, t.w, H);
    }
  } else if (id === 'pro-dark-ribbon') {
    // Iconic 2024 MacBook Pro sculpted dark metallic architectural ribbon curves (inspired by R4)
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, W, H);

    const drawMetallicRibbon = (pathFn: () => void, width: number) => {
      // Soft dark ambient outer glow
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      pathFn();
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = width + 36;
      ctx.stroke();

      // Main sculpted tube gradient
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#5a616d');
      g.addColorStop(0.32, '#22262e');
      g.addColorStop(0.62, '#474d58');
      g.addColorStop(1, '#14171c');
      pathFn();
      ctx.strokeStyle = g;
      ctx.lineWidth = width;
      ctx.stroke();

      // Specular highlight ridge along tube edge
      pathFn();
      ctx.strokeStyle = 'rgba(215, 224, 240, 0.24)';
      ctx.lineWidth = width * 0.24;
      ctx.stroke();

      // Dark inner trough creating dramatic 3D tubular relief
      pathFn();
      ctx.strokeStyle = '#060709';
      ctx.lineWidth = width * 0.54;
      ctx.stroke();
      ctx.restore();
    };

    drawMetallicRibbon(() => {
      ctx.beginPath();
      ctx.moveTo(95, H + 40);
      ctx.lineTo(95, 310);
      ctx.arcTo(95, 165, 240, 165, 145);
      ctx.lineTo(835, 165);
      ctx.arcTo(960, 165, 960, 290, 125);
      ctx.arcTo(960, 415, 835, 415, 125);
      ctx.lineTo(435, 415);
      ctx.arcTo(310, 415, 310, 540, 125);
      ctx.lineTo(310, H + 40);
    }, 158);

    drawMetallicRibbon(() => {
      ctx.beginPath();
      ctx.moveTo(1165, -40);
      ctx.lineTo(1165, 515);
      ctx.arcTo(1165, 650, 1300, 650, 135);
      ctx.lineTo(W + 60, 650);
    }, 152);

    drawMetallicRibbon(() => {
      ctx.beginPath();
      ctx.moveTo(560, H + 40);
      ctx.lineTo(560, 725);
      ctx.arcTo(560, 610, 675, 610, 115);
      ctx.lineTo(W + 60, 610);
    }, 136);
  } else if (id === 'pacific-dusk') {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#09152e');
    bg.addColorStop(0.45, '#1b4782');
    bg.addColorStop(0.78, '#4e9fc2');
    bg.addColorStop(1, '#d89b72');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 6; i++) {
      const y0 = H * (0.28 + i * 0.125);
      const grad = ctx.createLinearGradient(0, y0 - 80, W, y0 + 140);
      grad.addColorStop(0, `rgba(18, 42, 92, ${0.22 + i * 0.1})`);
      grad.addColorStop(0.55, `rgba(74, 152, 206, ${0.2 + i * 0.08})`);
      grad.addColorStop(1, `rgba(240, 178, 128, ${0.14 + i * 0.06})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) {
        const y = y0 + Math.sin(x * 0.0032 + i * 1.15) * 65 + Math.cos(x * 0.006 - i) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }
  } else if (id === 'monterey-silk') {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#120724');
    bg.addColorStop(0.48, '#3d156c');
    bg.addColorStop(0.84, '#9a2c7c');
    bg.addColorStop(1, '#260b38');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orbs = [
      [W * 0.28, H * 0.36, 460, 'rgba(130, 82, 240, 0.55)'],
      [W * 0.72, H * 0.56, 520, 'rgba(235, 88, 165, 0.52)'],
      [W * 0.5, H * 0.25, 380, 'rgba(72, 165, 255, 0.32)'],
    ] as const;
    for (const [ox, oy, r, col] of orbs) {
      const g = ctx.createRadialGradient(ox, oy, 20, ox, oy, r);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(18, 7, 36, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-60, H * (0.25 + i * 0.18));
      ctx.bezierCurveTo(
        W * 0.35,
        H * (0.05 + i * 0.14),
        W * 0.65,
        H * (0.95 - i * 0.12),
        W + 60,
        H * (0.35 + i * 0.15)
      );
      ctx.strokeStyle = `rgba(255, 210, 242, ${0.14 - i * 0.02})`;
      ctx.lineWidth = 65 - i * 10;
      ctx.stroke();
    }
  } else {
    // Silver Studio Light abstract ceramic curves
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#eef2f8');
    bg.addColorStop(0.5, '#d3dceb');
    bg.addColorStop(1, '#e6eaf2');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 5; i++) {
      const g = ctx.createRadialGradient(
        W * (0.2 + i * 0.18),
        H * (0.3 + (i % 2) * 0.36),
        30,
        W * (0.2 + i * 0.18),
        H * (0.3 + (i % 2) * 0.36),
        460
      );
      g.addColorStop(0, i % 2 === 0 ? 'rgba(255,255,255,0.88)' : 'rgba(146,174,216,0.34)');
      g.addColorStop(1, 'rgba(220,228,242,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  const url = canvas.toDataURL('image/jpeg', 0.9);
  cache.set(id, url);
  return url;
}

/** Generate 6 high-res built-in artistic photographs for the Photos app (100% offline). */
export function createBuiltInPhotos(): {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  resolution: string;
  dataUrl: string;
}[] {
  const renderScene = (
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
  ): string => {
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 640;
    draw(c.getContext('2d')!, 960, 640);
    return c.toDataURL('image/jpeg', 0.9);
  };

  return [
    {
      id: 'photo-1',
      title: '红杉晨雾 · Sequoia',
      subtitle: '广角风景样张 · P3 广色域',
      date: '2024 年 10 月 30 日',
      resolution: '3456 × 2234',
      dataUrl: getWallpaperDataUrl('sequoia-sunrise'),
    },
    {
      id: 'photo-2',
      title: 'CNC 铝合金光影结构',
      subtitle: '工业设计棚拍 · 柔光轮廓',
      date: '2024 年 11 月 08 日',
      resolution: '3456 × 2234',
      dataUrl: getWallpaperDataUrl('pro-dark-ribbon'),
    },
    {
      id: 'photo-3',
      title: '太平洋暮色海岸',
      subtitle: 'XDR 高动态范围样张',
      date: '2024 年 11 月 14 日',
      resolution: '3456 × 2234',
      dataUrl: getWallpaperDataUrl('pacific-dusk'),
    },
    {
      id: 'photo-4',
      title: '北极光丝绸',
      subtitle: '暗部对比度 · 1,000,000:1',
      date: '2024 年 11 月 21 日',
      resolution: '3456 × 2234',
      dataUrl: getWallpaperDataUrl('monterey-silk'),
    },
    {
      id: 'photo-5',
      title: '大瑟尔日落剪影',
      subtitle: 'HDR 峰值亮度展示样张',
      date: '2024 年 12 月 02 日',
      resolution: '3456 × 2234',
      dataUrl: renderScene((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#121832');
        g.addColorStop(0.42, '#6c385a');
        g.addColorStop(0.7, '#df7848');
        g.addColorStop(0.84, '#f6c270');
        g.addColorStop(1, '#101622');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // Glowing setting sun
        const sun = ctx.createRadialGradient(w * 0.56, h * 0.64, 14, w * 0.56, h * 0.64, 210);
        sun.addColorStop(0, 'rgba(255, 246, 214, 0.98)');
        sun.addColorStop(0.25, 'rgba(255, 196, 118, 0.65)');
        sun.addColorStop(1, 'rgba(223, 120, 72, 0)');
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, w, h);

        // Ocean reflection shimmer
        ctx.fillStyle = '#182236';
        ctx.fillRect(0, h * 0.68, w, h * 0.32);
        for (let i = 0; i < 24; i++) {
          const y = h * 0.69 + i * 8;
          const span = Math.max(18, 170 - i * 5);
          ctx.fillStyle = `rgba(255, 206, 132, ${0.42 - i * 0.015})`;
          ctx.fillRect(w * 0.56 - span / 2 + Math.sin(i * 1.7) * 14, y, span, 2.5);
        }

        // Dramatic coastal headland silhouette
        ctx.fillStyle = '#0c1018';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * 0.52);
        ctx.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.42, h * 0.72);
        ctx.lineTo(w * 0.46, h);
        ctx.closePath();
        ctx.fill();
      }),
    },
    {
      id: 'photo-6',
      title: '建筑几何 · 极简素描',
      subtitle: '单色阶与精准灰阶测试',
      date: '2024 年 12 月 10 日',
      resolution: '3456 × 2234',
      dataUrl: renderScene((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#eef1f6');
        g.addColorStop(1, '#b8c0cd');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        // Crisp brutalist architectural planes
        ctx.fillStyle = '#252932';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(w * 0.48, h * 0.14);
        ctx.lineTo(w * 0.62, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#4f5766';
        ctx.beginPath();
        ctx.moveTo(w * 0.48, h * 0.14);
        ctx.lineTo(w * 0.86, h * 0.34);
        ctx.lineTo(w * 0.62, h);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.48, h * 0.14);
        ctx.lineTo(w * 0.62, h);
        ctx.stroke();
      }),
    },
  ];
}
