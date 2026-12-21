export type FinishId = 'space-black' | 'silver';
export type MemoryOption = 24 | 48;
export type StorageOption = 512 | 1024 | 2048 | 4096;
export type DisplayGlassOption = 'standard' | 'nano-texture';
export type StudioPresetId = 'apple-studio' | 'midnight' | 'cinematic' | 'natural';
export type InteractionMode = 'showcase' | 'macos' | 'fullscreen';
export type PowerState = 'off' | 'booting' | 'locked' | 'desktop' | 'sleeping';
export type QualityMode = 'high' | 'balanced';

export type CameraPresetId =
  | 'hero'
  | 'front-desk'
  | 'rear-logo'
  | 'left-ports'
  | 'right-ports'
  | 'top-keyboard'
  | 'display-notch'
  | 'speakers'
  | 'hinge'
  | 'closed'
  | 'bottom';

export interface HardwareConfig {
  finish: FinishId;
  memoryGB: MemoryOption;
  storageGB: StorageOption;
  displayGlass: DisplayGlassOption;
}

export const OFFICIAL_SPECS = {
  productName: 'MacBook Pro',
  modelLine: '16 英寸 · M4 Pro（2024 年款）',
  modelNumber: 'A3403',
  modelIdentifier: 'Mac16,7',
  releaseYear: '2024 年 10 月发布',
  chipName: 'Apple M4 Pro',
  chipDetail: '14 核中央处理器（10 颗性能核心 + 4 颗能效核心）· 20 核图形处理器 · 16 核神经网络引擎',
  memoryBandwidth: '273 GB/s 内存带宽',
  displaySummary: '16.2 英寸 Liquid Retina XDR 显示屏 · 3456 × 2234（254 ppi）· ProMotion 最高 120Hz',
  displayBrightness: 'XDR 持续 1000 尼特 / HDR 峰值 1600 尼特 / SDR 户外最高 1000 尼特',
  camera: '12MP Center Stage 摄像头（支持桌上视角与 1080p 高清拍摄）',
  audio: '高保真六扬声器音响系统（含振动抵消低音单元）· 录音棚级三麦克风阵列',
  ports: '3× Thunderbolt 5（最高 120Gb/s）· MagSafe 3 · HDMI · SDXC 卡槽 · 3.5mm 耳机插孔',
  wireless: 'Wi-Fi 6E (802.11ax) · 蓝牙 5.3',
  dimensions: '宽 355.7 mm × 深 248.1 mm × 厚 16.8 mm',
  weight: '2.14 kg（4.7 磅）',
  powerAdapter: '140W USB-C 电源适配器 · 100 瓦时锂聚合物电池',
  osName: 'macOS Sequoia 15.1（网页模拟体验）',
} as const;

export const FINISH_META: Record<
  FinishId,
  { name: string; en: string; swatch: string; ring: string; desc: string }
> = {
  'space-black': {
    name: '深空黑色',
    en: 'Space Black',
    swatch: '#26282c',
    ring: '#4a4e56',
    desc: '深色阳极氧化密封工艺，有效减少指纹留存',
  },
  silver: {
    name: '银色',
    en: 'Silver',
    swatch: '#d6d9df',
    ring: '#eef1f6',
    desc: '经典原色微珠喷砂再生铝合金质感',
  },
};

export const MEMORY_OPTIONS: { value: MemoryOption; label: string; note: string }[] = [
  { value: 24, label: '24GB 统一内存', note: 'M4 Pro 标配 · 273GB/s 带宽' },
  { value: 48, label: '48GB 统一内存', note: 'M4 Pro 官方选配 · 273GB/s 带宽' },
];

export const STORAGE_OPTIONS: { value: StorageOption; label: string; short: string }[] = [
  { value: 512, label: '512GB 固态硬盘', short: '512GB SSD' },
  { value: 1024, label: '1TB 固态硬盘', short: '1TB SSD' },
  { value: 2048, label: '2TB 固态硬盘', short: '2TB SSD' },
  { value: 4096, label: '4TB 固态硬盘', short: '4TB SSD' },
];

export const GLASS_OPTIONS: { value: DisplayGlassOption; label: string; note: string }[] = [
  { value: 'standard', label: '标准显示屏玻璃', note: '高透亮镜面抗反射涂层' },
  { value: 'nano-texture', label: '纳米纹理显示屏', note: '微蚀刻低眩光雾面散射（2024 官方选配）' },
];

export interface StudioPresetMeta {
  id: StudioPresetId;
  label: string;
  en: string;
  theme: 'light' | 'dark';
  bgCss: string;
  desc: string;
}

export const STUDIO_PRESETS: Record<StudioPresetId, StudioPresetMeta> = {
  'apple-studio': {
    id: 'apple-studio',
    label: 'Apple Studio',
    en: 'Studio',
    theme: 'light',
    bgCss: 'radial-gradient(ellipse at 50% 34%, #f7f8fa 0%, #eaedf2 58%, #dde1e8 100%)',
    desc: '明亮、柔和、克制的白色商业产品摄影棚',
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    en: 'Midnight',
    theme: 'dark',
    bgCss: 'radial-gradient(ellipse at 50% 30%, #1b1f29 0%, #0d1016 56%, #06070a 100%)',
    desc: '深邃高对比度旗舰暗调展台',
  },
  cinematic: {
    id: 'cinematic',
    label: 'Cinematic',
    en: 'Cinematic',
    theme: 'dark',
    bgCss: 'radial-gradient(ellipse at 48% 28%, #1e232c 0%, #111319 52%, #08090c 100%)',
    desc: '锐利轮廓光与冷暖明暗对比的电影级布光',
  },
  natural: {
    id: 'natural',
    label: 'Natural',
    en: 'Natural',
    theme: 'light',
    bgCss: 'radial-gradient(ellipse at 35% 26%, #f8f5ef 0%, #eae4da 56%, #dbd3c6 100%)',
    desc: '接近柔和自然窗边漫射光线的静物氛围',
  },
};

export interface CameraPresetDef {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  recommendedLidAngle?: number;
}

// 1 Three.js unit = 1 mm
export const CAMERA_PRESETS: CameraPresetDef[] = [
  {
    id: 'hero',
    label: '三分之四',
    position: [345, 236, 488],
    target: [28, 86, -12],
    recommendedLidAngle: 112,
  },
  {
    id: 'front-desk',
    label: '正面办公',
    position: [0, 152, 468],
    target: [0, 114, -48],
    recommendedLidAngle: 108,
  },
  {
    id: 'rear-logo',
    label: '背部标识',
    position: [-190, 215, -525],
    target: [0, 108, -70],
    recommendedLidAngle: 108,
  },
  {
    id: 'left-ports',
    label: '左侧接口',
    position: [-325, 36, -58],
    target: [-176, 8.5, -62],
  },
  {
    id: 'right-ports',
    label: '右侧接口',
    position: [325, 36, -64],
    target: [176, 8.5, -66],
  },
  {
    id: 'top-keyboard',
    label: '键盘触控板',
    position: [0, 325, 205],
    target: [0, 12, 10],
    recommendedLidAngle: 118,
  },
  {
    id: 'display-notch',
    label: '屏幕与刘海',
    position: [0, 212, 178],
    target: [0, 205, -150],
    recommendedLidAngle: 108,
  },
  {
    id: 'speakers',
    label: '扬声器微孔',
    position: [-238, 128, 72],
    target: [-154, 12, -38],
    recommendedLidAngle: 116,
  },
  {
    id: 'hinge',
    label: '转轴与散热',
    position: [152, 34, -262],
    target: [0, 12, -120],
    recommendedLidAngle: 112,
  },
  {
    id: 'closed',
    label: '完全闭合',
    position: [295, 138, 365],
    target: [0, 8, 0],
    recommendedLidAngle: 0,
  },
  {
    id: 'bottom',
    label: '底部机身',
    position: [120, -285, 290],
    target: [0, 4, 0],
    recommendedLidAngle: 0,
  },
];

export interface HotspotDef {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  anchor: [number, number, number]; // local coords: either base or lid
  attachTo: 'base' | 'lid';
  cameraPreset: CameraPresetId;
  highlightKey: string;
}

export const PRODUCT_HOTSPOTS: HotspotDef[] = [
  {
    id: 'display',
    title: 'Liquid Retina XDR 显示屏',
    subtitle: '16.2 英寸 · 3456 × 2234 · ProMotion 120Hz',
    description:
      'mini-LED 背光带来 1,000,000:1 对比度、XDR 1000 尼特持续全屏与 1600 尼特 HDR 峰值亮度，户外 SDR 亮度最高可达 1000 尼特，可选配纳米纹理玻璃。',
    anchor: [0, 132, -0.5],
    attachTo: 'lid',
    cameraPreset: 'display-notch',
    highlightKey: 'screen-bezel',
  },
  {
    id: 'camera',
    title: '12MP Center Stage 摄像头',
    subtitle: '居中刘海模组 · 桌上视角',
    description:
      '内嵌于顶部黑色刘海区域，支持人物居中与桌上视角功能，具备 1080p 高清拍摄及计算视频图像信号处理能力。',
    anchor: [0, 238.5, -0.5],
    attachTo: 'lid',
    cameraPreset: 'display-notch',
    highlightKey: 'notch',
  },
  {
    id: 'keyboard',
    title: '背光妙控键盘',
    subtitle: '78 键美式布局 · 12 个全高功能键',
    description:
      '黑色阳极氧化下沉键盘槽配剪刀式结构键帽与柔和白色背光，包含全高功能键行、倒 T 形方向键与环境光传感器。',
    anchor: [-32, 14, -44],
    attachTo: 'base',
    cameraPreset: 'top-keyboard',
    highlightKey: 'keyboard',
  },
  {
    id: 'touch-id',
    title: 'Touch ID 触控电源键',
    subtitle: '独立圆形凹槽指纹感应器',
    description:
      '位于功能键行最右侧，轻点可在本演示中触发开机、锁屏或休眠唤醒联动。',
    anchor: [127, 14, -92],
    attachTo: 'base',
    cameraPreset: 'top-keyboard',
    highlightKey: 'touch-id',
  },
  {
    id: 'trackpad',
    title: 'Force Touch 触控板',
    subtitle: '大尺寸蚀刻玻璃面板',
    description:
      '精准定位玻璃面板与铝合金掌托间的微米级接缝。在本展示中可直接用指针在三维触控板内移动光标与模拟点击。',
    anchor: [0, 14, 67.5],
    attachTo: 'base',
    cameraPreset: 'top-keyboard',
    highlightKey: 'trackpad',
  },
  {
    id: 'speakers',
    title: '六扬声器音响系统',
    subtitle: '16 英寸专属宽幅微孔阵列',
    description:
      '配备四个振动抵消低音单元与两个高音单元，支持宽广立体声及杜比全景声空间音频播放。',
    anchor: [-157, 14, -44],
    attachTo: 'base',
    cameraPreset: 'speakers',
    highlightKey: 'speakers',
  },
  {
    id: 'magsafe',
    title: 'MagSafe 3 磁吸充电端口',
    subtitle: '支持 140W 快速充电',
    description:
      '位于机身左侧后部，采用磁吸导向凹槽与 5 枚镀金触点设计，搭配 140W USB-C 电源适配器实现快速充电。',
    anchor: [-178.5, 8.5, -91.5],
    attachTo: 'base',
    cameraPreset: 'left-ports',
    highlightKey: 'port-magsafe',
  },
  {
    id: 'thunderbolt',
    title: 'Thunderbolt 5 端口 × 3',
    subtitle: '最高 120Gb/s · DisplayPort 2.1 · USB 4',
    description:
      '2024 年款 M4 Pro 专属升级，机身左侧 2 个、右侧 1 个，支持双向高速数据传输、充电及多台高分辨率外接显示器。',
    anchor: [-178.5, 8.5, -60.2],
    attachTo: 'base',
    cameraPreset: 'left-ports',
    highlightKey: 'port-tb-left',
  },
  {
    id: 'hdmi',
    title: 'HDMI 端口',
    subtitle: '最高支持 8K@60Hz 或 4K@240Hz',
    description:
      '位于机身右侧靠近转轴位置，无需转接器即可直连专业监视器、电视与多声道音频设备。',
    anchor: [178.5, 8.5, -89.0],
    attachTo: 'base',
    cameraPreset: 'right-ports',
    highlightKey: 'port-hdmi',
  },
  {
    id: 'sdxc',
    title: 'SDXC 卡插槽',
    subtitle: '专业影像素材直读',
    description:
      '位于机身右侧靠前位置，方便摄影师与影视创作者高速导入高码率 RAW 照片与 ProRes 视频素材。',
    anchor: [178.5, 8.5, -42.0],
    attachTo: 'base',
    cameraPreset: 'right-ports',
    highlightKey: 'port-sdxc',
  },
];

export function formatStorage(gb: StorageOption): string {
  return gb >= 1024 ? `${gb / 1024}TB` : `${gb}GB`;
}
