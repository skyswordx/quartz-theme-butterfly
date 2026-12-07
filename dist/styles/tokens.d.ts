/**
 * Default Webfont stylesheets for quartz-theme-butterfly:
 * Open Sans (Latin) + HarmonyOS Sans (CJK) + JetBrains Mono (Code).
 */
export declare const butterflyWebfontLinks: readonly [{
    readonly rel: "preconnect";
    readonly href: "https://fonts.googleapis.com";
}, {
    readonly rel: "preconnect";
    readonly href: "https://fonts.gstatic.com";
    readonly crossOrigin: "anonymous";
}, {
    readonly rel: "stylesheet";
    readonly href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Open+Sans:wght@400;600;700&display=swap";
}, {
    readonly rel: "stylesheet";
    readonly href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css";
}, {
    readonly rel: "stylesheet";
    readonly href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/medium.css";
}];
export declare const butterflyTokenCss = "\nhtml:root {\n  --bodyFont:\n    \"Open Sans\", \"HarmonyOS_Regular\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif,\n    \"Apple Color Emoji\", \"Segoe UI Emoji\";\n  --headerFont:\n    \"Open Sans\", \"HarmonyOS_Medium\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif,\n    \"Apple Color Emoji\", \"Segoe UI Emoji\";\n  --titleFont: var(--headerFont);\n  --bf-nav-height: 60px;\n  --bf-mark-bg: rgba(0, 0, 0, 0.32);\n  --bf-nav-bg-light: rgba(250, 249, 252, 0.78);\n  --bf-nav-bg-dark: rgba(23, 21, 28, 0.78);\n  --bf-dropdown-bg-light: #ffffff;\n  --bf-dropdown-bg-dark: #1d1a24;\n}\n";
