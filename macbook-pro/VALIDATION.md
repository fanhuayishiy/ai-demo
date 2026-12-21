# 实际验收与多轮迭代记录 · VALIDATION.md

本文档如实记录 **「MAC//PRO · 性能之境」** 在真实浏览器环境中的多轮视觉对照、开合压力测试、macOS 模拟系统功能测试、工程构建与离线 `file://` 验证结果，并严格区分**实际验证通过**、**已实现但未在特定硬件复测**、**已知限制**与**近似建模细节**。

- **验证日期**：2026-12-21
- **测试环境**：Windows + Node.js v22.21.1 + npm 10.9.4 + Google Chrome（Playwright 1.64.1 真实浏览器 WebGL 渲染）
- **测试对象**：开发服务器（`http://localhost:5179/`）、生产构建（`dist/`）及独立离线单文件（`file:///.../MacBook-Pro.html`）

---

## 一、三轮实机渲染对照与缺陷迭代记录

### 第一轮（初版实机多角度抓拍，发现并定位 6 项问题）
1. **单文件打包字符串替换截断 Bug（已彻底修复）**
   - *现象*：`scripts/build-single.mjs` 初版使用 `templateHtml.replace(regex, inlineScript)` 时，打包代码中的 `` $` `` / `$'` 被 JS 特殊替换符误解析导致 DOM 属性损坏。
   - *修复*：改用函数替换器 `() => inlineScript` 与 `() => inlineStyle`，重建后单文件 `file://` 运行 0 报错。
2. **三维屏幕被上盖铝壳内壁深度遮挡（已彻底修复）**
   - *现象*：第一轮截图 `01–03` 显示屏幕区域露出上盖铝板，未显示 CSS3D macOS 画面；定位原因为 `lidShellMesh` 内壁（`yBottom+0.12`）位于 `screenCutoutMesh`（`yBottom+0.14`）前方 `0.02 mm`。
   - *修复*：将 `lidShellMesh` 内壁退让至 `yBottom+0.48`，镂空层置于 `yBottom+0.24` 且启用透明管线 `renderOrder=1` + `NoBlending`，确保严格处于黑色玻璃边框/刘海之后、铝壳之前。
3. **78 键字符贴片埋入键帽挤压实体内部（已彻底修复）**
   - *现象*：第一轮 `07_top_keyboard_silver.png` 键帽轮廓准确但字符与 Touch ID 圆环不可见；原因为 `ExtrudeGeometry` 双端倒角使键帽总高达到 `1.20 * hMm`，高于字符面 `hMm + 0.02`。
   - *修复*：收紧挤压深度使键帽顶面精确落在 `0.98 * hMm`，字符面、Touch ID 金属环与 Caps Lock 指示灯精确贴合在 `1.02–1.06 * hMm`。
4. **屏幕反光点光源在触控板与下巴处形成绿白热点（已彻底修复）**
   - *修复*：拉远并柔化 `screenBounceLight` 位置与强度，消除生硬点光源镜面圆斑，保留柔和漫反射环境色。
5. **Cinematic 光照下深空黑色略偏海军蓝 & 侧下进风槽微凸（已彻底修复）**
   - *修复*：降低 Cinematic 轮廓光冷色饱和度，保持深空黑色纯正的深石墨阳极氧化质感；将侧下进风槽内收 `0.3 mm` 齐平于底座底弧。
6. **首屏三分之四与背部/转轴视角构图偏紧（已优化）**
   - *修复*：适度拉开 `hero`、`rear-logo` 与 `hinge` 机位并提升散热格栅细节可见度。

### 第二轮（全角度复验，确认全部核心修复生效并再揪出 3 处细节）
- 复验确认：三维 Liquid Retina XDR 屏幕内 macOS Sequoia 桌面、圆角、刘海遮挡及背面自动剔除全部精准无误；78 键印字与背光对照 Apple 官方键盘图逐键吻合；左右接口腔体与深空黑/银色双配色质感达标。
- **第二轮继续发现并修复的 3 处微瑕**：
  1. Windows 下 `` 与 `🛜` 字符缺字显示为方框 → 全部替换为跨平台原生风格内联矢量 SVG 图标。
  2. macOS 交互模式顶部浮动栏轻微贴近屏幕顶部边框 → 调整浮动栏高度与正面办公聚焦距离，留出清爽间距。
  3. 锁屏切换至开机演示时，开机界面残留了锁屏的内联壁纸属性 → 在进入 `booting` / `sleeping` 状态时显式清空 `powerOverlayEl.style.backgroundImage`，开机界面恢复纯黑 XDR 屏幕配白色 Apple 标志。
  4. 开发服务器 `/favicon.ico` 存在 1 条 404 日志 → 在 `index.html` 注入内联 SVG Data URI 图标，实现开发与单文件双环境 **0 控制台错误**。
  5. 移动端 `390×844` 初始机位拉远自适应优化，使整机完整居中入画。

### 第三轮（最终全量验收）
- 全部修复复验通过，所有实机代表性截图保存在 [screenshots/](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots) 目录。

---

## 二、实际验证通过清单（自动化 + 人工看图实测）

| 验收类别 | 验收项目 | 实测结果 | 证据 / 备注 |
| :--- | :--- | :--- | :--- |
| **外观与材质** | 整机 `355.7 × 248.1 × 16.8 mm` 比例与闭合轮廓 | **通过** | 见 [15_closed_silver.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/15_closed_silver.png) |
| **外观与材质** | 深空黑色 vs 银色双官方配色与四套摄影棚光照 | **通过** | 见 [01_hero_spaceblack_midnight.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/01_hero_spaceblack_midnight.png)、[02_hero_silver_applestudio.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/02_hero_silver_applestudio.png) |
| **外观与材质** | 左侧（MagSafe 3 五触点 / 2× TB5 / 3.5mm）与右侧（HDMI / TB5 / SDXC）三维腔体 | **通过** | 见 [05_left_ports_spaceblack.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/05_left_ports_spaceblack.png)、[06_right_ports_spaceblack.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/06_right_ports_spaceblack.png) |
| **外观与材质** | 78 键独立三维键帽、印字、白色背光、Touch ID、触控板与宽幅扬声器微孔 | **通过** | 见 [04_keyboard_78keys_spaceblack.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/04_keyboard_78keys_spaceblack.png)、[17_speakers_detail_silver.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/17_speakers_detail_silver.png) |
| **外观与材质** | 屏幕圆角、居中刘海与 12MP 摄像头、背部非发光镜面 Apple 标识 | **通过** | 见 [08_macos_3d_desktop_polished.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/08_macos_3d_desktop_polished.png)、[14_rear_logo_silver.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/14_rear_logo_silver.png) |
| **外观与材质** | 后部转轴与散热开口、底部四脚垫、8 枚 P5 螺丝与 `MacBook Pro` 凹印 | **通过** | 见 [03_hinge_exhaust_detail.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/03_hinge_exhaust_detail.png)、[16_bottom_silver.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/16_bottom_silver.png) |
| **开合与运动学** | 连续 **24 轮**开合压测（含 0°/45°/108°/135°、中途反向打断、开合中拖动旋转相机） | **通过** | `anomalies: []`，闭合及背面时 `cssScreenVisible === false`，最终准确收敛至 `108°` |
| **电源联动** | 开机进度条动画、锁屏解锁、合盖休眠、开盖唤醒至锁屏 | **通过** | 见 [07_boot_sequence_3d.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/07_boot_sequence_3d.png) |
| **macOS 系统** | 访达（创建文件夹/文稿/移入废纸篓） | **通过** | 实测项目计数 `+2 -> -1` 准确联动 |
| **macOS 系统** | 终端与虚拟文件系统联动（`pwd/whoami/mkdir/echo >/cat/neofetch`） | **通过** | 实测写入并回读 `M4 Pro Verified` 及 `Mac16,7` |
| **macOS 系统** | 计算器四则运算（`14 * 20 + 273 = 553`） | **通过** | 实测结果严格等于 `553` |
| **macOS 系统** | 备忘录新建、实时编辑与自动保存 | **通过** | 显示自动保存时间戳并写入独立存储键 |
| **macOS 系统** | Safari 内置规格页（`A3403`）与外部链接安全提示 | **通过** | 访问 `https://example.com` 展示安全沙箱说明与 `target="_blank"` 跳转 |
| **macOS 系统** | 照片图库与单张切换（上一张/下一张） | **通过** | 切换前后照片标题变更验证通过 |
| **macOS 系统** | Spotlight 搜索与即时算式（`24*1024 = 24576`） | **通过** | 实测输出 `= 24576` |
| **macOS 系统** | 系统设置「关于本机」配置同步与模拟标识 | **通过** | 包含 `Apple M4 Pro`、`Mac16,7` 与 `模拟展示` 标签 |
| **三维屏幕融合** | 三维屏幕模式 ↔ 全屏系统模式单实例状态共享 | **通过** | 切换前后已打开窗口数严格一致，全屏新开活动监视器退回三维仍保留，见 [09_macos_fullscreen_apps.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/09_macos_fullscreen_apps.png)、[10_macos_activity_monitor.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/10_macos_activity_monitor.png) |
| **部件热点** | 热点开关、三维投影定位、选中高亮与说明浮卡 | **通过** | 见 [11_hotspots_magsafe.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/11_hotspots_magsafe.png) |
| **本地存储** | 专属命名空间 `macpro16_m4pro_2024_v1:*` 刷新恢复 | **通过** | 切换 `银色 / 48GB / 2TB / 纳米纹理` 刷新后配置摘要完整恢复 |
| **多视口响应式** | `2560×1440`、`1920×1080`、`1440×900`、`1366×768`、`1024×768`、`390×844` | **通过** | 6 种视口均实测 `scrollWidth === innerWidth`（零横向溢出），见 [12_viewport_1920x1080.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/12_viewport_1920x1080.png)、[13_viewport_390x844_mobile.png](file:///f:/ai-project/015-Macbook%20Pro极致建模/screenshots/13_viewport_390x844_mobile.png) |
| **工程与单文件** | `npm run typecheck` / `npm run build` / `npm run build:single` | **通过** | 零报错，生成 `MacBook-Pro.html`（`769.7 KB`） |
| **离线 `file://`** | 拦截全部外部网络请求并在 `file://` 直接打开 `MacBook-Pro.html` | **通过** | `external_requests: 0`、`console_errors: 0`、`page_errors: 0` |
| **开发服务器** | `vite` 本地开发服务器加载与控制台检查 | **通过** | `dev_server_loaded: true`、`dev_console_errors: 0` |
| **实测性能** | Windows Chrome `1600×960` 桌面端运行帧率 | **实测 56–60 FPS** | 三轮实机采样均值分别为 `57 / 56 / 60 FPS` |

---

## 三、已实现但当前环境无硬件实测条件的项目

- **macOS 原生 Safari 浏览器**与 **Apple Silicon 实体 Mac**：当前测试环境为 Windows + Google Chrome，代码已采用标准 WebGL / CSS3D / Web Audio API 与 Apple 原生字体栈并禁用 Safari 易受限的 `file://` ES Module 加载（单文件采用纯 IIFE 打包），但尚未在真实 macOS Safari 物理设备上运行验证。
- **iOS / Android 移动真机触控手势**（双指缩放与原生触摸滚动）：已在 Chrome `390×844` 移动视口验证布局无横向溢出、核心模型与控件完整可见，但未在物理触屏手机上实测双指手感。
- **真实音频输出听感**：程序化 Web Audio API 音效引擎在无头 Chrome 环境下未抛错，但实际声学听感需用户在有扬声器的桌面浏览器点击交互后体验。

---

## 四、仍存在的限制与近似细节

1. **近似建模参数**：屏幕最大开启展示角（`135°`）、扬声器微孔纹理排列密度、底部 `MacBook Pro` 凹印深度及接口不可见深处内部触点均在 [REFERENCE.md](file:///f:/ai-project/015-Macbook%20Pro极致建模/REFERENCE.md) 中明确标注为参考实拍推导的近似细节，而非官方公开工程蓝图数据。
2. **模拟系统边界**：内置 macOS 为纯前端模拟体验，不访问宿主机本地目录（除非用户通过浏览器文件选择器主动导入单文件/单图），终端不执行真实系统命令，Safari 不绕过外部站点的 iframe 跨域策略。
3. **三维触控板交互边界**：在三维视角下，触控板指针映射支持光标移动、点击激活与滚轮滚动，属于网页视觉与事件层面的交互模拟，不包含硬件级压力分级（Force Click）检测。
