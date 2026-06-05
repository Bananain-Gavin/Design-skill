import type { ThemeConfig } from 'antd';
import {
  brandColors,
  characterColors,
  conditionalColors,
  fontFamily,
  fontWeight,
  radius,
  shadow,
  typography,
  type BrandKey,
} from './tokens';

/** Figma 行高(px)→ antd 期望的无单位倍数 */
const ratio = (size: number, lineHeight: number) => lineHeight / size;

export type { BrandKey } from './tokens';

export const BRAND_LABELS: Record<BrandKey, string> = {
  polaris: 'Polaris',
  tiandao: 'TianDao',
};

/**
 * 根据产品品牌生成 antd 6 主题。
 * 组件库共用一套,仅主题色随产品切换。
 */
export function getAntdTheme(brand: BrandKey): ThemeConfig {
  const b = brandColors[brand];

  return {
    token: {
      colorPrimary: b.default,
      colorPrimaryHover: b.hover,
      colorPrimaryActive: b.checked,
      colorPrimaryBg: b.bg,

      colorText: characterColors.default,
      colorTextSecondary: characterColors.secondary,
      colorTextTertiary: characterColors.tertiary,
      colorTextQuaternary: characterColors.quaternary,

      colorSuccess: characterColors.success,
      colorWarning: characterColors.warning,
      colorError: characterColors.danger,

      colorBgLayout: b.pageBackground,
      colorBgContainer: conditionalColors.cardFill,
      colorBorder: conditionalColors.cardStroke,
      colorBorderSecondary: conditionalColors.divider,
      colorSplit: conditionalColors.divider,

      borderRadiusXS: radius.es,
      borderRadius: radius.s,
      borderRadiusLG: radius.m,

      fontFamily: fontFamily.text,
      fontWeightStrong: fontWeight.medium,

      fontSize: typography.body.fontSize,
      fontSizeSM: typography.footnote.fontSize,
      fontSizeLG: typography.h5.fontSize,
      fontSizeHeading1: typography.h1.fontSize,
      fontSizeHeading2: typography.h2.fontSize,
      fontSizeHeading3: typography.h3.fontSize,
      fontSizeHeading4: typography.h4.fontSize,
      fontSizeHeading5: typography.h5.fontSize,

      lineHeight: ratio(typography.body.fontSize, typography.body.lineHeight),
      lineHeightSM: ratio(typography.footnote.fontSize, typography.footnote.lineHeight),
      lineHeightLG: ratio(typography.h5.fontSize, typography.h5.lineHeight),
      lineHeightHeading1: ratio(typography.h1.fontSize, typography.h1.lineHeight),
      lineHeightHeading2: ratio(typography.h2.fontSize, typography.h2.lineHeight),
      lineHeightHeading3: ratio(typography.h3.fontSize, typography.h3.lineHeight),
      lineHeightHeading4: ratio(typography.h4.fontSize, typography.h4.lineHeight),
      lineHeightHeading5: ratio(typography.h5.fontSize, typography.h5.lineHeight),

      boxShadow: shadow.card,
      boxShadowSecondary: shadow.overlay,
      boxShadowTertiary: shadow.card,
    },
    components: {
      Card: {
        borderRadiusLG: radius.l,
        boxShadowTertiary: shadow.card,
      },
      Button: {
        primaryShadow: shadow.buttonPrimary,
        defaultShadow: shadow.buttonSecondary,
      },
    },
  };
}
