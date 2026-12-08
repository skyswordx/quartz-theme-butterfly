// src/config.ts
function isMenuGroup(item) {
  return "children" in item;
}

// src/icons.tsx
import { jsx, jsxs } from "preact/jsx-runtime";
function ButterflyIcon({
  name,
  className
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.9",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    class: className ? `bf-icon ${className}` : "bf-icon"
  };
  switch (name) {
    case "home":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M3 10.5 12 3l9 7.5" }),
        /* @__PURE__ */ jsx("path", { d: "M5.5 9.5V20h13V9.5" }),
        /* @__PURE__ */ jsx("path", { d: "M9.5 20v-6h5v6" })
      ] });
    case "compass":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ jsx("polygon", { points: "15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5" })
      ] });
    case "book":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5Z" }),
        /* @__PURE__ */ jsx("path", { d: "M8 7h8M8 11h8M4 18.5A2.5 2.5 0 0 1 6.5 16H20" })
      ] });
    case "archive":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("rect", { x: "3", y: "4", width: "18", height: "4", rx: "1" }),
        /* @__PURE__ */ jsx("path", { d: "M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" }),
        /* @__PURE__ */ jsx("path", { d: "M10 12h4" })
      ] });
    case "tag":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M3 3h8l10 10-8 8L3 11Z" }),
        /* @__PURE__ */ jsx("circle", { cx: "7.5", cy: "7.5", r: "1" })
      ] });
    case "folder":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" }) });
    case "list":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" }) });
    case "message":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.7-.3-3.9-.9L3 21l1.4-4.9A8.5 8.5 0 1 1 21 12Z" }) });
    case "user":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("circle", { cx: "12", cy: "8", r: "4" }),
        /* @__PURE__ */ jsx("path", { d: "M4 20c1.6-3.4 4.5-5 8-5s6.4 1.6 8 5" })
      ] });
    case "link":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11 4.9" }),
        /* @__PURE__ */ jsx("path", { d: "M14 11a5 5 0 0 0-7.1 0L4.1 13.8a5 5 0 0 0 7.1 7.1L13 19.1" })
      ] });
    case "github":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M9 19c-4.5 1.4-4.5-2.3-6.3-2.8m12.6 5.6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.1 2.6 5 2.9 5 2.9a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.6 9.3c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5" }) });
    case "rss":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" }),
        /* @__PURE__ */ jsx("circle", { cx: "5", cy: "19", r: "1" })
      ] });
    case "mail":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
        /* @__PURE__ */ jsx("path", { d: "m3 7 9 6 9-6" })
      ] });
    case "heart":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M12 20.5s-7.5-4.8-9.2-9.2A5.3 5.3 0 0 1 12 6.2a5.3 5.3 0 0 1 9.2 5.1c-1.7 4.4-9.2 9.2-9.2 9.2Z" }) });
    case "train":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("rect", { x: "5", y: "3", width: "14", height: "14", rx: "3" }),
        /* @__PURE__ */ jsx("path", { d: "M5 11h14M9 14h.01M15 14h.01M8 21l2-4M16 21l-2-4" })
      ] });
    case "info":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ jsx("path", { d: "M12 11v5M12 8h.01" })
      ] });
    case "chevron-down":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }) });
    case "angle-down":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "m5 9 7 7 7-7" }) });
    case "bars":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M4 6h16M4 12h16M4 18h16" }) });
    case "close":
      return /* @__PURE__ */ jsx("svg", { ...common, children: /* @__PURE__ */ jsx("path", { d: "M6 6l12 12M18 6 6 18" }) });
    case "calendar":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
        /* @__PURE__ */ jsx("path", { d: "M7 3v4m10-4v4M3 11h18M7 15h2m6 0h2m-10 3h2" })
      ] });
    case "updated":
      return /* @__PURE__ */ jsxs("svg", { ...common, children: [
        /* @__PURE__ */ jsx("path", { d: "M3 11a9 9 0 1 1 2.6 7M3 4v7h7" }),
        /* @__PURE__ */ jsx("path", { d: "M12 7v5l3 2" })
      ] });
  }
}

// src/components/Navbar.tsx
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "preact/jsx-runtime";
function ButterflyNavbar({ siteTitle, nav, searchSlot, darkmodeSlot }) {
  const displayTitle = nav.displayTitle ?? true;
  return /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsxs2("nav", { id: "nav", "aria-label": "\u7AD9\u70B9\u5BFC\u822A", children: [
      /* @__PURE__ */ jsx2("span", { id: "blog-info", children: /* @__PURE__ */ jsxs2("a", { class: "nav-site-title", href: "/", children: [
        nav.logo && /* @__PURE__ */ jsx2("img", { class: "site-icon", src: nav.logo, alt: siteTitle }),
        displayTitle && /* @__PURE__ */ jsx2("span", { class: "site-name", children: siteTitle })
      ] }) }),
      /* @__PURE__ */ jsxs2("div", { id: "menus", children: [
        searchSlot && /* @__PURE__ */ jsx2("div", { class: "bf-nav-tools bf-nav-search", children: searchSlot }),
        /* @__PURE__ */ jsx2("div", { class: "menus_items", children: nav.menu.map(
          (item) => isMenuGroup(item) ? /* @__PURE__ */ jsxs2("div", { class: "menus_item", children: [
            /* @__PURE__ */ jsxs2("span", { class: "site-page group", tabIndex: 0, children: [
              item.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: item.icon }),
              /* @__PURE__ */ jsx2("span", { children: item.label }),
              /* @__PURE__ */ jsx2(ButterflyIcon, { name: "chevron-down", className: "bf-chevron" })
            ] }),
            /* @__PURE__ */ jsx2("ul", { class: "menus_item_child", children: item.children.map((child) => /* @__PURE__ */ jsx2("li", { children: /* @__PURE__ */ jsxs2(
              "a",
              {
                class: "site-page child",
                href: child.href,
                target: child.external ? "_blank" : void 0,
                rel: child.external ? "noopener noreferrer" : void 0,
                children: [
                  child.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: child.icon }),
                  /* @__PURE__ */ jsx2("span", { children: child.label })
                ]
              }
            ) })) })
          ] }) : /* @__PURE__ */ jsx2("div", { class: "menus_item", children: /* @__PURE__ */ jsxs2(
            "a",
            {
              class: "site-page",
              href: item.href,
              target: item.external ? "_blank" : void 0,
              rel: item.external ? "noopener noreferrer" : void 0,
              children: [
                item.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: item.icon }),
                /* @__PURE__ */ jsx2("span", { children: item.label })
              ]
            }
          ) })
        ) }),
        darkmodeSlot && /* @__PURE__ */ jsx2("div", { class: "bf-nav-tools bf-nav-darkmode", children: darkmodeSlot }),
        /* @__PURE__ */ jsx2(
          "button",
          {
            id: "toggle-menu",
            type: "button",
            "aria-label": "\u6253\u5F00\u83DC\u5355",
            "aria-expanded": "false",
            "aria-controls": "bf-drawer",
            children: /* @__PURE__ */ jsx2(ButterflyIcon, { name: "bars" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx2("div", { id: "bf-drawer-mask", class: "bf-drawer-mask", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs2("aside", { id: "bf-drawer", class: "bf-drawer", "aria-label": "\u79FB\u52A8\u7AEF\u83DC\u5355", children: [
      /* @__PURE__ */ jsxs2("div", { class: "bf-drawer-header", children: [
        /* @__PURE__ */ jsx2("span", { children: siteTitle }),
        /* @__PURE__ */ jsx2("button", { id: "bf-drawer-close", class: "bf-drawer-close", type: "button", "aria-label": "\u5173\u95ED\u83DC\u5355", children: /* @__PURE__ */ jsx2(ButterflyIcon, { name: "close" }) })
      ] }),
      /* @__PURE__ */ jsx2("ul", { class: "bf-drawer-list", children: nav.menu.map(
        (item) => isMenuGroup(item) ? /* @__PURE__ */ jsxs2("li", { children: [
          /* @__PURE__ */ jsxs2("div", { class: "bf-drawer-group-title", children: [
            item.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: item.icon }),
            /* @__PURE__ */ jsx2("span", { children: item.label })
          ] }),
          /* @__PURE__ */ jsx2("ul", { class: "bf-drawer-sublist", children: item.children.map((child) => /* @__PURE__ */ jsx2("li", { children: /* @__PURE__ */ jsxs2(
            "a",
            {
              href: child.href,
              target: child.external ? "_blank" : void 0,
              rel: child.external ? "noopener noreferrer" : void 0,
              children: [
                child.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: child.icon }),
                /* @__PURE__ */ jsx2("span", { children: child.label })
              ]
            }
          ) })) })
        ] }) : /* @__PURE__ */ jsx2("li", { children: /* @__PURE__ */ jsxs2(
          "a",
          {
            href: item.href,
            target: item.external ? "_blank" : void 0,
            rel: item.external ? "noopener noreferrer" : void 0,
            children: [
              item.icon && /* @__PURE__ */ jsx2(ButterflyIcon, { name: item.icon }),
              /* @__PURE__ */ jsx2("span", { children: item.label })
            ]
          }
        ) })
      ) })
    ] })
  ] });
}

// src/components/HeroCurtain.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "preact/jsx-runtime";
function ButterflyHeroCurtain({
  siteTitle,
  nav,
  hero,
  searchSlot,
  darkmodeSlot
}) {
  const scrollTargetId = hero.scrollTargetId ?? "latest";
  const hasMask = hero.mask ?? true;
  const stickyMode = nav.stickyMode ?? "hero";
  const fixedClass = stickyMode === "always" && nav.fixed ? " fixed" : "";
  const maskClass = hasMask ? " has-mask" : "";
  const initialSubtitle = hero.subtitles[0] ?? "";
  const wallpapers = Array.isArray(hero.wallpaper) ? hero.wallpaper : [hero.wallpaper];
  const primaryWallpaper = wallpapers[0] ?? "";
  const bgStyle = wallpapers.length > 1 ? `background-image: var(--bf-hero-bg, url('${primaryWallpaper}'))` : `background-image: url('${primaryWallpaper}')`;
  return /* @__PURE__ */ jsxs3(
    "header",
    {
      id: "page-header",
      class: `full_page${maskClass}${fixedClass}`,
      "data-scroll-target": scrollTargetId,
      "data-sticky-mode": stickyMode,
      "data-wallpapers": wallpapers.length > 1 ? JSON.stringify(wallpapers) : void 0,
      style: bgStyle,
      "aria-label": hero.wallpaperAlt ?? hero.title,
      children: [
        /* @__PURE__ */ jsx3(
          ButterflyNavbar,
          {
            siteTitle,
            nav,
            searchSlot,
            darkmodeSlot
          }
        ),
        /* @__PURE__ */ jsxs3("div", { id: "site-info", children: [
          /* @__PURE__ */ jsx3("h1", { id: "site-title", children: hero.title }),
          hero.subtitles.length > 0 && /* @__PURE__ */ jsxs3("p", { id: "site-subtitle", "aria-label": initialSubtitle, children: [
            /* @__PURE__ */ jsx3("span", { id: "subtitle", "data-subtitles": JSON.stringify(hero.subtitles), "aria-hidden": "true", children: initialSubtitle }),
            /* @__PURE__ */ jsx3("span", { class: "typed-cursor", "aria-hidden": "true", children: "|" })
          ] })
        ] }),
        /* @__PURE__ */ jsx3("a", { id: "scroll-down", href: `#${scrollTargetId}`, "aria-label": "\u5411\u4E0B\u9605\u8BFB\u6587\u7AE0", children: /* @__PURE__ */ jsx3(ButterflyIcon, { name: "angle-down", className: "scroll-down-effects" }) })
      ]
    }
  );
}

// src/components/ButterflyHome.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "preact/jsx-runtime";
function ButterflyHomeView({
  siteTitle,
  config,
  posts,
  stats,
  tags = [],
  searchSlot,
  darkmodeSlot
}) {
  const scrollTargetId = config.hero.scrollTargetId ?? "latest";
  const feedHeading = config.feed?.heading ?? "\u6700\u8FD1\u7684\u8BB0\u5F55";
  const allPostsLabel = config.feed?.allPostsLabel ?? "\u5168\u90E8\u6587\u7AE0 \u2197";
  const allPostsHref = config.feed?.allPostsHref ?? "/blog/";
  const defaultTag = config.feed?.defaultTag ?? "\u7B14\u8BB0\u4E0E\u5199\u4F5C";
  const linksHref = `/${config.linksSlug ?? "link"}`;
  const postCount = stats?.posts ?? posts.length;
  const tagCount = stats?.tags ?? tags.length;
  const linkCount = stats?.links ?? (config.links?.reduce((sum, g) => sum + g.link_list.length, 0) ?? 0);
  const showTags = config.aside?.showTags ?? true;
  const tagsTitle = config.aside?.tagsTitle ?? "\u6807\u7B7E";
  const seriesItems = config.aside?.series ?? [];
  const seriesTitle = config.aside?.seriesTitle ?? "\u7CFB\u5217\u6587\u7AE0";
  const cardShadow = config.cardShadow ?? "subtle";
  return /* @__PURE__ */ jsxs4("main", { class: "bf-home", "data-card-shadow": cardShadow, children: [
    /* @__PURE__ */ jsx4(
      ButterflyHeroCurtain,
      {
        siteTitle,
        nav: config.nav,
        hero: config.hero,
        searchSlot,
        darkmodeSlot
      }
    ),
    /* @__PURE__ */ jsxs4("div", { class: "home-reading", id: scrollTargetId, children: [
      /* @__PURE__ */ jsxs4("section", { class: "home-posts recent-posts", "aria-labelledby": "home-posts-title", children: [
        /* @__PURE__ */ jsxs4("div", { class: "home-section-heading", children: [
          /* @__PURE__ */ jsx4("h2", { id: "home-posts-title", children: feedHeading }),
          /* @__PURE__ */ jsx4("a", { href: allPostsHref, children: allPostsLabel })
        ] }),
        posts.map((post) => /* @__PURE__ */ jsxs4("article", { class: "home-post recent-post-item", children: [
          /* @__PURE__ */ jsx4("h3", { children: /* @__PURE__ */ jsx4("a", { href: post.href, children: post.title }) }),
          /* @__PURE__ */ jsxs4("div", { class: "home-post-meta", children: [
            post.createdLabel && /* @__PURE__ */ jsxs4("span", { children: [
              /* @__PURE__ */ jsx4(ButterflyIcon, { name: "calendar" }),
              "\u53D1\u8868\u4E8E ",
              post.createdLabel
            ] }),
            post.modifiedLabel && /* @__PURE__ */ jsxs4("span", { children: [
              /* @__PURE__ */ jsx4(ButterflyIcon, { name: "updated" }),
              "\u66F4\u65B0\u4E8E ",
              post.modifiedLabel
            ] }),
            /* @__PURE__ */ jsxs4("span", { children: [
              /* @__PURE__ */ jsx4(ButterflyIcon, { name: "tag" }),
              post.tag ?? defaultTag
            ] })
          ] }),
          post.description && /* @__PURE__ */ jsx4("p", { children: post.description })
        ] }))
      ] }),
      /* @__PURE__ */ jsxs4("aside", { id: "aside-content", class: "home-aside", "aria-label": "\u4FA7\u8FB9\u680F", children: [
        /* @__PURE__ */ jsxs4("div", { class: "card-widget card-info", children: [
          /* @__PURE__ */ jsx4("div", { class: "avatar-img", children: /* @__PURE__ */ jsx4(
            "img",
            {
              src: config.profile.avatar,
              alt: config.profile.name,
              width: "104",
              height: "104",
              loading: "lazy"
            }
          ) }),
          /* @__PURE__ */ jsx4("div", { class: "author-info-name", children: config.profile.name }),
          /* @__PURE__ */ jsx4("div", { class: "author-info-description", children: /* @__PURE__ */ jsx4("p", { children: config.profile.description }) }),
          /* @__PURE__ */ jsxs4("div", { class: "site-data", children: [
            /* @__PURE__ */ jsxs4("a", { href: allPostsHref, children: [
              /* @__PURE__ */ jsx4("div", { class: "headline", children: "\u6587\u7AE0" }),
              /* @__PURE__ */ jsx4("div", { class: "length-num", children: postCount })
            ] }),
            /* @__PURE__ */ jsxs4("a", { href: "/tags/", children: [
              /* @__PURE__ */ jsx4("div", { class: "headline", children: "\u6807\u7B7E" }),
              /* @__PURE__ */ jsx4("div", { class: "length-num", children: tagCount })
            ] }),
            /* @__PURE__ */ jsxs4("a", { href: linksHref, children: [
              /* @__PURE__ */ jsx4("div", { class: "headline", children: "\u53CB\u94FE" }),
              /* @__PURE__ */ jsx4("div", { class: "length-num", children: linkCount })
            ] })
          ] }),
          config.profile.button && /* @__PURE__ */ jsxs4(
            "a",
            {
              id: "card-info-btn",
              href: config.profile.button.href,
              target: config.profile.button.external ? "_blank" : void 0,
              rel: config.profile.button.external ? "noopener noreferrer" : void 0,
              children: [
                config.profile.button.icon && /* @__PURE__ */ jsx4(ButterflyIcon, { name: config.profile.button.icon }),
                /* @__PURE__ */ jsx4("span", { children: config.profile.button.label })
              ]
            }
          ),
          config.profile.socials && config.profile.socials.length > 0 && /* @__PURE__ */ jsx4("div", { class: "card-info-social-icons", children: config.profile.socials.map((s) => /* @__PURE__ */ jsx4(
            "a",
            {
              class: "social-icon",
              href: s.href,
              title: s.label,
              "aria-label": s.label,
              target: s.external ? "_blank" : void 0,
              rel: s.external ? "noopener noreferrer" : void 0,
              children: /* @__PURE__ */ jsx4(ButterflyIcon, { name: s.icon })
            }
          )) })
        ] }),
        /* @__PURE__ */ jsxs4("div", { class: "sticky_layout", children: [
          showTags && /* @__PURE__ */ jsxs4("div", { class: "card-widget card-tags", children: [
            /* @__PURE__ */ jsxs4("div", { class: "item-headline", children: [
              /* @__PURE__ */ jsx4(ButterflyIcon, { name: "tag" }),
              /* @__PURE__ */ jsx4("span", { children: tagsTitle })
            ] }),
            /* @__PURE__ */ jsx4("div", { class: "card-tag-cloud", children: tags.length > 0 ? tags.map((t) => /* @__PURE__ */ jsx4("a", { href: t.href, title: `${t.name} (${t.count})`, children: t.name })) : /* @__PURE__ */ jsx4("span", { class: "card-empty", children: "\u6682\u65E0\u6807\u7B7E" }) })
          ] }),
          seriesItems.length > 0 && /* @__PURE__ */ jsxs4("div", { class: "card-widget card-series", children: [
            /* @__PURE__ */ jsxs4("div", { class: "item-headline", children: [
              /* @__PURE__ */ jsx4(ButterflyIcon, { name: "book" }),
              /* @__PURE__ */ jsx4("span", { children: seriesTitle })
            ] }),
            /* @__PURE__ */ jsx4("div", { class: "aside-list", children: seriesItems.map((item) => /* @__PURE__ */ jsxs4("a", { class: "aside-list-item", href: item.href, children: [
              /* @__PURE__ */ jsx4("div", { class: "aside-item-title", children: item.title }),
              item.date && /* @__PURE__ */ jsx4("div", { class: "aside-item-date", children: item.date })
            ] })) })
          ] })
        ] })
      ] })
    ] })
  ] });
}

// src/components/ButterflyFlink.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "preact/jsx-runtime";
function ButterflyFlinkView({ groups }) {
  return /* @__PURE__ */ jsx5("div", { class: "bf-flink flink", children: groups.map((group) => /* @__PURE__ */ jsxs5("section", { class: "flink-group", children: [
    /* @__PURE__ */ jsx5("h2", { class: "flink-name", children: group.class_name }),
    group.class_desc && /* @__PURE__ */ jsx5("div", { class: "flink-desc", children: group.class_desc }),
    /* @__PURE__ */ jsx5("div", { class: "flink-list", children: group.link_list.map((item) => /* @__PURE__ */ jsx5("div", { class: "flink-list-item", children: /* @__PURE__ */ jsxs5("a", { href: item.link, title: item.name, target: "_blank", rel: "noopener noreferrer", children: [
      /* @__PURE__ */ jsx5("div", { class: "flink-item-icon", children: /* @__PURE__ */ jsx5(
        "img",
        {
          src: item.avatar,
          alt: item.name,
          loading: "lazy",
          referrerPolicy: "no-referrer"
        }
      ) }),
      /* @__PURE__ */ jsxs5("div", { class: "flink-item-info", children: [
        /* @__PURE__ */ jsx5("div", { class: "flink-item-name", children: item.name }),
        /* @__PURE__ */ jsx5("div", { class: "flink-item-desc", title: item.descr, children: item.descr })
      ] })
    ] }) })) })
  ] })) });
}

// src/styles/tokens.ts
var butterflyWebfontLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Open+Sans:wght@400;600;700&display=swap"
  },
  {
    rel: "stylesheet",
    href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css"
  },
  {
    rel: "stylesheet",
    href: "https://s1.hdslb.com/bfs/static/jinkela/long/font/medium.css"
  }
];
var butterflyTokenCss = `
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
  --bf-card-shadow: 0 2px 10px rgba(7, 17, 27, 0.035);
  --bf-card-hover-shadow: 0 4px 16px rgba(7, 17, 27, 0.065);
  --bf-btn-bg: #49b1f5;
  --bf-btn-hover-bg: #ff7242;
  --bf-btn-color: #ffffff;
}
`;

// src/styles/butterfly.ts
var butterflyCss = `
${butterflyTokenCss}

html:has(body[data-slug="index"]) {
  scroll-padding-top: 0;
}

body[data-slug="index"] #quartz-root.page {
  max-width: none;
  padding: 0;
}

body[data-slug="index"] #quartz-root > #quartz-body {
  display: block;
  padding: 0;
}

body[data-slug="index"] #quartz-root > #quartz-body > .sidebar,
body[data-slug="index"] .center > .page-header,
body[data-slug="index"] .center > hr,
body[data-slug="index"] .center > .page-footer {
  display: none;
}

body[data-slug="index"] #quartz-body > .center {
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
}

body[data-slug="index"] #quartz-body > footer {
  box-sizing: border-box;
  min-width: 0;
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px;
}

.bf-home *,
.bf-home *::before,
.bf-home *::after {
  box-sizing: border-box;
}

/* Configurable card shadow presets */
.bf-home[data-card-shadow="none"] {
  --bf-card-shadow: none;
  --bf-card-hover-shadow: none;
}

.bf-home[data-card-shadow="subtle"] {
  --bf-card-shadow: 0 2px 10px rgba(7, 17, 27, 0.035);
  --bf-card-hover-shadow: 0 4px 16px rgba(7, 17, 27, 0.065);
}

.bf-home[data-card-shadow="medium"] {
  --bf-card-shadow: 0 4px 14px rgba(7, 17, 27, 0.065);
  --bf-card-hover-shadow: 0 6px 20px rgba(7, 17, 27, 0.11);
}

.bf-home[data-card-shadow="butterfly"] {
  --bf-card-shadow: 0 3px 8px 6px rgba(7, 17, 27, 0.05);
  --bf-card-hover-shadow: 0 3px 8px 6px rgba(7, 17, 27, 0.09);
}

.bf-icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.14em;
  flex-shrink: 0;
}

/* ===== Official Butterfly #page-header.full_page curtain ===== */
#page-header.full_page {
  display: block;
  margin: 0;
  padding: 0;
  gap: 0;
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  background-color: #080a0c;
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  transition: all 0.5s;
}

#page-header.full_page.has-mask::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.44) 0%,
    rgba(0, 0, 0, 0.16) 48%,
    rgba(0, 0, 0, 0.32) 100%
  );
  pointer-events: none;
}

/* ===== Official Butterfly #nav ===== */
#page-header #nav {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  padding: 0 36px;
  width: 100%;
  height: var(--bf-nav-height);
  font-size: 16px;
  transition: all 0.45s ease;
}

#page-header #nav #blog-info {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
}

#page-header #nav .nav-site-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.94);
  text-decoration: none;
  font-family: var(--titleFont);
  font-size: 1.15em;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
  transition: color 0.25s ease;
}

#page-header #nav .nav-site-title:hover {
  color: #ffffff;
}

#page-header #nav .site-icon {
  height: 32px;
  width: auto;
  border-radius: 6px;
}

#page-header #nav #menus {
  display: flex;
  align-items: center;
  gap: 6px;
}

#page-header #nav .menus_items {
  display: inline-flex;
  align-items: center;
}

#page-header #nav .menus_item {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0 0 0 18px;
}

#page-header #nav .site-page {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.92em;
  font-weight: 400;
  line-height: 1.4;
  text-decoration: none;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.35);
  cursor: pointer;
  transition: color 0.25s ease;
}

#page-header #nav .site-page:hover {
  color: #ffffff;
}

/* Official Butterfly sliding bottom underline */
#page-header #nav .site-page:not(.child)::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  border-radius: 999px;
  background-color: var(--secondary);
  transition: width 0.3s ease-in-out;
}

#page-header #nav .menus_item:hover > .site-page:not(.child)::after,
#page-header #nav .site-page:not(.child):hover::after {
  width: 100%;
}

/* Chevron rotation on group hover */
#page-header #nav .menus_item > .site-page.group .bf-chevron {
  width: 0.85em;
  height: 0.85em;
  margin-left: 1px;
  transition: transform 0.3s ease;
}

#page-header #nav .menus_item:hover > .site-page.group .bf-chevron {
  transform: rotate(180deg);
}

/* Official Butterfly floating dropdown card (.menus_item_child) */
#page-header #nav .menus_item_child {
  position: absolute;
  top: 100%;
  right: 0;
  display: none;
  margin: 8px 0 0;
  padding: 6px;
  min-width: 148px;
  width: max-content;
  list-style: none;
  background-color: var(--bf-dropdown-bg-light);
  border: 1px solid var(--lightgray);
  border-radius: 8px;
  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.26);
  animation: bf-sub-menus 0.26s 0.05s ease both;
  z-index: 95;
}

:root[saved-theme="dark"] #page-header #nav .menus_item_child {
  background-color: var(--bf-dropdown-bg-dark);
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 28px -4px rgba(0, 0, 0, 0.55);
}

/* Invisible hover bridge so pointer never drops menu */
#page-header #nav .menus_item_child::before {
  content: "";
  position: absolute;
  top: -12px;
  left: 0;
  width: 100%;
  height: 16px;
}

#page-header #nav .menus_item:hover .menus_item_child,
#page-header #nav .menus_item:focus-within .menus_item_child {
  display: block;
}

#page-header #nav .menus_item_child li {
  list-style: none;
  border-radius: 6px;
  transition: background-color 0.2s ease;
}

#page-header #nav .menus_item_child li:hover {
  background-color: var(--highlight);
}

#page-header #nav .menus_item_child li a.site-page.child {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 14px;
  color: var(--dark);
  text-shadow: none;
  font-size: 0.88em;
}

#page-header #nav .menus_item_child li a.site-page.child:hover {
  color: var(--secondary);
}

/* Search & Darkmode slots integrated cleanly into #nav */
#page-header #nav .bf-nav-tools {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-left: 18px;
}

#page-header #nav .bf-nav-tools.bf-nav-search {
  margin-left: 0;
}

#page-header #nav .bf-nav-tools .search {
  width: auto;
  min-width: 0;
  max-width: none;
  height: auto;
  display: inline-flex;
  align-items: center;
}

#page-header #nav .bf-nav-tools .search-button {
  background: transparent;
  border: 0;
  height: auto;
  padding: 6px 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  line-height: 1.4;
  font-size: 0.92em;
}

#page-header #nav .bf-nav-tools .search-button svg {
  width: 15px;
  height: 15px;
  min-width: 15px;
  margin: 0;
}

#page-header #nav .bf-nav-tools .search-button p {
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1em;
  line-height: 1.4;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.35);
}

#page-header #nav .bf-nav-tools .search-button svg .search-path {
  stroke: rgba(255, 255, 255, 0.92);
}

#page-header #nav .bf-nav-tools .darkmode {
  margin: 0;
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#page-header #nav .bf-nav-tools .darkmode svg {
  width: 16px;
  height: 16px;
  top: calc(50% - 8px);
  left: calc(50% - 8px);
  fill: rgba(255, 255, 255, 0.92);
  color: rgba(255, 255, 255, 0.92);
}

#page-header #nav #toggle-menu {
  display: none;
  background: transparent;
  border: 0;
  padding: 6px;
  margin-left: 8px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.2em;
  cursor: pointer;
}

/* ===== Official Butterfly nav-fixed + nav-visible scroll glassmorphism ===== */
#page-header.nav-fixed #nav {
  position: fixed;
  top: calc(var(--bf-nav-height) * -1);
  z-index: 91;
  background: var(--bf-nav-bg-light);
  box-shadow: 0 5px 12px -6px rgba(37, 33, 45, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: transform 0.25s ease-in-out, opacity 0.25s ease-in-out;
  will-change: transform;
}

:root[saved-theme="dark"] #page-header.nav-fixed #nav {
  background: var(--bf-nav-bg-dark);
  box-shadow: 0 5px 14px -6px rgba(0, 0, 0, 0.55);
}

#page-header.nav-fixed #nav .nav-site-title,
#page-header.nav-fixed #nav .site-page,
#page-header.nav-fixed #nav #toggle-menu,
#page-header.nav-fixed #nav .bf-nav-tools .search-button p {
  color: var(--dark);
  text-shadow: none;
}

#page-header.nav-fixed #nav .bf-nav-tools .search-button svg .search-path {
  stroke: var(--dark);
}

#page-header.nav-fixed #nav .bf-nav-tools .darkmode svg {
  fill: var(--dark);
  color: var(--dark);
}

#page-header.nav-fixed #nav .site-page:hover,
#page-header.nav-fixed #nav .nav-site-title:hover {
  color: var(--secondary);
}

#page-header.nav-fixed.fixed #nav {
  top: 0;
}

#page-header.nav-visible:not(.fixed) #nav {
  transform: translate3d(0, 100%, 0);
}

/* ===== Official Butterfly #site-info & #scroll-down ===== */
#page-header.full_page #site-info {
  position: absolute;
  top: 42%;
  left: 0;
  right: 0;
  z-index: 2;
  padding: 0 24px;
  text-align: center;
  animation: bf-title-scale 0.9s ease both;
}

#page-header #site-title {
  margin: 0 0 16px;
  color: #ffffff;
  font-family: var(--titleFont);
  font-size: 42px;
  font-weight: 700;
  line-height: 1.45;
  text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.55);
}

#page-header #site-subtitle {
  margin: 0;
  color: rgba(255, 255, 255, 0.92);
  font-family: var(--bodyFont);
  font-size: 22px;
  font-weight: 400;
  line-height: 1.5;
  min-height: 1.6em;
  text-shadow: 1px 2px 8px rgba(0, 0, 0, 0.55);
}

#page-header .typed-cursor {
  display: inline-block;
  margin-left: 3px;
  animation: bf-blink 0.8s step-end infinite;
}

#page-header #scroll-down {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  cursor: pointer;
}

#page-header #scroll-down .scroll-down-effects {
  width: 28px;
  height: 28px;
  animation: bf-scroll-down 1.6s ease-in-out infinite;
}

/* ===== Mobile slide-over drawer ===== */
.bf-drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.45);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}

.bf-drawer-mask.open {
  opacity: 1;
  pointer-events: auto;
}

.bf-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 101;
  width: 270px;
  max-width: 82vw;
  background: var(--light);
  border-left: 1px solid var(--lightgray);
  padding: 20px;
  transform: translateX(100%);
  transition: transform 0.28s ease;
  overflow-y: auto;
}

.bf-drawer.open {
  transform: translateX(0);
}

.bf-drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--lightgray);
  font-weight: 700;
  color: var(--dark);
}

.bf-drawer-close {
  background: transparent;
  border: 0;
  color: var(--darkgray);
  font-size: 20px;
  cursor: pointer;
}

.bf-drawer-list,
.bf-drawer-sublist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.bf-drawer-list a,
.bf-drawer-group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  color: var(--dark);
  text-decoration: none;
  border-radius: 6px;
  font-size: 15px;
}

.bf-drawer-group-title {
  font-weight: 700;
  color: var(--darkgray);
  margin-top: 6px;
}

.bf-drawer-sublist {
  padding-left: 16px;
}

.bf-drawer-list a:hover {
  background: var(--highlight);
  color: var(--secondary);
}

/* ===== Home reading feed & official Butterfly cards ===== */
.bf-home .home-reading {
  max-width: 1180px;
  margin: auto;
  padding: 56px 24px 72px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 28px;
  align-items: start;
  scroll-margin-top: 0;
}

.bf-home .home-section-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 16px;
  padding: 0 4px;
}

.bf-home .home-section-heading h2 {
  margin: 0;
  font: 700 22px/1.4 var(--headerFont);
}

.bf-home .home-section-heading > a {
  font-size: 13px;
  white-space: nowrap;
}

/* Official Butterfly .recent-post-item cards */
.bf-home .home-post.recent-post-item {
  padding: 26px 32px;
  margin-bottom: 20px;
  border-radius: 10px;
  border: 1px solid var(--lightgray);
  background: var(--bf-card-bg-light);
  box-shadow: var(--bf-card-shadow);
  transition:
    box-shadow 0.3s ease,
    border-color 0.25s ease,
    transform 0.25s ease;
}

:root[saved-theme="dark"] .bf-home .home-post.recent-post-item {
  background: var(--bf-card-bg-dark);
  border-color: rgba(255, 255, 255, 0.06);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.32);
}

.bf-home .home-post.recent-post-item:hover {
  box-shadow: var(--bf-card-hover-shadow);
  border-color: var(--secondary);
}

:root[saved-theme="dark"] .bf-home .home-post.recent-post-item:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.48);
}

.bf-home .home-post h3 {
  margin: 0 0 10px;
  font: 700 22px/1.4 var(--headerFont);
}

.bf-home .home-post h3 a {
  color: var(--dark);
  font-weight: inherit;
  text-decoration: none;
  transition: color 0.2s;
}

.bf-home .home-post h3 a:hover {
  color: var(--secondary);
}

.bf-home .home-post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  font-size: 12.5px;
  color: var(--gray);
  margin-bottom: 12px;
}

.bf-home .home-post-meta > span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.bf-home .home-post-meta > span + span::before {
  content: "";
  height: 12px;
  border-left: 1px solid var(--lightgray);
  margin-right: 9px;
}

.bf-home .home-post p {
  margin: 0;
  font-size: 14px;
  line-height: 1.9;
  color: var(--darkgray);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Official Butterfly #aside-content & .card-widget */
.bf-home #aside-content {
  min-width: 0;
}

.bf-home #aside-content .sticky_layout {
  position: sticky;
  top: 76px;
}

.bf-home #aside-content .card-widget {
  position: relative;
  overflow: hidden;
  margin-bottom: 20px;
  padding: 22px 24px;
  border-radius: 10px;
  border: 1px solid var(--lightgray);
  background: var(--bf-card-bg-light);
  box-shadow: var(--bf-card-shadow);
  transition:
    box-shadow 0.3s ease,
    border-color 0.25s ease;
}

:root[saved-theme="dark"] .bf-home #aside-content .card-widget {
  background: var(--bf-card-bg-dark);
  border-color: rgba(255, 255, 255, 0.06);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.32);
}

.bf-home #aside-content .card-widget:hover {
  box-shadow: var(--bf-card-hover-shadow);
}

.bf-home #aside-content .card-info {
  text-align: center;
}

.bf-home #aside-content .card-info .avatar-img {
  width: 104px;
  height: 104px;
  margin: 0 auto 14px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--lightgray);
}

.bf-home #aside-content .card-info .avatar-img img {
  width: 100%;
  height: 100%;
  margin: 0;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.bf-home #aside-content .card-info .avatar-img img:hover {
  transform: rotate(360deg);
}

.bf-home #aside-content .card-info .author-info-name {
  font-family: var(--headerFont);
  font-size: 22px;
  font-weight: 700;
  color: var(--dark);
  line-height: 1.35;
}

.bf-home #aside-content .card-info .author-info-description {
  margin-top: 8px;
}

.bf-home #aside-content .card-info .author-info-description p {
  margin: 0;
  white-space: pre-line;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--darkgray);
}

.bf-home #aside-content .card-info .site-data {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 18px 0 6px;
}

.bf-home #aside-content .card-info .site-data a {
  display: block;
  text-decoration: none;
  color: var(--dark);
  transition: color 0.2s ease;
}

.bf-home #aside-content .card-info .site-data a:hover {
  color: var(--bf-btn-bg);
}

.bf-home #aside-content .card-info .site-data .headline {
  font-size: 13px;
  color: var(--darkgray);
  line-height: 1.5;
}

.bf-home #aside-content .card-info .site-data .length-num {
  margin-top: 2px;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.4;
}

/* Official Butterfly #card-info-btn (#49b1f5 -> #ff7242 sweep) */
.bf-home #aside-content .card-info #card-info-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  height: 38px;
  border-radius: 7px;
  background-color: var(--bf-btn-bg);
  color: var(--bf-btn-color);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.25s ease;
}

.bf-home #aside-content .card-info #card-info-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: var(--bf-btn-hover-bg);
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 0.35s ease-out;
}

.bf-home #aside-content .card-info #card-info-btn:hover::before {
  transform: scaleX(1);
}

.bf-home #aside-content .card-info .card-info-social-icons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
  margin-top: 16px;
}

.bf-home #aside-content .card-info .card-info-social-icons .social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dark);
  font-size: 19px;
  text-decoration: none;
  transition:
    color 0.25s ease,
    transform 0.35s ease;
}

.bf-home #aside-content .card-info .card-info-social-icons .social-icon:hover {
  color: var(--bf-btn-bg);
  transform: rotate(360deg);
}

/* Secondary sidebar cards (tags & series) */
.bf-home #aside-content .item-headline {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--lightgray);
  font-size: 15.5px;
  font-weight: 700;
  color: var(--dark);
}

.bf-home #aside-content .card-tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bf-home #aside-content .card-tag-cloud a {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--darkgray);
  background: var(--highlight);
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.bf-home #aside-content .card-tag-cloud a:hover {
  color: #ffffff;
  background: var(--bf-btn-bg);
}

.bf-home #aside-content .card-empty {
  font-size: 13px;
  color: var(--gray);
}

.bf-home #aside-content .aside-list {
  display: flex;
  flex-direction: column;
}

.bf-home #aside-content .aside-list-item {
  display: block;
  padding: 10px 0;
  text-decoration: none;
  border-bottom: 1px dashed var(--lightgray);
  transition: color 0.2s ease;
}

.bf-home #aside-content .aside-list-item:first-child {
  padding-top: 2px;
}

.bf-home #aside-content .aside-list-item:last-child {
  padding-bottom: 2px;
  border-bottom: 0;
}

.bf-home #aside-content .aside-item-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dark);
  line-height: 1.5;
  transition: color 0.2s ease;
}

.bf-home #aside-content .aside-list-item:hover .aside-item-title {
  color: var(--bf-btn-bg);
}

.bf-home #aside-content .aside-item-date {
  margin-top: 2px;
  font-size: 12px;
  color: var(--gray);
  line-height: 1.4;
}

/* ===== Official Butterfly .flink friend links ===== */
.bf-flink {
  margin: 0 0 28px;
}

.bf-flink .flink-group + .flink-group {
  margin-top: 28px;
}

.bf-flink .flink-name {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
  color: var(--dark);
  line-height: 1.4;
}

.bf-flink .flink-desc {
  margin: 0 0 14px;
  font-size: 14px;
  color: var(--darkgray);
  line-height: 1.6;
}

.bf-flink .flink-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.bf-flink .flink-list-item {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--lightgray);
  background: var(--light);
  isolation: isolate;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.bf-flink .flink-list-item::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--highlight);
  transform: scale(0);
  border-radius: 10px;
  transition: transform 0.28s ease-out;
}

.bf-flink .flink-list-item:hover {
  border-color: var(--secondary);
  box-shadow: 0 6px 18px rgba(37, 33, 45, 0.08);
}

.bf-flink .flink-list-item:hover::before,
.bf-flink .flink-list-item:focus-within::before {
  transform: scale(1);
}

.bf-flink .flink-list-item a {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 90px;
  padding: 0 14px;
  color: var(--dark);
  text-decoration: none;
  background: transparent;
}

.bf-flink .flink-item-icon {
  flex-shrink: 0;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--lightgray);
  transition:
    width 0.28s ease-out,
    margin 0.28s ease-out,
    opacity 0.22s ease;
}

.bf-flink .flink-list-item:hover .flink-item-icon {
  width: 0;
  margin-right: -14px;
  opacity: 0;
}

.bf-flink .flink-item-icon img {
  width: 100%;
  height: 100%;
  margin: 0;
  border-radius: 0;
  object-fit: cover;
  display: block;
}

.bf-flink .flink-item-info {
  min-width: 0;
  flex: 1;
}

.bf-flink .flink-item-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--dark);
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bf-flink .flink-item-desc {
  margin-top: 4px;
  font-size: 13px;
  color: var(--darkgray);
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 640px) {
  .bf-flink .flink-list {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ===== Keyframes aligned with Butterfly ===== */
@keyframes bf-sub-menus {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bf-title-scale {
  0% {
    opacity: 0;
    transform: translateY(14px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bf-scroll-down {
  0%,
  100% {
    opacity: 0.45;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(7px);
  }
}

@keyframes bf-blink {
  50% {
    opacity: 0;
  }
}

@media (max-width: 800px) {
  #page-header.full_page {
    background-attachment: scroll;
    min-height: 500px;
  }

  #page-header #nav {
    padding: 0 16px;
  }

  #page-header #nav .menus_items,
  #page-header #nav .bf-nav-tools .search-button p {
    display: none;
  }

  #page-header #nav #toggle-menu {
    display: inline-flex;
    align-items: center;
  }

  #page-header #site-title {
    font-size: 28px;
  }

  #page-header #site-subtitle {
    font-size: 16px;
  }

  .bf-home .home-reading {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 36px 16px;
  }

  .bf-home .home-post.recent-post-item {
    padding: 20px 22px;
  }

  .bf-home #aside-content .sticky_layout {
    position: static;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bf-home *,
  .bf-home *::before {
    animation: none !important;
    transition: none !important;
  }
}
`;

// src/scripts/butterfly.ts
function createButterflyBeforeDOMLoaded(wallpapers) {
  const list = (Array.isArray(wallpapers) ? wallpapers : [wallpapers]).filter(Boolean);
  if (list.length <= 1) return "";
  return `
;(function () {
  var list = ${JSON.stringify(list)};
  var key = "bf_last_wallpaper";
  var last = null;
  try { last = sessionStorage.getItem(key); } catch (e) {}
  var candidates = list.filter(function (u) { return u !== last; });
  var pool = candidates.length > 0 ? candidates : list;
  var chosen = pool[Math.floor(Math.random() * pool.length)];
  try { sessionStorage.setItem(key, chosen); } catch (e) {}
  document.documentElement.style.setProperty("--bf-hero-bg", "url('" + chosen + "')");
  window.__bfHeroBgPicked = true;
})();
`;
}
var butterflyScript = `
document.addEventListener("nav", () => {
  const header = document.getElementById("page-header");
  if (!header) return;

  // On SPA navigation back to home (after initial load), pick a fresh random wallpaper cleanly.
  // On initial page load, beforeDOMLoaded already set --bf-hero-bg before first paint (zero flash).
  if (window.__bfHeroBgPicked) {
    window.__bfHeroBgPicked = false;
  } else {
    const rawWallpapers = header.getAttribute("data-wallpapers");
    if (rawWallpapers) {
      try {
        const list = JSON.parse(rawWallpapers).filter(Boolean);
        if (list.length > 1) {
          const key = "bf_last_wallpaper";
          const last = sessionStorage.getItem(key);
          const candidates = list.filter((u) => u !== last);
          const pool = candidates.length > 0 ? candidates : list;
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          sessionStorage.setItem(key, chosen);
          document.documentElement.style.setProperty("--bf-hero-bg", "url('" + chosen + "')");
        }
      } catch {
        // ignore invalid JSON
      }
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. Scroll nav-fixed / nav-visible behavior
  // "hero" mode: only reveal on scroll-up when the entire navbar still fits inside #page-header canvas
  const stickyMode = header.getAttribute("data-sticky-mode") || "hero";
  const navEl = document.getElementById("nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    if (stickyMode === "none") return;
    const currentY = window.scrollY;
    const isUp = currentY < lastY;
    lastY = currentY;

    const navHeight = navEl ? navEl.offsetHeight || 60 : 60;
    const fitsInHero = header.getBoundingClientRect().bottom >= navHeight;

    if (currentY <= 56) {
      header.classList.remove("nav-fixed", "nav-visible");
      return;
    }

    if (stickyMode === "hero") {
      if (fitsInHero) {
        header.classList.add("nav-fixed");
        if (isUp) {
          header.classList.add("nav-visible");
        } else {
          header.classList.remove("nav-visible");
        }
      } else {
        header.classList.remove("nav-visible");
      }
      return;
    }

    // stickyMode === "always"
    header.classList.add("nav-fixed");
    if (isUp) {
      header.classList.add("nav-visible");
    } else {
      header.classList.remove("nav-visible");
    }
  };
  if (stickyMode !== "none") {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Typed subtitle animation
  const typedEl = header.querySelector("#subtitle");
  let rawList = [];
  if (typedEl) {
    try {
      rawList = JSON.parse(typedEl.getAttribute("data-subtitles") || "[]");
    } catch {
      rawList = [typedEl.textContent || ""];
    }
  }
  const subtitles = rawList.filter(Boolean);
  let timer;
  let sentenceIdx = 0;
  let charPos = 0;
  let deleting = false;

  const tick = () => {
    if (!typedEl || subtitles.length === 0) return;
    const current = subtitles[sentenceIdx % subtitles.length];
    charPos += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, charPos);

    let delay = deleting ? 35 : 85;
    if (charPos === current.length) {
      deleting = true;
      delay = 2800;
    } else if (charPos === 0) {
      deleting = false;
      sentenceIdx = (sentenceIdx + 1) % subtitles.length;
      delay = 650;
    } else if (!deleting && current[charPos - 1] === ".") {
      delay = 500;
    }
    timer = setTimeout(tick, delay);
  };

  if (typedEl && subtitles.length > 0 && !reducedMotion.matches) {
    typedEl.textContent = "";
    timer = setTimeout(tick, 450);
  }

  // 3. Smooth scroll-down button & hash links
  const targetId = header.getAttribute("data-scroll-target") || "latest";
  const scrollLinks = document.querySelectorAll('a[href="#' + targetId + '"]');
  const onScrollClick = (event) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    window.scrollTo({
      top: Math.ceil(window.scrollY + target.getBoundingClientRect().top),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  };
  scrollLinks.forEach((el) => el.addEventListener("click", onScrollClick));

  // 4. Mobile drawer toggle
  const toggleBtn = document.getElementById("toggle-menu");
  const drawer = document.getElementById("bf-drawer");
  const mask = document.getElementById("bf-drawer-mask");
  const closeBtn = document.getElementById("bf-drawer-close");
  const setDrawer = (open) => {
    drawer?.classList.toggle("open", open);
    mask?.classList.toggle("open", open);
    toggleBtn?.setAttribute("aria-expanded", String(open));
  };
  const onOpen = () => setDrawer(true);
  const onClose = () => setDrawer(false);
  toggleBtn?.addEventListener("click", onOpen);
  mask?.addEventListener("click", onClose);
  closeBtn?.addEventListener("click", onClose);

  if (typeof window.addCleanup === "function") {
    window.addCleanup(() => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      if (typedEl && subtitles[0]) typedEl.textContent = subtitles[0];
      scrollLinks.forEach((el) => el.removeEventListener("click", onScrollClick));
      toggleBtn?.removeEventListener("click", onOpen);
      mask?.removeEventListener("click", onClose);
      closeBtn?.removeEventListener("click", onClose);
    });
  }
});
`;
export {
  ButterflyFlinkView,
  ButterflyHeroCurtain,
  ButterflyHomeView,
  ButterflyIcon,
  ButterflyNavbar,
  butterflyCss,
  butterflyScript,
  butterflyTokenCss,
  butterflyWebfontLinks,
  createButterflyBeforeDOMLoaded,
  isMenuGroup
};
