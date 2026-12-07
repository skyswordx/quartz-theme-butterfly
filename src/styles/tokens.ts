/**
 * Default Webfont stylesheets for quartz-theme-butterfly:
 * Open Sans (Latin) + HarmonyOS Sans (CJK) + JetBrains Mono (Code).
 */
export const butterflyWebfontLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Open+Sans:wght@400;600;700&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css",
  },
  {
    rel: "stylesheet",
    href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/medium.css",
  },
] as const

export const butterflyTokenCss = `
html:root {
  --bodyFont:
    "Open Sans", "HarmonyOS_Regular", "PingFang SC", "Microsoft YaHei", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji";
  --headerFont:
    "Open Sans", "HarmonyOS_Medium", "PingFang SC", "Microsoft YaHei", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji";
  --titleFont: var(--headerFont);
  --bf-nav-height: 60px;
  --bf-mark-bg: rgba(0, 0, 0, 0.32);
  --bf-nav-bg-light: rgba(250, 249, 252, 0.78);
  --bf-nav-bg-dark: rgba(23, 21, 28, 0.78);
  --bf-dropdown-bg-light: #ffffff;
  --bf-dropdown-bg-dark: #1d1a24;
  --bf-card-bg-light: #ffffff;
  --bf-card-bg-dark: #1d1a24;
  --bf-card-shadow: 0 3px 8px 6px rgba(7, 17, 27, 0.05);
  --bf-card-hover-shadow: 0 3px 8px 6px rgba(7, 17, 27, 0.09);
  --bf-btn-bg: #49b1f5;
  --bf-btn-hover-bg: #ff7242;
  --bf-btn-color: #ffffff;
}
`
