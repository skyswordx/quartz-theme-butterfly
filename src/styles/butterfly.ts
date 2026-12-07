import { butterflyTokenCss } from "./tokens"

export const butterflyCss = `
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

/* When sticky navbar is popped out strictly over the dark hero canvas */
#page-header.nav-fixed.nav-on-hero #nav {
  background: rgba(12, 11, 18, 0.48);
  box-shadow: 0 4px 16px -4px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

#page-header.nav-fixed.nav-on-hero #nav .nav-site-title,
#page-header.nav-fixed.nav-on-hero #nav .site-page,
#page-header.nav-fixed.nav-on-hero #nav #toggle-menu,
#page-header.nav-fixed.nav-on-hero #nav .bf-nav-tools .search-button p {
  color: rgba(255, 255, 255, 0.94);
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.35);
}

#page-header.nav-fixed.nav-on-hero #nav .bf-nav-tools .search-button svg .search-path {
  stroke: rgba(255, 255, 255, 0.94);
}

#page-header.nav-fixed.nav-on-hero #nav .bf-nav-tools .darkmode svg {
  fill: rgba(255, 255, 255, 0.94);
  color: rgba(255, 255, 255, 0.94);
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
`
