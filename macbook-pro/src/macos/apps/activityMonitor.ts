import { AppInstance } from './finder';
import { appStore } from '../../state/store';

export function createActivityMonitorApp(): AppInstance {
  const el = document.createElement('div');
  el.className = 'mac-app-activity';

  // Simulated 14-core CPU (10 Performance + 4 Efficiency) & 20-core GPU live telemetry
  const coreLoads = Array.from({ length: 14 }, (_, i) => (i < 10 ? 18 + Math.random() * 24 : 8 + Math.random() * 14));
  let gpuLoad = 16;

  const render = () => {
    const cfg = appStore.getState().config;
    const totalCpu = Math.round(coreLoads.reduce((a, b) => a + b, 0) / coreLoads.length);
    const memUsed = cfg.memoryGB === 48 ? (11.8 + Math.sin(Date.now() * 0.0007) * 0.6) : (8.4 + Math.sin(Date.now() * 0.0007) * 0.4);
    const memPct = Math.round((memUsed / cfg.memoryGB) * 100);

    el.innerHTML = `
      <div class="act-header">
        <div>
          <strong>Apple M4 Pro · 实时资源监视（模拟展示）</strong>
          <div class="act-sub">14 核中央处理器（10P + 4E）· 20 核图形处理器 · ${cfg.memoryGB}GB 统一内存（273GB/s）</div>
        </div>
        <span class="act-badge">沙箱模拟数据</span>
      </div>

      <div class="act-metrics">
        <div class="act-card">
          <div class="act-card-title">CPU 总占用</div>
          <div class="act-big">${totalCpu}%</div>
          <div class="act-bars">
            ${coreLoads
              .map(
                (v, i) => `
              <div class="act-bar-col" title="${i < 10 ? `性能核心 P${i + 1}` : `能效核心 E${i - 9}`}: ${Math.round(v)}%">
                <div class="act-bar-fill ${i < 10 ? 'perf' : 'eff'}" style="height:${Math.round(v)}%"></div>
              </div>`
              )
              .join('')}
          </div>
          <div class="act-legend"><span>蓝：10 颗性能核心</span><span>青：4 颗能效核心</span></div>
        </div>

        <div class="act-card">
          <div class="act-card-title">20 核 GPU 负载</div>
          <div class="act-big">${Math.round(gpuLoad)}%</div>
          <div class="act-meter"><div class="act-meter-fill gpu" style="width:${Math.round(gpuLoad)}%"></div></div>
          <div class="act-kv"><span>硬件光线追踪引擎</span><strong>就绪</strong></div>
          <div class="act-kv"><span>ProRes 媒体引擎</span><strong>空闲</strong></div>
        </div>

        <div class="act-card">
          <div class="act-card-title">统一内存压力</div>
          <div class="act-big">${memUsed.toFixed(1)} GB</div>
          <div class="act-meter"><div class="act-meter-fill mem" style="width:${memPct}%"></div></div>
          <div class="act-kv"><span>总物理统一内存</span><strong>${cfg.memoryGB}.00 GB</strong></div>
          <div class="act-kv"><span>内存压力状态</span><strong style="color:#34d399;">极低（绿色）</strong></div>
        </div>
      </div>

      <div class="act-procs">
        <div class="act-proc-head"><span>模拟进程名称</span><span>CPU %</span><span>内存</span><span>架构</span></div>
        <div class="act-proc-row"><span>WindowServer (Liquid Retina XDR)</span><span>${(totalCpu * 0.42).toFixed(1)}%</span><span>1.42 GB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>MAC//PRO WebGL Showcase</span><span>${(totalCpu * 0.35).toFixed(1)}%</span><span>1.18 GB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>Finder & Virtual FileSystem</span><span>1.8%</span><span>312 MB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>Safari Web Content</span><span>2.4%</span><span>684 MB</span><span>Apple</span></div>
        <div class="act-proc-row"><span>CoreAudio (Six-Speaker Array)</span><span>0.6%</span><span>94 MB</span><span>Apple</span></div>
      </div>
    `;
  };

  render();
  const timer = window.setInterval(() => {
    for (let i = 0; i < coreLoads.length; i++) {
      const target = i < 10 ? 12 + Math.random() * 32 : 5 + Math.random() * 18;
      coreLoads[i] = coreLoads[i] * 0.65 + target * 0.35;
    }
    gpuLoad = gpuLoad * 0.7 + (10 + Math.random() * 24) * 0.3;
    render();
  }, 1400);

  return {
    element: el,
    refresh: render,
    dispose: () => clearInterval(timer),
  };
}
