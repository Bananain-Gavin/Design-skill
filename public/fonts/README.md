# 字体文件

正文/中文字体「方正兰亭黑」(FZLanTingHeiS)为**商业字体**,需放入已授权的字体文件。

请将以下文件放到本目录(`public/fonts/`):

| 文件名 | 对应字重 | 来源 Figma Text Style |
|---|---|---|
| `FZLanTingHeiS-R-GB.woff2` | Regular(400) | `*/regular` |
| `FZLanTingHeiS-DB-GB.woff2` | DemiBold/Medium(500) | `*/medium`、`*/DemiBold` |

`@font-face` 声明在 `src/theme/fonts.css`,文件就位后自动生效。

> 文件缺失时不会报错:文本会按 `src/theme/tokens.ts` 中 `fontFamily.text` 的字体栈回退到 PingFang SC / 微软雅黑。
>
> 数字/拉丁字体 MiSans 通过 npm 包 `misans` 提供,无需手动放置。
