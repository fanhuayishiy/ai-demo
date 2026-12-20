import { AssemblyMeta, PartSpec } from './types';

export const ASSEMBLIES: AssemblyMeta[] = [
  {
    id: 'truss_mss',
    nameZh: '集成主桁架与移动维修系统',
    nameEn: 'ITS & Mobile Servicing System',
    shortNameZh: '主桁架 / 机械臂',
    accentColor: '#94a3b8',
    descriptionZh: '横跨 109 米的太空骨架，集成电源母线、氨冷却管路、SARJ 追日转台与加拿大臂2 轨道维修系统。'
  },
  {
    id: 'power_thermal',
    nameZh: '太阳翼发电与热控散热系统',
    nameEn: 'Solar Arrays (SAW/iROSA) & EATCS',
    shortNameZh: '能源 / 热控',
    accentColor: '#d99b38',
    descriptionZh: '4 对 8 翼标志性琥珀金柔性太阳翼、新一代深蓝 iROSA 卷展式太阳翼及高反射白色氨冷散热翼。'
  },
  {
    id: 'usos',
    nameZh: '美国轨道段核心轴与节点',
    nameEn: 'US Orbital Segment (USOS)',
    shortNameZh: '美国段核心',
    accentColor: '#38bdf8',
    descriptionZh: '以和谐号、命运号、团结号构成前中段主轴，延伸出寻求号气闸舱、宁静号节点与穹顶全景观察舱。'
  },
  {
    id: 'intl_labs',
    nameZh: '国际合作实验舱（ESA / JAXA）',
    nameEn: 'International Partner Laboratories',
    shortNameZh: '欧日实验舱',
    accentColor: '#818cf8',
    descriptionZh: '对接于和谐号左右两舷的欧洲哥伦布实验舱与日本希望号实验舱体系（含舱外暴露平台与机械臂）。'
  },
  {
    id: 'ros',
    nameZh: '俄罗斯轨道段（ROS）',
    nameEn: 'Russian Orbital Segment',
    shortNameZh: '俄罗斯段',
    accentColor: '#f87171',
    descriptionZh: '以曙光号、星辰号为后向脊梁，提供轨道维持推进、姿态控制，并向天底延伸出科学号实验舱与码头号节点。'
  },
  {
    id: 'visiting',
    nameZh: '来访载人与货运航天器',
    nameEn: 'Visiting Crew & Cargo Spacecraft',
    shortNameZh: '来访飞船',
    accentColor: '#34d399',
    descriptionZh: '支持「常态在轨构型」与「满载轮换构型」切换，包含载人龙飞船、联盟号 MS、进步号 MS 与天鹅座货运飞船。'
  }
];

export const PART_SPECS: PartSpec[] = [
  // ==================== 1. ITS & MSS (10) ====================
  {
    id: 'truss_s0',
    assemblyId: 'truss_mss',
    nameZh: 'S0 中心主桁架',
    nameEn: 'Starboard Zero (S0) Truss',
    code: 'ITS-S0',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2002 (STS-110)',
    dimensions: '13.4 × 4.6 × 4.6 m',
    mass: '13,970 kg',
    volumeOrPowerLabel: '结构跨距',
    volumeOrPower: '中央枢纽 · 4 组钛合金 MTS 支架',
    summaryZh: 'S0 桁架通过四根高强度钛合金 MTS 撑杆直接锚固在命运号实验舱顶部，是整个 109 米集成主桁架的中心承力基座，并在前向面铺设移动运输车（MT）导轨。',
    highlightsZh: [
      '集成 4 套主电源/数据/氨制冷汇流接口，贯通左右舷全部桁架',
      '搭载 GPS 姿态测量天线阵列与脐带电缆管理系统',
      '作为加拿大臂2 轨道移动基座的中央通行段'
    ],
    featuredAnnotation: true,
    annotationPriority: 92
  },
  {
    id: 'truss_p1',
    assemblyId: 'truss_mss',
    nameZh: 'P1 左舷热控桁架',
    nameEn: 'Port 1 (P1) Thermal Truss',
    code: 'ITS-P1',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2002 (STS-113)',
    dimensions: '13.7 × 4.6 × 3.8 m',
    mass: '12,500 kg',
    volumeOrPowerLabel: '热控回路',
    volumeOrPower: 'EATCS Loop B · 氨泵模块',
    summaryZh: '对接于 S0 桁架左舷，承载 B 回路外部主动热控系统（EATCS）氨泵组件、热控散热翼旋转接头（TRRJ）以及舱外航天员使用的 CETA 轨道手推车。',
    highlightsZh: [
      '后向安装 TRRJ 旋转驱动机构，支撑 3 组白色 EATCS 散热翼',
      '前向导轨与 S0 无缝衔接，支持移动运输车向 P3 延伸',
      '内置 290 kg 无水液氨循环泵，排散美欧日加舱段废热'
    ]
  },
  {
    id: 'truss_s1',
    assemblyId: 'truss_mss',
    nameZh: 'S1 右舷热控桁架',
    nameEn: 'Starboard 1 (S1) Thermal Truss',
    code: 'ITS-S1',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2002 (STS-112)',
    dimensions: '13.7 × 4.6 × 3.8 m',
    mass: '12,500 kg',
    volumeOrPowerLabel: '热控回路',
    volumeOrPower: 'EATCS Loop A · S 波段通信',
    summaryZh: '对接于 S0 桁架右舷，与 P1 对称布置，负责 A 回路液氨热控循环与右舷 3 组白色 EATCS 辐射散热翼驱动，并搭载 S 波段通信天线与 CETA 轨道车。',
    highlightsZh: [
      '通过右舷 TRRJ 使白色散热翼在日照期自动侧对太阳',
      '搭载氮气增压箱与外部相机云台，辅助机械臂作业监视',
      '为右舷太阳翼桁架提供主供电母线与结构过渡'
    ]
  },
  {
    id: 'truss_p3p4',
    assemblyId: 'truss_mss',
    nameZh: 'P3/P4 左舷太阳翼桁架与 SARJ',
    nameEn: 'Port 3/4 Truss & Port SARJ',
    code: 'ITS-P3/P4',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2006 (STS-115)',
    dimensions: '13.8 × 4.8 × 4.5 m',
    mass: '15,824 kg',
    volumeOrPowerLabel: '旋转自由度',
    volumeOrPower: '360° Alpha 连续追日 · 含 P4 PVTCS',
    summaryZh: '由非旋转段 P3、直径 3.2 米的左舷太阳阿尔法旋转接头（Port SARJ）和旋转光伏段 P4 组成，负责驱动整个左舷外段（P4/P5/P6）绕桁架轴 360° 连续追日，并挂载白色 P4 光伏散热翼（PVTCS）。',
    highlightsZh: [
      'Port SARJ 为全站核心 α 轴转盘，内含电滑环传输数十千瓦电力',
      'P4 综合电子组件（IEA）集成锂离子电池与直流稳压器',
      '自带 13.6 m × 3.1 m 白色 7 片式 PVTCS 光伏专用散热翼'
    ]
  },
  {
    id: 'truss_s3s4',
    assemblyId: 'truss_mss',
    nameZh: 'S3/S4 右舷太阳翼桁架与 SARJ',
    nameEn: 'Starboard 3/4 Truss & Stbd SARJ',
    code: 'ITS-S3/S4',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2007 (STS-117)',
    dimensions: '13.8 × 4.8 × 4.5 m',
    mass: '15,824 kg',
    volumeOrPowerLabel: '旋转自由度',
    volumeOrPower: '360° Alpha 连续追日 · 含 S4 PVTCS',
    summaryZh: '右舷对称主发电桁架组件，包含 S3 外部载荷挂点（PAS）、直径 3.2 米右舷 SARJ 驱动环、S4 光伏集成电子箱与 S4 白色 PVTCS 散热翼。',
    highlightsZh: [
      'S3 外挂平台搭载了阿尔法磁谱仪（AMS-02）等大型空间物理载荷',
      'Stbd SARJ 驱动 S4/S5/S6 同步绕 X 轴跟踪太阳高度角',
      '配置 13.6 m 白色 PVTCS 辐射器，维持蓄电池工作在理想温区'
    ]
  },
  {
    id: 'truss_p5p6',
    assemblyId: 'truss_mss',
    nameZh: 'P5/P6 左舷远端桁架',
    nameEn: 'Port 5 Spacer & Port 6 Truss',
    code: 'ITS-P5/P6',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2000 / 2006 (STS-97/116)',
    dimensions: '13.4 × 4.5 × 4.5 m',
    mass: '17,690 kg',
    volumeOrPowerLabel: '翼展端距',
    volumeOrPower: '距中心 54.5 m · 含 P6 PVTCS',
    summaryZh: '由 3.4 米长的 P5 过渡间距桁架与空间站最早入轨的 P6 远端光伏桁架组成。P5 的精确间距确保 P4 与 P6 太阳翼在全角度 BGA 旋转时永不碰撞，P6 端头并部署白色 PVTCS 光伏散热翼。',
    highlightsZh: [
      'P6 曾于 2000 年临时架设在 Z1 顶上，2007 年由机械臂整体迁移至左舷远端',
      'P5 间距段提供 2.1 米以上安全余量，保障双翼 360° BGA 无干涉旋转',
      '托管空间站首批安装 iROSA 卷展式太阳翼的 2B/4B 电源通道'
    ]
  },
  {
    id: 'truss_s5s6',
    assemblyId: 'truss_mss',
    nameZh: 'S5/S6 右舷远端桁架',
    nameEn: 'Starboard 5 Spacer & Starboard 6 Truss',
    code: 'ITS-S5/S6',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2007 / 2009 (STS-118/119)',
    dimensions: '13.4 × 4.5 × 4.5 m',
    mass: '15,960 kg',
    volumeOrPowerLabel: '翼展端距',
    volumeOrPower: '距中心 54.5 m · 含 S6 PVTCS',
    summaryZh: 'S5 间距桁架与 S6 远端光伏桁架共同构成 109 米主桁架的右舷末端。2009 年 STS-119 安装 S6 后，国际空间站主桁架与 4 对主太阳翼首次实现完全对称满配。',
    highlightsZh: [
      '内含 1B/3B 双通道锂电池储能与直流配电总线',
      '内置 7 片式白色 S6 光伏散热翼，随右舷 SARJ 同步旋转',
      '使空间站全桁架横向翼展达到标志性的 108.9 米'
    ]
  },
  {
    id: 'mss_mbs',
    assemblyId: 'truss_mss',
    nameZh: '移动基座系统（MBS）',
    nameEn: 'Mobile Base System',
    code: 'MSS-MBS',
    agency: 'CSA',
    agencyLabelZh: 'CSA · 加拿大航天局',
    launchYear: '2002 (STS-111)',
    dimensions: '5.7 × 4.5 × 2.9 m',
    mass: '1,450 kg',
    volumeOrPowerLabel: '轨道行程',
    volumeOrPower: '沿 S0/P1/S1/P3/S3 轨道滑行 ~84 m',
    summaryZh: '安装于移动运输车（MT）之上的工作平台，可在主桁架前向导轨上沿左/右舷长距离机动，设有 4 个标准供电数据抓手接口（PDGF），为加拿大臂2 和 Dextre 提供移动“底座”。',
    highlightsZh: [
      '可承载重达 20 吨的桁架舱段或大型在轨替换单元（ORU）',
      '配置载荷临时停放架与太空行走工具挂接点',
      '实现机械臂“尺蠖步态”与长距离轨道巡检的完美结合'
    ]
  },
  {
    id: 'mss_canadarm2',
    assemblyId: 'truss_mss',
    nameZh: '加拿大臂2（SSRMS）',
    nameEn: 'Canadarm2 / SSRMS',
    code: 'MSS-SSRMS',
    agency: 'CSA',
    agencyLabelZh: 'CSA · 加拿大航天局',
    launchYear: '2001 (STS-100)',
    dimensions: '全长 17.6 m · 臂径 0.35 m',
    mass: '1,800 kg',
    volumeOrPowerLabel: '最大抓取质量',
    volumeOrPower: '116,000 kg · 7 自由度',
    summaryZh: '国际空间站的核心七自由度大型柔性机械臂，两端装有完全对称的闭锁末端执行器（LEE），既能固定在移动基座上作业，也能在空间站外部各 PDGF 节点间“像尺蠖一样翻滚爬行”。',
    highlightsZh: [
      '可执行自由飞行的天鹅座、龙飞船等货运飞船在轨精准捕获停泊',
      '7 个旋转关节提供冗余避障姿态，覆盖全站绝大多数外部维修点',
      '配备 4 路高清照明摄像机，由穹顶舱或地面控制中心遥控操作'
    ],
    featuredAnnotation: true,
    annotationPriority: 86
  },
  {
    id: 'mss_dextre',
    assemblyId: 'truss_mss',
    nameZh: '双臂灵巧机械手（Dextre）',
    nameEn: 'Special Purpose Dexterous Manipulator',
    code: 'MSS-SPDM',
    agency: 'CSA',
    agencyLabelZh: 'CSA · 加拿大航天局',
    launchYear: '2008 (STS-123)',
    dimensions: '高 3.7 m · 双臂各长 3.5 m',
    mass: '1,662 kg',
    volumeOrPowerLabel: '自由度',
    volumeOrPower: '双臂共 15 自由度 · 力矩感知',
    summaryZh: '俗称“空间站太空维修工”的双臂精密机器人，可安装在加拿大臂2 末端或停泊于 MBS，具备毫米级力反馈与自动换刀能力，大幅减少航天员高风险舱外太空行走次数。',
    highlightsZh: [
      '单臂长 3.51 m，末端集成微动电动扳手、相机与照明灯',
      '具备“触觉”力矩传感器，可安全拔插高压蓄电池与液氨泵模块',
      '底部自带工具箱，存放多型专用舱外维护工具'
    ]
  },

  // ==================== 2. POWER & THERMAL (5) ====================
  {
    id: 'saw_p6',
    assemblyId: 'power_thermal',
    nameZh: 'P6 双翼太阳翼与双 iROSA（2B/4B）',
    nameEn: 'P6 Solar Array Wings 2B/4B + iROSA',
    code: 'SAW-2B/4B',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2000 / iROSA 2021',
    dimensions: '翼展 73.0 × 11.5 m（双翼）',
    mass: '2,176 kg + 2×340 kg iROSA',
    volumeOrPowerLabel: '额定发电',
    volumeOrPower: '~55 kW（含 2B/4B 双 iROSA 增容）',
    summaryZh: '位于左舷最外端的 P6 双翼琥珀金聚酰亚胺柔性太阳翼（通道 2B 与 4B），每翼长 35 m，由中央可展开格构桅杆张紧；2021 年 6 月率先在前侧以 10° 仰角加装了首批两翼深蓝 iROSA 卷展式太阳翼。',
    highlightsZh: [
      '配有独立 BGA（贝塔云台），与 Port SARJ 组成双自由度全自动追日机构',
      '琥珀金 Kapton 薄膜基底配合硅光伏电池，构筑 ISS 最具辨识度的外观',
      '前侧 10° 倾角安装的深蓝 iROSA（18.2×6 m）单翼额外提供 20+ kW 高效电力'
    ],
    featuredAnnotation: true,
    annotationPriority: 95
  },
  {
    id: 'saw_p4',
    assemblyId: 'power_thermal',
    nameZh: 'P4 双翼太阳翼与 4A iROSA（2A/4A）',
    nameEn: 'P4 Solar Array Wings 2A/4A + 4A iROSA',
    code: 'SAW-2A/4A',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2006 / iROSA 2022',
    dimensions: '翼展 73.0 × 11.5 m（双翼）',
    mass: '2,176 kg + 340 kg iROSA',
    volumeOrPowerLabel: '额定发电',
    volumeOrPower: '~46 kW（4A 已部署 iROSA，2A 保留原翼展示）',
    summaryZh: '安装于 P4 桁架内侧的 2A/4A 琥珀金双翼太阳翼。4A 通道已于 2022 年 12 月升级深蓝 iROSA 卷展翼，而 2A 翼保留经典全幅琥珀金光伏阵面，清晰展现新旧两代光伏技术同框对比。',
    highlightsZh: [
      '通过 BGA 绕桅杆轴调节 β 倾角，确保电池阵面始终正对太阳',
      '与 P6 太阳翼保持 2.1 米以上全角旋转净空，杜绝干涉阴影',
      '为美欧日实验舱提供 160 V 直流一次电源'
    ]
  },
  {
    id: 'saw_s4',
    assemblyId: 'power_thermal',
    nameZh: 'S4 双翼太阳翼与双 iROSA（1A/3A）',
    nameEn: 'S4 Solar Array Wings 1A/3A + iROSA',
    code: 'SAW-1A/3A',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2007 / iROSA 2022–2023',
    dimensions: '翼展 73.0 × 11.5 m（双翼）',
    mass: '2,176 kg + 2×340 kg iROSA',
    volumeOrPowerLabel: '额定发电',
    volumeOrPower: '~55 kW（含 1A/3A 双 iROSA）',
    summaryZh: '右舷内侧 S4 桁架承载的 1A/3A 双翼柔性太阳翼，分别于 2022 年底（3A）与 2023 年 6 月（1A）完成新型深蓝高效 iROSA 卷展式太阳翼部署，显著提升右舷供电冗余。',
    highlightsZh: [
      '深蓝三结砷化镓 iROSA 电池转换效率超 30%，靠复合材料张力梁自动卷展',
      'iROSA 支架以 10° 仰角偏移安装在原桅杆筒基座上，与原翼零接触',
      '配合 Stbd SARJ 与 BGA 双轴伺服机构，全轨道周期高效发电'
    ]
  },
  {
    id: 'saw_s6',
    assemblyId: 'power_thermal',
    nameZh: 'S6 双翼太阳翼与 1B iROSA（1B/3B）',
    nameEn: 'S6 Solar Array Wings 1B/3B + 1B iROSA',
    code: 'SAW-1B/3B',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2009 / iROSA 2023',
    dimensions: '翼展 73.0 × 11.5 m（双翼）',
    mass: '2,176 kg + 340 kg iROSA',
    volumeOrPowerLabel: '额定发电',
    volumeOrPower: '~46 kW（1B 已部署 iROSA，3B 保留原翼展示）',
    summaryZh: '位于右舷最远端的 1B/3B 双翼柔性太阳翼。1B 翼于 2023 年 6 月加装深蓝 iROSA 卷展太阳翼，与左舷 P6 构成空间站壮观的 109 米对称翼展轮廓。',
    highlightsZh: [
      '全站 8 翼 SAW 原始铺展面积约 2,500 m²，升级 iROSA 后全站发电突破 215 kW',
      '采用轻量化抗原子氧涂层，抵御 400 km 低轨恶劣太空环境',
      '翼尖配有防撞与张力监测靶标，便于舱外光学监测'
    ],
    featuredAnnotation: true,
    annotationPriority: 94
  },
  {
    id: 'rad_eatcs',
    assemblyId: 'power_thermal',
    nameZh: '主热控白色散热翼阵列（P1/S1 EATCS）',
    nameEn: 'EATCS White Thermal Control Radiators',
    code: 'EATCS-P1/S1',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2002 (STS-112/113)',
    dimensions: '6 组 × (13.5 × 3.2 m) 折叠 8 片式',
    mass: '6 × 1,123 kg',
    volumeOrPowerLabel: '排热能力',
    volumeOrPower: '70 kW · Z-93 航天白色高发射率涂层',
    summaryZh: '对称部署于 P1 与 S1 桁架后向的 6 组大型折叠热控辐射散热翼。表面喷涂高反射率、高红外发射率的航天白色 Z-93 热控涂层（绝非黑色太阳能板），内部循环液氨将舱内废热辐射至深空。',
    highlightsZh: [
      '白色 Z-93 涂层太阳吸收率极低（<0.15）而红外发射率高达 0.91',
      '通过 TRRJ 旋转接头实时调节 γ 角，日照期侧对太阳、阴影期正对深空',
      '与 P4/P6/S4/S6 的白色光伏散热翼（PVTCS）共同守护全站热平衡'
    ],
    featuredAnnotation: true,
    annotationPriority: 84
  },

  // ==================== 3. USOS (9) ====================
  {
    id: 'usos_harmony',
    assemblyId: 'usos',
    nameZh: '和谐号节点舱（Node 2 / Harmony）',
    nameEn: 'Harmony (Node 2) + PMA-2/3 & IDA-2/3',
    code: 'NODE-2',
    agency: 'NASA',
    agencyLabelZh: 'NASA / ESA（意大利泰雷兹制造）',
    launchYear: '2007 (STS-120)',
    dimensions: '长 6.71 m × 直径 4.48 m',
    mass: '14,288 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '70 m³ · 6 个 CBM 对接口',
    summaryZh: '美国轨道段前向核心枢纽，串联命运号、欧洲哥伦布与日本希望号三大实验舱；前向与天顶分别延伸出 PMA-2/IDA-2 和 PMA-3/IDA-3 国际对接适配器，是 SpaceX 龙飞船的主要对接门户。',
    highlightsZh: [
      '内置 4 个乘员睡眠隔间与电源/冷气/数据分配机柜',
      '前向 IDA-2 与天顶 IDA-3 采用国际对接系统标准（IDSS），支持全自动交会对接',
      '天底 CBM 接口同样可用于停泊商业货运飞船'
    ],
    featuredAnnotation: true,
    annotationPriority: 96
  },
  {
    id: 'usos_destiny',
    assemblyId: 'usos',
    nameZh: '命运号实验舱（Destiny）',
    nameEn: 'U.S. Laboratory Destiny',
    code: 'US-LAB',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2001 (STS-98)',
    dimensions: '长 8.53 m × 直径 4.27 m',
    mass: '14,515 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '104.8 m³ · 24 个国际标准机柜',
    summaryZh: '位于 S0 主桁架正下方的美国核心科研实验室与美段指挥控制中枢。舱体外壳采用高强度铝镁合金微流星体/碎片防护装甲（Whipple 护盾），天底面嵌有著名的 51 厘米光学级对地观测科学窗。',
    highlightsZh: [
      '顶部直接承托 S0 中心主桁架，是全站结构与坐标系的几何核心',
      '容纳生命科学、微重力材料、流体物理与医学研究机柜',
      '天底面的 WORF 光学窗口配备可开闭舱外防碎片保护盖'
    ],
    featuredAnnotation: true,
    annotationPriority: 98
  },
  {
    id: 'usos_unity',
    assemblyId: 'usos',
    nameZh: '团结号节点舱（Node 1 / Unity）',
    nameEn: 'Unity (Node 1) & Z1 Truss',
    code: 'NODE-1',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '1998 (STS-88)',
    dimensions: '长 5.47 m × 直径 4.57 m',
    mass: '11,612 kg (+ Z1 8,755 kg)',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '42.5 m³ · 联结美俄两大舱段',
    summaryZh: '空间站首个发射入轨的美国组件，承担美俄两大轨道段之间的中枢桥梁角色：前接命运号，后经 PMA-1 连接俄罗斯曙光号，左右分别对接宁静号与寻求号，顶部架设搭载 4 台控制力矩陀螺（CMG）的 Z1 桁架，天底口供天鹅座货运飞船停泊。',
    highlightsZh: [
      '顶部 Z1 桁架内置 4 台大型控制力矩陀螺，不消耗推进剂即可维持全站姿态',
      '舱内是全体航天员日常聚餐与社交的“空间站餐厅”',
      '2015 年 PMM 迁至宁静号后，团结号天底口成为天鹅座飞船专用泊位'
    ]
  },
  {
    id: 'usos_pmm',
    assemblyId: 'usos',
    nameZh: '莱昂纳多永久多功能舱（PMM）',
    nameEn: 'Permanent Multipurpose Module Leonardo',
    code: 'PMM',
    agency: 'NASA',
    agencyLabelZh: 'NASA / ASI（意大利航天局）',
    launchYear: '2011 (STS-133)',
    dimensions: '长 6.60 m × 直径 4.48 m',
    mass: '4,428 kg（干重）',
    volumeOrPowerLabel: '储物容积',
    volumeOrPower: '70 m³ · 增强型碎片防护装甲',
    summaryZh: '由多用途后勤舱改造而成的永久在轨储藏舱。2011 年最初安装于团结号天底口，2015 年 5 月由加拿大臂2 迁移至宁静号前向对接口（与命运号平行并列），从而腾出团结号天底口供商业货运飞船停泊。',
    highlightsZh: [
      '外壳加装升级版 Nextel/Kevlar 微流星体复合防护层以适应长期在轨',
      '内部可容纳 16 个标准存储机柜，存放备件、食品与实验耗材',
      '最新在轨构型中紧邻命运号左舷并排布置，与 P1 桁架间保持精确净空'
    ]
  },
  {
    id: 'usos_quest',
    assemblyId: 'usos',
    nameZh: '寻求号联合气闸舱（Quest）',
    nameEn: 'Quest Joint Airlock',
    code: 'AIRLOCK',
    agency: 'NASA',
    agencyLabelZh: 'NASA · 美国国家航空航天局',
    launchYear: '2001 (STS-104)',
    dimensions: '长 5.50 m × 直径 4.00 m',
    mass: '6,064 kg（不含高压储罐）',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '34 m³ · 4 个高压氧/氮球罐',
    summaryZh: '对接于团结号右舷的美国段主要太空行走（EVA）出舱气闸，由大型设备舱与细长乘员舱两段组成，舱外显著环绕着 4 个高强度碳纤维缠绕高压氧气与氮气球形储罐。',
    highlightsZh: [
      '兼容美国 EMU 与俄罗斯海鹰号两套舱外航天服维护与充气',
      '支持“宿营减压”排氮流程，显著缩短出舱准备时间',
      '外部 4 个直径约 0.9 米的标志性高压气球罐为全站补给呼吸与增压气体'
    ]
  },
  {
    id: 'usos_tranquility',
    assemblyId: 'usos',
    nameZh: '宁静号节点舱（Node 3 / Tranquility）',
    nameEn: 'Tranquility (Node 3)',
    code: 'NODE-3',
    agency: 'NASA',
    agencyLabelZh: 'NASA / ESA（意大利泰雷兹制造）',
    launchYear: '2010 (STS-130)',
    dimensions: '长 6.71 m × 直径 4.48 m',
    mass: '19,000 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '70 m³ · 环控生保与健身中心',
    summaryZh: '对接于团结号左舷的生命保障与多功能枢纽节点舱，集中布置水回收、制氧、二氧化碳清除（ECLSS）与先进抗阻锻炼设备，并在四周挂载穹顶舱、PMM 莱昂纳多、BEAM 充气舱与主教商业气闸舱。',
    highlightsZh: [
      '天底挂载 7 窗穹顶舱（Cupola），是航天员观测地球与操作机械臂的圣地',
      '前向对接 PMM、后向对接 BEAM 充气舱、左舷端头对接 Bishop 气闸舱',
      '尿液回收制纯水系统循环率高达 98%，保障长期载人驻留'
    ]
  },
  {
    id: 'usos_cupola',
    assemblyId: 'usos',
    nameZh: '穹顶舱（Cupola 全景观察舱）',
    nameEn: 'Cupola Observation Module',
    code: 'CUPOLA',
    agency: 'ESA',
    agencyLabelZh: 'ESA · 欧洲空间局',
    launchYear: '2010 (STS-130)',
    dimensions: '底径 2.95 m × 高 1.50 m',
    mass: '1,880 kg',
    volumeOrPowerLabel: '全景视窗',
    volumeOrPower: '7 扇熔融石英窗（含 80 cm 圆形主窗）',
    summaryZh: '倒挂在宁静号天底面、直面蓝色地球的穹顶形 360° 全景观察舱。由 1 扇直径 80 厘米的中央圆形窗与 6 扇环形梯形侧窗组成，每扇窗均配备四层防碎片石英玻璃与可手动开合的外部金属护窗百叶。',
    highlightsZh: [
      '拥有人类航天史上在轨使用的最大单块光学观测窗',
      '内设加拿大臂2 机器人工作站（RWS），可目视引导货运飞船捕获',
      '非观测期间关闭外部护窗百叶，抵御微流星体与空间碎片高速撞击'
    ],
    featuredAnnotation: true,
    annotationPriority: 97
  },
  {
    id: 'usos_beam',
    assemblyId: 'usos',
    nameZh: '毕格罗充气活动舱（BEAM）',
    nameEn: 'Bigelow Expandable Activity Module',
    code: 'BEAM',
    agency: 'BIGELOW',
    agencyLabelZh: 'NASA / Bigelow Aerospace',
    launchYear: '2016 (CRS-8)',
    dimensions: '展开长 4.01 m × 直径 3.23 m',
    mass: '1,413 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '16.0 m³ · 柔性织物膨胀结构',
    summaryZh: '对接于宁静号后向接口的充气式柔性空间站试验舱。发射时折叠塞入龙飞船尾舱，入轨充气后体积扩大近 5 倍，多层 Vectran 凯夫拉织物外壳表现出卓越的抗辐射与微流星体防护性能。',
    highlightsZh: [
      '原定 2 年技术验证期，因表现优异现已转为永久在轨储物与监测舱',
      '外表面呈标志性米白色缝合柔性织物与防撞束带纹理',
      '为未来月球门户与火星栖息地的柔性充气舱段积累了关键在轨数据'
    ]
  },
  {
    id: 'usos_bishop',
    assemblyId: 'usos',
    nameZh: '主教商业气闸舱（Bishop）',
    nameEn: 'Nanoracks Bishop Airlock',
    code: 'BISHOP',
    agency: 'NANORACKS',
    agencyLabelZh: 'Nanoracks / Voyager Space',
    launchYear: '2020 (CRS-21)',
    dimensions: '高 1.80 m × 直径 2.01 m',
    mass: '1,059 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '3.99 m³ · 商业载荷部署气闸',
    summaryZh: '对接于宁静号左舷端头的全球首个永久性商业空间站气闸舱，外形呈流线型钟罩状。可由加拿大臂2 整体摘下并移动至外部作业区，单次部署卫星与外部载荷的容积是希望号气闸的 5 倍。',
    highlightsZh: [
      '支持立方星批量释放、舱外仪器托管以及大型太空垃圾袋精准弹射再入',
      '钟罩顶部配置标准抓取接口，允许加拿大臂2 直接拎起进行气闸作业',
      '标志着近地轨道商业化基础设施运营迈入全新阶段'
    ]
  },

  // ==================== 4. INTERNATIONAL LABS (5) ====================
  {
    id: 'lab_columbus',
    assemblyId: 'intl_labs',
    nameZh: '哥伦布实验舱（Columbus）',
    nameEn: 'ESA Columbus Laboratory',
    code: 'COL-ESA',
    agency: 'ESA',
    agencyLabelZh: 'ESA · 欧洲空间局',
    launchYear: '2008 (STS-122)',
    dimensions: '长 6.87 m × 直径 4.48 m',
    mass: '10,300 kg（干重）',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '75 m³ · 10 个有效载荷机柜',
    summaryZh: '欧洲空间局对国际空间站的最大单项贡献，永久对接于和谐号右舷。舱内集成了生物实验室、流体科学实验室与人体生理研究设施，右舷端头外挂 Bartolomeo 商业舱外载荷平台。',
    highlightsZh: [
      '舱体显著喷涂 ESA 欧盟与欧洲空间局弧面标识及精密铝装甲接缝',
      '右舷端头配置 4 套外部暴露挂点（CEPF）与 Bartolomeo 平台',
      '由德国慕尼黑奥伯帕芬霍芬的哥伦布控制中心（Col-CC）直接管控'
    ],
    featuredAnnotation: true,
    annotationPriority: 91
  },
  {
    id: 'lab_kibo_pm',
    assemblyId: 'intl_labs',
    nameZh: '希望号主加压实验舱（Kibo PM）',
    nameEn: 'JAXA Kibo Pressurized Module',
    code: 'JEM-PM',
    agency: 'JAXA',
    agencyLabelZh: 'JAXA · 日本宇宙航空研究开发机构',
    launchYear: '2008 (STS-124)',
    dimensions: '长 11.19 m × 直径 4.40 m',
    mass: '14,800 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '100 m³ · 全站最大单体实验舱',
    summaryZh: '对接于和谐号左舷的日本实验舱主体，也是整个国际空间站单体加压容积最大的实验舱。内部可容纳 23 个标准机柜，端头设有专用小型科学气闸，可不依赖太空行走直接向外部暴露平台递送实验载荷。',
    highlightsZh: [
      '作为“希望号”四件套核心，顶部对接 ELM-PS，外端衔接 JEM-EF 平台',
      '内置独立科学载荷气闸，经常用于批量部署超小型立方体卫星',
      '舱壁带有标志性 JAXA 标识与日文「きぼう / KIBO」弧面涂装'
    ],
    featuredAnnotation: true,
    annotationPriority: 93
  },
  {
    id: 'lab_kibo_elm',
    assemblyId: 'intl_labs',
    nameZh: '希望号实验后勤舱（Kibo ELM-PS）',
    nameEn: 'Kibo Experiment Logistics Module',
    code: 'JEM-ELM-PS',
    agency: 'JAXA',
    agencyLabelZh: 'JAXA · 日本宇宙航空研究开发机构',
    launchYear: '2008 (STS-123)',
    dimensions: '高 4.20 m × 直径 4.40 m',
    mass: '4,200 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '32 m³ · 8 个机柜储运空间',
    summaryZh: '垂直架设在希望号主加压舱（PM）天顶接口上的圆柱形后勤存储舱，被称为希望号的“阁楼”，专门存放实验样品、工具与备品机柜。',
    highlightsZh: [
      '2008 年先于主舱发射并曾临时停泊在和谐号天顶口，后由机械臂移至 Kibo 顶部',
      '与主舱共用环控生保系统，垂直空间高度利用',
      '顶部与 P1 桁架保持近 4 米安全横向净空'
    ]
  },
  {
    id: 'lab_kibo_ef',
    assemblyId: 'intl_labs',
    nameZh: '希望号舱外暴露设施（JEM-EF）',
    nameEn: 'Kibo Exposed Facility ("Space Porch")',
    code: 'JEM-EF',
    agency: 'JAXA',
    agencyLabelZh: 'JAXA · 日本宇宙航空研究开发机构',
    launchYear: '2009 (STS-127)',
    dimensions: '5.6 × 5.0 × 4.0 m',
    mass: '4,100 kg',
    volumeOrPowerLabel: '外部载荷位',
    volumeOrPower: '12 个标准 EFU 舱外暴露挂载位',
    summaryZh: '对接在希望号主舱左舷外端的标志性箱式“太空露台”，直接面向真空、微重力与强太阳辐射环境，提供供电、液冷与高速数据总线，搭载 MAXI 全天 X 射线监视器、CALET 宇宙线探测器等旗舰载荷。',
    highlightsZh: [
      '空间站独一无二的大型模块化暴露实验平台，支持多国载荷即插即用',
      '通过 Kibo 气闸与 JEMRMS 机械臂协同，无需出舱即可更换舱外实验箱',
      '平台四周布置标准热控百叶与光学标定靶标'
    ]
  },
  {
    id: 'lab_kibo_rms',
    assemblyId: 'intl_labs',
    nameZh: '希望号机械臂系统（JEMRMS）',
    nameEn: 'JEM Remote Manipulator System',
    code: 'JEMRMS',
    agency: 'JAXA',
    agencyLabelZh: 'JAXA · 日本宇宙航空研究开发机构',
    launchYear: '2008 (STS-124)',
    dimensions: '主臂 10.0 m + 精巧小臂 2.2 m',
    mass: '780 kg',
    volumeOrPowerLabel: '最大载荷',
    volumeOrPower: '7,000 kg（主臂）· 6 自由度',
    summaryZh: '安装于希望号主加压舱外端后上角的日本专用 6 自由度机械臂系统，由 10 米主臂（MA）与可套接在末端的 2.2 米灵巧小臂（SFA）组成，专职服务希望号气闸与 JEM-EF 露台载荷搬运。',
    highlightsZh: [
      '航天员可在希望号舱内通过专用观测窗与控制台直接操纵',
      '具备独立部署立方星弹射器的精密夹持能力',
      '与加拿大臂2、欧洲机械臂共同组成空间站三大机械臂体系'
    ]
  },

  // ==================== 5. RUSSIAN ORBITAL SEGMENT (8) ====================
  {
    id: 'ros_pma1',
    assemblyId: 'ros',
    nameZh: 'PMA-1 锥形对接适配器',
    nameEn: 'Pressurized Mating Adapter 1',
    code: 'PMA-1',
    agency: 'NASA',
    agencyLabelZh: 'NASA / Roscosmos 联结接口',
    launchYear: '1998 (STS-88)',
    dimensions: '长 1.86 m × 直径 1.3–1.9 m',
    mass: '1,589 kg',
    volumeOrPowerLabel: '连接功能',
    volumeOrPower: '美段 CBM ↔ 俄段 APAS-95 转换',
    summaryZh: '永久串联美国团结号（Unity）后向接口与俄罗斯曙光号（Zarya）前向球形节点的倾斜锥形加压通道，是国际空间站美俄两大标准体系的物理“咽喉要道”。',
    highlightsZh: [
      '内部铺设跨段直流电源转换线缆、以太网与音频通信总线',
      '外壳包覆多层隔热材料（MLI）与微流星体防护套筒',
      '1998 年 12 月首次将美俄首两舱在轨锁紧，标志 ISS 正式诞生'
    ]
  },
  {
    id: 'ros_zarya',
    assemblyId: 'ros',
    nameZh: '曙光号功能货舱（Zarya / FGB）',
    nameEn: 'Zarya Functional Cargo Block',
    code: 'ROS-FGB',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '1998 (质子-K)',
    dimensions: '长 12.56 m × 最大径 4.10 m',
    mass: '19,323 kg（干重）',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '71.5 m³ · 16 组外部燃料储箱',
    summaryZh: '1998 年 11 月 20 日发射的国际空间站首个入轨舱段，由美国出资、俄罗斯赫鲁尼切夫中心基于礼炮/TKS 架构建造。早期提供供电与变轨推进，如今承担燃料储备、物资存储与主干通道任务。',
    highlightsZh: [
      '前向球形节点天底口对接黎明号（Rassvet），外侧保留已收拢折叠的早期太阳翼翼盒',
      '外部环绕 16 个圆柱形推进剂储箱，可向星辰号输送多达 6 吨推进剂',
      '舱体包覆经典俄式灰绿/米白色热控毯与散热环带'
    ]
  },
  {
    id: 'ros_zvezda',
    assemblyId: 'ros',
    nameZh: '星辰号服务舱（Zvezda）',
    nameEn: 'Zvezda Service Module',
    code: 'ROS-SM',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '2000 (质子-K)',
    dimensions: '长 13.10 m × 翼展 29.7 m',
    mass: '20,320 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '75 m³ · 主推进与轨道维持核心',
    summaryZh: '俄罗斯轨道段的核心生活、指挥与动力中枢，结构沿袭和平号核心舱。自带跨度近 30 米的双刚性深蓝太阳翼与尾部双主发动机构型，承担全站周期性轨道抬升与太空碎片规避机动。',
    highlightsZh: [
      '前向球形过渡舱天顶接探索号（Poisk）、天底接科学号（Nauka）',
      '尾部对接端口常年停靠进步号货运飞船，辅助执行全站抬轨与燃料加注',
      '内含俄罗斯段乘员卧舱、环控生保系统与对地观测舷窗'
    ],
    featuredAnnotation: true,
    annotationPriority: 95
  },
  {
    id: 'ros_nauka',
    assemblyId: 'ros',
    nameZh: '科学号多功能实验舱（Nauka / MLM）',
    nameEn: 'Nauka Multipurpose Laboratory Module',
    code: 'ROS-MLM',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '2021 (质子-M)',
    dimensions: '长 13.12 m × 最大径 4.25 m',
    mass: '20,357 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '80.9 m³ · 含双太阳翼与科学气闸',
    summaryZh: '2021 年 7 月取代码头舱（Pirs）垂直对接于星辰号天底口的大型俄罗斯现代实验舱，显著拓展了俄段科研空间、乘员卧舱与环控生保冗余，自带 23.9 米翼展刚性太阳翼与外部热控散热器。',
    highlightsZh: [
      '舱体外部挂载 11.3 米长的欧洲机械臂（ERA）及其工作基座',
      '配有一套小型科学载荷气闸，2023 年通过出舱作业转移安装至前侧',
      '天底端头永久对接码头号六通球形节点舱（Prichal）'
    ],
    featuredAnnotation: true,
    annotationPriority: 88
  },
  {
    id: 'ros_era',
    assemblyId: 'ros',
    nameZh: '欧洲机械臂（ERA）',
    nameEn: 'European Robotic Arm',
    code: 'ROS-ERA',
    agency: 'ESA',
    agencyLabelZh: 'ESA · 欧洲空间局（服务俄罗斯段）',
    launchYear: '2021 (随科学号入轨)',
    dimensions: '全长 11.3 m · 有效臂展 9.7 m',
    mass: '630 kg',
    volumeOrPowerLabel: '最大载荷',
    volumeOrPower: '8,000 kg · 7 自由度双对称末端',
    summaryZh: '由欧洲空间局研制并随科学号一起发射的俄罗斯段专属大型智能机械臂，采用碳纤维轻量化对称双端设计，能在科学号与星辰号表面基点间“手递手”自主跨步移动。',
    highlightsZh: [
      '填补加拿大臂2 无法触及俄罗斯轨道段的作业盲区',
      '支持舱内、舱外及地面三种控制模式，定位精度达 5 毫米',
      '已完成科学号外部散热器与科学气闸的机械臂搬运安装任务'
    ]
  },
  {
    id: 'ros_prichal',
    assemblyId: 'ros',
    nameZh: '码头号球形节点舱（Prichal / UM）',
    nameEn: 'Prichal Nodal Module',
    code: 'ROS-UM',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '2021 (联盟-2.1b)',
    dimensions: '长 4.91 m × 球体径 3.30 m',
    mass: '3,890 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '19.0 m³ · 六向球形对接节点',
    summaryZh: '对接于科学号实验舱天底口的球形六通节点舱，外观极具辨识度。除顶部永久连接科学号外，其余 5 个方向均配有全自动对接口，现为联盟号载人飞船与进步号飞船的常用停泊枢纽。',
    highlightsZh: [
      '球体表面密布扶手、交会光学靶标与燃料转注管路接口',
      '底端活动对接口支持多型载人及货运飞船直接停靠并输注推进剂',
      '将俄罗斯轨道段向天底延伸至距星辰号轴线近 20 米深处'
    ]
  },
  {
    id: 'ros_rassvet',
    assemblyId: 'ros',
    nameZh: '黎明号微型研究舱（Rassvet / MRM-1）',
    nameEn: 'Rassvet Mini-Research Module 1',
    code: 'ROS-MRM1',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '2010 (STS-132)',
    dimensions: '长 6.00 m × 直径 2.35 m',
    mass: '5,075 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '17.4 m³ · 天底对接与储物',
    summaryZh: '2010 年搭乘美国亚特兰蒂斯号航天飞机送入轨道并安装于曙光号天底口的微型研究与对接舱，提供额外的天底向联盟号/进步号停泊端口，并用于俄段生物与材料实验存储。',
    highlightsZh: [
      '历史上曾外挂欧洲机械臂备用肘关节与科学号专用气闸壳体长达十余年',
      '为曙光号提供净空充足的天底对接延伸段，避开临近美段舱体',
      '舱体包覆经典灰白热控多层隔热罩与防微流星护板'
    ]
  },
  {
    id: 'ros_poisk',
    assemblyId: 'ros',
    nameZh: '探索号微型研究舱（Poisk / MRM-2）',
    nameEn: 'Poisk Mini-Research Module 2',
    code: 'ROS-MRM2',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 俄罗斯航天国家集团',
    launchYear: '2009 (联盟-U)',
    dimensions: '长 4.05 m × 直径 2.55 m',
    mass: '3,670 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '14.8 m³ · 俄段主出舱气闸',
    summaryZh: '垂直对接于星辰号前向球形过渡舱天顶口的多功能对接与出舱气闸舱。在码头舱（Pirs）退役离轨后，探索号全面接管俄罗斯航天员穿着“海鹰号”航天服执行太空行走的出舱任务。',
    highlightsZh: [
      '双侧配有 1 米直径外开式出舱舱门及可展开舱外伸缩吊臂（Strela）',
      '天顶端头配有主被动对接口，可供联盟号或进步号停靠',
      '舱体外部设有科研暴露挂载点，用于空间材料与微生物暴露试验'
    ]
  },

  // ==================== 6. VISITING SPACECRAFT (8) ====================
  {
    id: 'vv_dragon1_capsule',
    assemblyId: 'visiting',
    nameZh: '载人龙飞船 1 号 · 载人舱（IDA-2）',
    nameEn: 'SpaceX Crew Dragon Capsule (Forward)',
    code: 'CD-1 CAP',
    agency: 'SPACEX',
    agencyLabelZh: 'SpaceX · NASA 商业载人计划',
    launchYear: '2020–至今',
    dimensions: '高 4.5 m × 底径 4.0 m',
    mass: '9,525 kg（含推进剂）',
    volumeOrPowerLabel: '乘员能力',
    volumeOrPower: '4 名航天员 · 9.3 m³ 加压舱',
    summaryZh: '停泊于和谐号前向国际对接适配器（IDA-2）的 SpaceX 载人龙飞船可复用加压返回舱。标志性雪白隔热机身配黑色碳酚醛防热盾、可开合流线头锥与 4 组 SuperDraco 逃逸发动机舱。',
    highlightsZh: [
      '内置全触控玻璃驾驶舱，支持全自动激光雷达交会对接 IDA-2',
      '爆炸拆解第二阶段可与非加压尾舱（Trunk）沿对接轴清晰分离',
      '可重复执行多次近地轨道载人往返，采用海上伞降回收'
    ],
    featuredAnnotation: true,
    annotationPriority: 95
  },
  {
    id: 'vv_dragon1_trunk',
    assemblyId: 'visiting',
    nameZh: '载人龙飞船 1 号 · 非加压尾舱（Trunk）',
    nameEn: 'Crew Dragon Unpressurized Trunk',
    code: 'CD-1 TRK',
    agency: 'SPACEX',
    agencyLabelZh: 'SpaceX · NASA 商业载人计划',
    launchYear: '2020–至今',
    dimensions: '长 3.6 m × 直径 4.0 m',
    mass: '1,600 kg',
    volumeOrPowerLabel: '尾舱功能',
    volumeOrPower: '37 m³ 非加压货舱 · 贴片光伏 + 散热面',
    summaryZh: '位于载人龙飞船后部的圆柱形非加压服务尾舱，采用独创的“半周贴片太阳翼 + 半周白色热控散热面”一体化外壁设计，取代传统展开翼板，再入大气层前自动抛弃烧毁。',
    highlightsZh: [
      '一侧紧贴深蓝色高效率砷化镓太阳电池阵，另一侧为纯白色液冷散热表面',
      '外壁布置 4 片气动稳定尾翼，用于在发射中止逃逸时保持飞行稳定',
      '内部可携带大型空间站舱外替换载荷（如 iROSA 卷筒等）'
    ]
  },
  {
    id: 'vv_soyuz_bo',
    assemblyId: 'visiting',
    nameZh: '联盟号 MS · 轨道舱（BO）',
    nameEn: 'Soyuz MS Orbital Module (BO)',
    code: 'SOYUZ-BO',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 能源火箭航天集团',
    launchYear: '2016–至今（MS 型）',
    dimensions: '长 2.65 m × 直径 2.26 m',
    mass: '1,350 kg',
    volumeOrPowerLabel: '加压容积',
    volumeOrPower: '5.0 m³ · 球形生活与对接舱',
    summaryZh: '停泊于码头号（Prichal）天底口的联盟号 MS 载人飞船最前端球形轨道舱，集成主动探头式对接机构、Kurs-NA 交会雷达天线、舱内生活空间与侧向进入舱门。',
    highlightsZh: [
      '发射与在轨期间为航天员提供起居、储物与出舱过渡空间',
      '返回地球前在轨道上与返回舱火工分离并在大气层中烧毁',
      '支持与返回舱、推进舱三段独立爆炸拆解展示'
    ]
  },
  {
    id: 'vv_soyuz_sa',
    assemblyId: 'visiting',
    nameZh: '联盟号 MS · 返回舱（SA）',
    nameEn: 'Soyuz MS Descent Module (SA)',
    code: 'SOYUZ-SA',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 能源火箭航天集团',
    launchYear: '2016–至今（MS 型）',
    dimensions: '高 2.24 m × 直径 2.17 m',
    mass: '2,950 kg',
    volumeOrPowerLabel: '乘员能力',
    volumeOrPower: '3 名航天员 · 钟形防热返回体',
    summaryZh: '位于联盟号中段的钟形“大灯笼”返回舱，也是整艘飞船唯一耐受 1,600 °C 再入高温并着陆回收的舱段。配备烧蚀防热底、降落伞舱、潜望观测窗与着陆反推固体引擎。',
    highlightsZh: [
      '经典升力体钟形气动外型，可将弹道再入过载控制在 4G 左右',
      '离地 0.7 米瞬时点燃底部软着陆固体火箭，实现哈萨克斯坦草原着陆',
      '保持着人类载人航天史上最高飞行次数与可靠性纪录'
    ],
    featuredAnnotation: true,
    annotationPriority: 87
  },
  {
    id: 'vv_soyuz_pao',
    assemblyId: 'visiting',
    nameZh: '联盟号 MS · 仪器推进舱与太阳翼（PAO）',
    nameEn: 'Soyuz MS Service Module & Solar Wings',
    code: 'SOYUZ-PAO',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 能源火箭航天集团',
    launchYear: '2016–至今（MS 型）',
    dimensions: '长 2.30 m · 太阳翼展 10.7 m',
    mass: '2,780 kg',
    volumeOrPowerLabel: '太阳翼发电',
    volumeOrPower: '~1.4 kW · SKD 主变轨发动机',
    summaryZh: '联盟号尾端的非加压仪器与推进舱，外侧展开跨度 10.7 米的双翼蓝灰色刚性太阳能板，下部集成白色环状散热器、SKD 主轨控发动机及 28 台 DPO 姿控推力器。',
    highlightsZh: [
      'MS 改进型换装高效光伏电池、LED 交会照明与卫星中继通信天线',
      '离轨制动点火完成后，与返回舱分离并在大气层再入烧毁',
      '双翼展开后与上方科学号太阳翼保持超过 15 米纵向净空'
    ]
  },
  {
    id: 'vv_progress_ms',
    assemblyId: 'visiting',
    nameZh: '进步号 MS 货运飞船（Progress MS）',
    nameEn: 'Progress MS Cargo Resupply Craft',
    code: 'PROG-MS',
    agency: 'ROSCOSMOS',
    agencyLabelZh: 'Roscosmos · 能源火箭航天集团',
    launchYear: '2015–至今',
    dimensions: '长 7.23 m × 直径 2.72 m · 翼展 10.7 m',
    mass: '7,280 kg',
    volumeOrPowerLabel: '运载能力',
    volumeOrPower: '2,600 kg 物资/燃料 · 尾部抬轨引擎',
    summaryZh: '对接于星辰号尾部轴向对接口的无人自动货运补给飞船，基于联盟号平台去除防热返回结构，中段改为燃料补给舱，既为空间站运送食物、饮水与氧氮气体，也定期点火执行全站抬轨机动。',
    highlightsZh: [
      '中段球罐可直接通过星辰号尾部管路向空间站泵送推进剂',
      '完成补给后装满站内废旧垃圾，离轨受控坠入南太平洋“航天器坟场”',
      '双翼 10.7 米太阳翼位于星辰号太阳翼后方 15 米处，完全无遮挡干涉'
    ],
    featuredAnnotation: true,
    annotationPriority: 85
  },
  {
    id: 'vv_dragon2',
    assemblyId: 'visiting',
    nameZh: '载人龙飞船 2 号（轮换态 · IDA-3 天顶）',
    nameEn: 'SpaceX Crew Dragon #2 (Zenith Rotation)',
    code: 'CD-2 ZENITH',
    agency: 'SPACEX',
    agencyLabelZh: 'SpaceX · 乘组交接轮换态',
    launchYear: '2021–至今（双龙停靠）',
    dimensions: '总长 8.1 m × 直径 4.0 m',
    mass: '12,055 kg',
    volumeOrPowerLabel: '轮换停泊位',
    volumeOrPower: '和谐号天顶 IDA-3 · 载人舱+尾舱可分离',
    summaryZh: '仅在「满载轮换构型」下激活的第二艘 SpaceX 载人龙飞船，垂直停泊于和谐号天顶国际对接适配器（IDA-3），真实还原美段新老乘组在轨交接期间“双龙同驻”壮观场面。',
    highlightsZh: [
      '垂直朝向天顶深空，与 S0 主桁架保持 3.3 米以上安全轴向间距',
      '精密拆解阶段（45%→100%）尾舱同样沿天顶轴与载人舱自动脱离',
      '与前向龙飞船 1 号共同保障 8 名美欧日加乘员的在轨交接安全'
    ],
    rotationOnly: true,
    featuredAnnotation: true,
    annotationPriority: 83
  },
  {
    id: 'vv_cygnus',
    assemblyId: 'visiting',
    nameZh: '天鹅座货运飞船（轮换态 · Unity 天底）',
    nameEn: 'Northrop Grumman Cygnus Enhanced',
    code: 'CYGNUS-NG',
    agency: 'NG',
    agencyLabelZh: 'Northrop Grumman · 诺斯罗普·格鲁曼',
    launchYear: '2015–至今（增强型）',
    dimensions: '长 6.87 m × 直径 3.07 m · 双圆盘翼 3.7 m',
    mass: '7,500 kg',
    volumeOrPowerLabel: '运载能力',
    volumeOrPower: '3,750 kg 货物 · 27 m³ 货舱',
    summaryZh: '在「满载轮换构型」下由加拿大臂2 捕获并停泊于团结号（Unity）天底 CBM 接口的增强型天鹅座货运飞船，最显著特征是尾部左右伸展的一对直径 3.7 米圆形扇折式 UltraFlex 太阳翼。',
    highlightsZh: [
      '圆盘状 UltraFlex 太阳翼采用折扇式展开机构，重量更轻、抗刚度更高',
      '利用 2015 年 PMM 移位后腾出的团结号天底口停泊，与穹顶舱及黎明号完全零干涉',
      '具备辅助国际空间站实施轨道抬升机动的能力'
    ],
    rotationOnly: true,
    featuredAnnotation: true,
    annotationPriority: 84
  }
];

export const ASSEMBLY_MAP = new Map<string, AssemblyMeta>(
  ASSEMBLIES.map((a) => [a.id, a])
);

export const PART_SPEC_MAP = new Map<string, PartSpec>(
  PART_SPECS.map((p) => [p.id, p])
);
