/**
 * Design tokens —— 来源于 Figma 组件库 Variables(Color 集合)
 * 文件: Bananain Design / fileKey l8jQFk8kDrLzTRDkrj41ja
 * 导出快照: Theme/Light.tokens.json、Theme/Dark.tokens.json
 *
 * 说明:这里是「单一数据源」。颜色、圆角、间距、文字、阴影均已从 Figma 同步完成。
 * 颜色来自 Variables(Color 集合),圆角/间距来自 Variables(radius/spacing 集合),
 * 文字来自 Text Styles,阴影来自 Effect Styles。
 */

export type BrandKey = 'polaris' | 'tiandao';

/** 品牌主色(对应 Figma Color/Brand 分组) */
export const brandColors = {
  polaris: {
    default: '#489CFF',
    hover: '#70B1FF',
    checked: '#2884F1',
    disabled: '#ACD2FF',
    bg: '#EEF6FF', // Polaris-2
    pageBackground: '#F3F6F7', // Conditional/page-background-Polaris
  },
  tiandao: {
    default: '#1B6CFC',
    hover: '#4C8CFF',
    checked: '#004FDC',
    disabled: '#B3CEFF',
    bg: '#E7EFFF', // TianDao-2
    pageBackground: '#F4F6F9', // Conditional/page-background-Tiandao
  },
} as const satisfies Record<BrandKey, Record<string, string>>;

/** 文字色(Figma Color/Character) */
export const characterColors = {
  primaryInverse: '#FFFFFF',
  default: '#1D2129',
  secondary: '#4E5969',
  tertiary: '#86909C',
  quaternary: '#CDD0DC',
  danger: '#F65B5B',
  warning: '#FB8437',
  success: '#59C252',
} as const;

/** 功能色 / 容器(Figma Color/Conditional) */
export const conditionalColors = {
  divider: '#EDEFF5',
  cardFill: '#FFFFFF',
  cardStroke: '#DDE0EA',
} as const;

/**
 * 应用级布局色(非 Figma Variables,属于壳层约定)
 * 顶部导航深色、侧边栏背景等,集中在此便于统一管理。
 */
export const layout = {
  headerBg: '#1F2A44',
  headerText: 'rgba(255, 255, 255, 0.92)',
  headerTextMuted: 'rgba(255, 255, 255, 0.65)',
  siderBg: '#FFFFFF',
} as const;

/** 中性色阶(Figma Color/Neutral 1-9) */
export const neutralColors = {
  1: '#F7F7F7',
  2: '#F1F2F4',
  3: '#EDEFF5',
  4: '#DDE0EA',
  5: '#CDD0DC',
  6: '#86909C',
  7: '#4E5969',
  8: '#1D2129',
  9: '#171A20',
} as const;

/** 圆角(Figma radius 集合 / Mode 1.tokens.json) */
export const radius = {
  es: 4, // rounded-es
  s: 8, // rounded-s
  m: 12, // rounded-m
  l: 16, // rounded-l
} as const;

/** 间距(Figma spacing 集合 / Mode 1.tokens.json) */
export const spacing = {
  6: 6,
  8: 8,
  12: 12,
  16: 16,
  32: 32,
} as const;

/**
 * 文字(Figma Text Styles)
 * 两套字体:正文/中文用方正兰亭黑,数字/拉丁用 MiSans。
 */
export const fontFamily = {
  /** 正文/中文(方正兰亭黑) */
  text: '"FZLanTingHeiS", "PingFang SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',
  /** 数字/拉丁(MiSans) */
  figure: '"MiSans", -apple-system, "Segoe UI", "Helvetica Neue", sans-serif',
} as const;

export const fontWeight = {
  regular: 400,
  /** Figma 的 DemiBold / medium */
  medium: 500,
} as const;

/** 字阶:字号 / 行高(px)/ 默认字重,对应 Figma Text Styles */
export const typography = {
  h1: { fontSize: 36, lineHeight: 44, fontWeight: fontWeight.medium },
  h2: { fontSize: 30, lineHeight: 40, fontWeight: fontWeight.medium },
  h3: { fontSize: 24, lineHeight: 32, fontWeight: fontWeight.medium },
  h4: { fontSize: 20, lineHeight: 28, fontWeight: fontWeight.medium },
  h5: { fontSize: 16, lineHeight: 24, fontWeight: fontWeight.medium },
  body: { fontSize: 14, lineHeight: 22, fontWeight: fontWeight.regular },
  footnote: { fontSize: 12, lineHeight: 20, fontWeight: fontWeight.regular },
} as const;

/**
 * 阴影(Figma Effect Styles 中的投影部分)
 * 注:Figma 里用 INNER_SHADOW 模拟的 1px 边框/分割线未纳入,代码用真实 border 实现。
 */
export const shadow = {
  /** drop-shadow/0.15 —— 卡片/悬浮基础阴影 */
  card: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
  /** drop-shadow/0.15 yOffset=6 —— 抬高态 */
  cardRaised: '0 6px 8px 0 rgba(0, 0, 0, 0.15)',
  /** drop-shadow/0.12+0.8+0.5 —— 弹层/浮层(modal、popover) */
  overlay:
    '0 9px 28px 8px rgba(0, 0, 0, 0.05), 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12)',
  /** drop-shadow/button-primary */
  buttonPrimary: '0 2px 0 0 rgba(0, 0, 0, 0.043)',
  /** drop-shadow/button-secondary */
  buttonSecondary: '0 2px 0 0 rgba(0, 0, 0, 0.016)',
  /** drop-shadow/active-2px-spread —— 主色聚焦环 */
  focus: '0 0 0 2px rgba(24, 144, 255, 0.2)',
} as const;
