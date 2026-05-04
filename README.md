# 麦秸荟 MAIJIEHUI 品牌官网

用麦秸纤维制作的环保咖啡杯品牌官网概念稿。

---

## 技术栈

- HTML5 + CSS3 + Vanilla JS，无框架，无构建工具
- 字体：Noto Serif SC / Fraunces / Noto Sans SC / Cormorant（均来自 Google Fonts）
- 图标：纯手写 SVG inline，无第三方图标库

## 主要特性

- 7 屏长滚动单页设计，1440px 宽基准
- 吸顶导航（滚出首屏后切换为毛玻璃态）
- 滚动渐显动画（IntersectionObserver，渐进增强）
- 响应式设计（1440px / 1024px / 768px 三档）
- i18n 中英双语预留（`data-i18n-key` + JS 字符串表）
- 产品色板点击切图（JS）
- 无障碍标签（aria-label / aria-hidden / role）
- OG / Twitter Card 分享元数据
- SVG favicon + Apple Touch Icon

## 本地预览

```bash
cd maijiehui-website
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 文件结构

```
maijiehui-website/
├── index.html          # 单页主文件
├── styles/
│   └── main.css        # 全部样式（含 CSS 变量 token）
├── scripts/
│   └── main.js         # 渐进增强 JS
├── images/             # 产品摄影图
├── figma-refs/         # 设计参考截图（7 张）
├── favicon.svg         # 浏览器标签图标
├── apple-touch-icon.svg
├── vercel.json         # Vercel 部署配置
└── design-spec.txt     # 设计规范（颜色 / 字体 / 字号）
```

## 设计参考

`figma-refs/` 文件夹内含 7 张 Figma 截图，对应 7 个章节屏。

## 设计规范

见 `design-spec.txt`，包含颜色 token、字体规范、字号档位。
