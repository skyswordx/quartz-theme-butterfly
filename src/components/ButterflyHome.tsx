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

export interface ButterflyHomeViewProps {
  siteTitle: string
  config: ButterflyThemeConfig
  posts: ButterflyPostSummary[]
  searchSlot?: ComponentChildren
  darkmodeSlot?: ComponentChildren
}

export function ButterflyHomeView({
  siteTitle,
  config,
  posts,
  searchSlot,
  darkmodeSlot,
}: ButterflyHomeViewProps) {
  const scrollTargetId = config.hero.scrollTargetId ?? "latest"
  const feedHeading = config.feed?.heading ?? "最近的记录"
  const allPostsLabel = config.feed?.allPostsLabel ?? "全部文章 ↗"
  const allPostsHref = config.feed?.allPostsHref ?? "/blog/"
  const defaultTag = config.feed?.defaultTag ?? "笔记与写作"

  return (
    <main class="bf-home">
      <ButterflyHeroCurtain
        siteTitle={siteTitle}
        nav={config.nav}
        hero={config.hero}
        searchSlot={searchSlot}
        darkmodeSlot={darkmodeSlot}
      />
      <div class="home-reading" id={scrollTargetId}>
        <section class="home-posts" aria-labelledby="home-posts-title">
          <div class="home-section-heading">
            <h2 id="home-posts-title">{feedHeading}</h2>
            <a href={allPostsHref}>{allPostsLabel}</a>
          </div>
          {posts.map((post) => (
            <article class="home-post">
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

        <aside class="home-profile" aria-label="关于作者">
          <img
            src={config.profile.avatar}
            alt={config.profile.name}
            width="88"
            height="88"
            loading="lazy"
          />
          <h2>{config.profile.name}</h2>
          <p>{config.profile.description}</p>
          {config.profile.ctaHref && (
            <a href={config.profile.ctaHref}>{config.profile.ctaLabel ?? "走进我的博客 ↗"}</a>
          )}
          {config.profile.links && config.profile.links.length > 0 && (
            <div class="home-profile-links">
              {config.profile.links.map((link) => (
                <a href={link.href}>{link.label}</a>
              ))}
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}
