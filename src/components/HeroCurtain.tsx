import type { ComponentChildren } from "preact"
import type { ButterflyHeroConfig, ButterflyNavConfig } from "../config"
import { ButterflyIcon } from "../icons"
import { ButterflyNavbar } from "./Navbar"

export interface HeroCurtainProps {
  siteTitle: string
  nav: ButterflyNavConfig
  hero: ButterflyHeroConfig
  searchSlot?: ComponentChildren
  darkmodeSlot?: ComponentChildren
}

export function ButterflyHeroCurtain({
  siteTitle,
  nav,
  hero,
  searchSlot,
  darkmodeSlot,
}: HeroCurtainProps) {
  const scrollTargetId = hero.scrollTargetId ?? "latest"
  const hasMask = hero.mask ?? true
  const stickyMode = nav.stickyMode ?? "hero"
  const fixedClass = stickyMode === "always" && nav.fixed ? " fixed" : ""
  const maskClass = hasMask ? " has-mask" : ""
  const initialSubtitle = hero.subtitles[0] ?? ""
  const wallpapers = Array.isArray(hero.wallpaper) ? hero.wallpaper : [hero.wallpaper]
  const primaryWallpaper = wallpapers[0] ?? ""

  const bgStyle =
    wallpapers.length > 1
      ? `background-image: var(--bf-hero-bg, url('${primaryWallpaper}'))`
      : `background-image: url('${primaryWallpaper}')`

  return (
    <header
      id="page-header"
      class={`full_page${maskClass}${fixedClass}`}
      data-scroll-target={scrollTargetId}
      data-sticky-mode={stickyMode}
      data-wallpapers={wallpapers.length > 1 ? JSON.stringify(wallpapers) : undefined}
      style={bgStyle}
      aria-label={hero.wallpaperAlt ?? hero.title}
    >
      <ButterflyNavbar
        siteTitle={siteTitle}
        nav={nav}
        searchSlot={searchSlot}
        darkmodeSlot={darkmodeSlot}
      />
      <div id="site-info">
        <h1 id="site-title">{hero.title}</h1>
        {hero.subtitles.length > 0 && (
          <p id="site-subtitle" aria-label={initialSubtitle}>
            <span id="subtitle" data-subtitles={JSON.stringify(hero.subtitles)} aria-hidden="true">
              {initialSubtitle}
            </span>
            <span class="typed-cursor" aria-hidden="true">
              |
            </span>
          </p>
        )}
      </div>
      <a id="scroll-down" href={`#${scrollTargetId}`} aria-label="向下阅读文章">
        <ButterflyIcon name="angle-down" className="scroll-down-effects" />
      </a>
    </header>
  )
}
