# quartz-theme-butterfly

A modular [Hexo Butterfly](https://github.com/jerryc127/hexo-theme-butterfly)-inspired theme framework for **Quartz 4**.

## Design Goals

- **Decoupled from Quartz core**: install as a standard Git/npm dependency in any Quartz 4 site repository without mixing theme components into Quartz internals.
- **Aligned with official Butterfly**:
  - `ButterflyNavbar`: mirrors `nav.pug` / `menu_item.pug` / `head.styl` (icon + label items, sliding accent bottom underline, floating dropdown card with chevron rotation, scroll `nav-fixed` frosted-glass header & `nav-visible` reveal on scroll-up, mobile slide-over drawer).
  - `ButterflyHeroCurtain`: mirrors `header#page-header.full_page` (`background-attachment: fixed`, dark mask overlay, `#site-info`, typed `#site-subtitle`, bouncing `#scroll-down` arrow).
- **Focused Webfont defaults**: ships with **Open Sans** + **HarmonyOS Sans** + **JetBrains Mono** (`butterflyWebfontLinks` & `butterflyTokenCss`) for consistent cross-platform rendering.

## Usage

Install from GitHub:

```bash
npm install github:skyswordx/quartz-theme-butterfly
```

Configure in your Quartz site (`butterfly.config.ts`) and pass to `ButterflyHomeView` along with `butterflyCss`, `butterflyScript`, and `butterflyWebfontLinks`.
