export interface ClashClientItem {
  id: string;
  name: string;
  category: 'Windows' | 'macOS' | 'Android' | 'iOS / iPadOS' | 'Linux' | 'Mihomo 内核' | '历史客户端';
  repoOrSource: string;
  officialUrl: string;
  osList: string;
  architectures: string;
  version: string;
  updatedAt: string;
  maintenanceStatus: '活跃维护' | '第三方付费应用' | '已停止维护（历史参考）';
  installGuideUrl: string;
  subGuideUrl: string;
  compatUrl: string;
  summary: string;
}

export const CLASH_CLIENTS: ClashClientItem[] = [
  {
    id: 'clash-verge-rev-win',
    name: 'Clash Verge Rev (Windows)',
    category: 'Windows',
    repoOrSource: 'github.com/clash-verge-rev/clash-verge-rev',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    osList: 'Windows 10 / 11',
    architectures: 'x64 (x86_64) · arm64',
    version: 'v2.5.10',
    updatedAt: '2026-11-03',
    maintenanceStatus: '活跃维护',
    installGuideUrl: '/clash/windows/',
    subGuideUrl: '/clash/subscription/',
    compatUrl: '/clash/compatibility/',
    summary: '基于 Tauri 与 Mihomo 内核的开源桌面端，支持系统代理与 TUN 虚拟网卡模式。',
  },
  {
    id: 'clash-verge-rev-mac',
    name: 'Clash Verge Rev (macOS)',
    category: 'macOS',
    repoOrSource: 'github.com/clash-verge-rev/clash-verge-rev',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    osList: 'macOS 11+',
    architectures: 'aarch64 (Apple Silicon M1–M4) · x64 (Intel)',
    version: 'v2.5.10',
    updatedAt: '2026-11-03',
    maintenanceStatus: '活跃维护',
    installGuideUrl: '/clash/macos/',
    subGuideUrl: '/clash/subscription/',
    compatUrl: '/clash/compatibility/',
    summary: '原生支持 Apple Silicon 与 Intel 芯片 Mac，提供菜单栏快捷切换与增强模式。',
  },
  {
    id: 'cmfa-android',
    name: 'Clash Meta for Android (CMFA)',
    category: 'Android',
    repoOrSource: 'github.com/MetaCubeX/ClashMetaForAndroid',
    officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    osList: 'Android 7.0+',
    architectures: 'arm64-v8a · armeabi-v7a · x86_64 · universal',
    version: 'v2.11.37',
    updatedAt: '2026-11-11',
    maintenanceStatus: '活跃维护',
    installGuideUrl: '/clash/android/',
    subGuideUrl: '/clash/subscription/',
    compatUrl: '/clash/compatibility/',
    summary: 'MetaCubeX 官方维护的安卓 Clash Meta / Mihomo 客户端，支持 VLESS 与分应用代理。',
  },
  {
    id: 'ios-shadowrocket',
    name: 'Shadowrocket（iOS 兼容客户端）',
    category: 'iOS / iPadOS',
    repoOrSource: '非中国区 App Store（第三方商业应用）',
    officialUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    osList: 'iOS / iPadOS',
    architectures: 'arm64 (iPhone / iPad)',
    version: '以 App Store 商店页为准',
    updatedAt: '以商店页为准',
    maintenanceStatus: '第三方付费应用',
    installGuideUrl: '/clash/ios/',
    subGuideUrl: '/clash/subscription/',
    compatUrl: '/clash/compatibility/',
    summary: 'iOS 端常见通用代理客户端，非 Clash 开源项目分支，可导入标准机场订阅或通用节点。',
  },
  {
    id: 'clash-verge-rev-linux',
    name: 'Clash Verge Rev (Linux)',
    category: 'Linux',
    repoOrSource: 'github.com/clash-verge-rev/clash-verge-rev',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    osList: 'Ubuntu / Debian / Arch / Fedora',
    architectures: 'amd64 (.deb / .rpm / AppImage) · arm64',
    version: 'v2.5.10',
    updatedAt: '2026-11-03',
    maintenanceStatus: '活跃维护',
    installGuideUrl: '/clash/linux/',
    subGuideUrl: '/clash/subscription/',
    compatUrl: '/clash/compatibility/',
    summary: '提供 .deb、.rpm 与 AppImage 安装包，适合桌面 Linux 环境使用。',
  },
  {
    id: 'mihomo-core',
    name: 'Mihomo 内核 (原 Clash.Meta)',
    category: 'Mihomo 内核',
    repoOrSource: 'github.com/MetaCubeX/mihomo',
    officialUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    osList: 'Windows / macOS / Linux',
    architectures: 'amd64 · arm64 · armv7 · mips 等',
    version: 'v1.19.34',
    updatedAt: '2026-11-11',
    maintenanceStatus: '活跃维护',
    installGuideUrl: '/clash/install/',
    subGuideUrl: '/clash/rules/',
    compatUrl: '/clash/compatibility/',
    summary: '2026 年主流 Clash 客户端底层核心，完整支持 SS、VMess、Trojan、VLESS、Hysteria2 与 GeoSite 规则。',
  },
  {
    id: 'legacy-clash',
    name: '原版 Clash / Clash for Windows / CFA',
    category: '历史客户端',
    repoOrSource: '原开源项目已归档停更',
    officialUrl: '/clash/install/',
    osList: '历史旧版系统',
    architectures: '旧版构建已停止更新',
    version: '已归档停更',
    updatedAt: '已停止更新',
    maintenanceStatus: '已停止维护（历史参考）',
    installGuideUrl: '/clash/install/',
    subGuideUrl: '/clash/troubleshooting/',
    compatUrl: '/clash/compatibility/',
    summary: '原版 Clash 核心、Clash for Windows 与原 Clash for Android 均已停止维护且不支持 VLESS 等新协议，建议改用 Clash Verge Rev 或 CMFA，切勿下载来源不明的修改版。',
  },
];
