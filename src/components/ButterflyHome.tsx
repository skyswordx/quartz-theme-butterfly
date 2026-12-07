import type { ComponentChildren } from "preact"
import type { ButterflyThemeConfig } from "../config"
import { ButterflyIcon } from "../icons"
import { ButterflyHeroCurtain } from "./HeroCurtain"

export interface ButterflyPostSummary {
  title: string
  href: string
  description?: string
  createdLabel?: ComponentChildren
  modifiedLabel?: ComponentChildren
  tag?: string
}

export interface ButterflySiteStats {
  posts: number
  tags: number
  links: number
}

export interface ButterflyTagSummary {
  name: string
  href: string
  count: number
}

export interface ButterflyHomeViewProps {
  siteTitle: string
  config: ButterflyThemeConfig
  posts: ButterflyPostSummary[]
  stats?: ButterflySiteStats
  tags?: ButterflyTagSummary[]
  searchSlot?: ComponentChildren
  darkmodeSlot?: ComponentChildren
}

export function ButterflyHomeView({
  siteTitle,
  config,
  posts,
  stats,
  tags = [],
  searchSlot,
  darkmodeSlot,
}: ButterflyHomeViewProps) {
  const scrollTargetId = config.hero.scrollTargetId ?? "latest"
  const feedHeading = config.feed?.heading ?? "最近的记录"
  const allPostsLabel = config.feed?.allPostsLabel ?? "全部文章 ↗"
  const allPostsHref = config.feed?.allPostsHref ?? "/blog/"
  const defaultTag = config.feed?.defaultTag ?? "笔记与写作"
  const linksHref = `/${config.linksSlug ?? "link"}`

  const postCount = stats?.posts ?? posts.length
  const tagCount = stats?.tags ?? tags.length
  const linkCount =
    stats?.links ?? (config.links?.reduce((sum, g) => sum + g.link_list.length, 0) ?? 0)

  const showTags = config.aside?.showTags ?? true
  const tagsTitle = config.aside?.tagsTitle ?? "标签"
  const seriesItems = config.aside?.series ?? []
  const seriesTitle = config.aside?.seriesTitle ?? "系列文章"

  const cardShadow = config.cardShadow ?? "subtle"

  return (
    <main class="bf-home" data-card-shadow={cardShadow}>
      <ButterflyHeroCurtain
        siteTitle={siteTitle}
        nav={config.nav}
        hero={config.hero}
        searchSlot={searchSlot}
        darkmodeSlot={darkmodeSlot}
      />
      <div class="home-reading" id={scrollTargetId}>
        <section class="home-posts recent-posts" aria-labelledby="home-posts-title">
          <div class="home-section-heading">
            <h2 id="home-posts-title">{feedHeading}</h2>
            <a href={allPostsHref}>{allPostsLabel}</a>
          </div>
          {posts.map((post) => (
            <article class="home-post recent-post-item">
              <h3>
                <a href={post.href}>{post.title}</a>
              </h3>
              <div class="home-post-meta">
                {post.createdLabel && (
                  <span>
                    <ButterflyIcon name="calendar" />
                    发表于 {post.createdLabel}
                  </span>
                )}
                {post.modifiedLabel && (
                  <span>
                    <ButterflyIcon name="updated" />
                    更新于 {post.modifiedLabel}
                  </span>
                )}
                <span>
                  <ButterflyIcon name="tag" />
                  {post.tag ?? defaultTag}
                </span>
              </div>
              {post.description && <p>{post.description}</p>}
            </article>
          ))}
        </section>

        <aside id="aside-content" class="home-aside" aria-label="侧边栏">
          {/* 1. Official Butterfly card-info */}
          <div class="card-widget card-info">
            <div class="avatar-img">
              <img
                src={config.profile.avatar}
                alt={config.profile.name}
                width="104"
                height="104"
                loading="lazy"
              />
            </div>
            <div class="author-info-name">{config.profile.name}</div>
            <div class="author-info-description">
              <p>{config.profile.description}</p>
            </div>

            <div class="site-data">
              <a href={allPostsHref}>
                <div class="headline">文章</div>
                <div class="length-num">{postCount}</div>
              </a>
              <a href="/tags/">
                <div class="headline">标签</div>
                <div class="length-num">{tagCount}</div>
              </a>
              <a href={linksHref}>
                <div class="headline">友链</div>
                <div class="length-num">{linkCount}</div>
              </a>
            </div>

            {config.profile.button && (
              <a
                id="card-info-btn"
                href={config.profile.button.href}
                target={config.profile.button.external ? "_blank" : undefined}
                rel={config.profile.button.external ? "noopener noreferrer" : undefined}
              >
                {config.profile.button.icon && <ButterflyIcon name={config.profile.button.icon} />}
                <span>{config.profile.button.label}</span>
              </a>
            )}

            {config.profile.socials && config.profile.socials.length > 0 && (
              <div class="card-info-social-icons">
                {config.profile.socials.map((s) => (
                  <a
                    class="social-icon"
                    href={s.href}
                    title={s.label}
                    aria-label={s.label}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                  >
                    <ButterflyIcon name={s.icon} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div class="sticky_layout">
            {/* 2. Official Butterfly card-tags */}
            {showTags && (
              <div class="card-widget card-tags">
                <div class="item-headline">
                  <ButterflyIcon name="tag" />
                  <span>{tagsTitle}</span>
                </div>
                <div class="card-tag-cloud">
                  {tags.length > 0 ? (
                    tags.map((t) => (
                      <a href={t.href} title={`${t.name} (${t.count})`}>
                        {t.name}
                      </a>
                    ))
                  ) : (
                    <span class="card-empty">暂无标签</span>
                  )}
                </div>
              </div>
            )}

            {/* 3. Curated / series articles card */}
            {seriesItems.length > 0 && (
              <div class="card-widget card-series">
                <div class="item-headline">
                  <ButterflyIcon name="book" />
                  <span>{seriesTitle}</span>
                </div>
                <div class="aside-list">
                  {seriesItems.map((item) => (
                    <a class="aside-list-item" href={item.href}>
                      <div class="aside-item-title">{item.title}</div>
                      {item.date && <div class="aside-item-date">{item.date}</div>}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}
