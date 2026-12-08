export type ButterflyIconName = "home" | "compass" | "book" | "archive" | "tag" | "folder" | "list" | "message" | "user" | "link" | "github" | "rss" | "mail" | "heart" | "train" | "info";
export interface ButterflyMenuLink {
    label: string;
    href: string;
    icon?: ButterflyIconName;
    external?: boolean;
}
export interface ButterflyMenuGroup {
    label: string;
    icon?: ButterflyIconName;
    children: ButterflyMenuLink[];
}
export type ButterflyMenuItem = ButterflyMenuLink | ButterflyMenuGroup;
export declare function isMenuGroup(item: ButterflyMenuItem): item is ButterflyMenuGroup;
export type ButterflyNavStickyMode = "hero" | "always" | "none";
export interface ButterflyNavConfig {
    /** Site title shown on the left side of #nav (maps to Butterfly nav.display_title) */
    displayTitle?: boolean;
    /** Optional logo image URL (maps to Butterfly nav.logo) */
    logo?: string;
    /** Keep navigation bar pinned instead of hide-on-scroll-down (maps to Butterfly nav.fixed) */
    fixed?: boolean;
    /**
     * Scroll sticky behavior:
     * - "hero" (default): reveal on scroll-up only while the full navbar height still sits completely over the hero canvas
     * - "always": reveal on scroll-up anywhere on the page (classic Butterfly)
     * - "none": never stick on scroll
     */
    stickyMode?: ButterflyNavStickyMode;
    /** Navigation items aligned with official Butterfly menu config */
    menu: ButterflyMenuItem[];
}
export interface ButterflyHeroConfig {
    /** Full-screen hero wallpaper URL or array of URLs (random on each visit, aligned with Butterfly) */
    wallpaper: string | string[];
    wallpaperAlt?: string;
    /** Main title on hero curtain (#site-title) */
    title: string;
    /** Subtitle line(s) for typed animation (#site-subtitle) */
    subtitles: string[];
    /** Enable dark mask overlay on hero curtain (maps to Butterfly mask.header) */
    mask?: boolean;
    /** Target element id for the bottom scroll-down arrow */
    scrollTargetId?: string;
}
export interface ButterflySocialLink {
    label: string;
    href: string;
    icon: ButterflyIconName;
    external?: boolean;
}
export interface ButterflyProfileButton {
    label: string;
    href: string;
    icon?: ButterflyIconName;
    external?: boolean;
}
export interface ButterflyProfileConfig {
    name: string;
    avatar: string;
    description: string;
    /** Official Butterfly #card-info-btn (e.g. Follow Me) */
    button?: ButterflyProfileButton;
    /** Icon-only social row at bottom of card-info */
    socials?: ButterflySocialLink[];
    ctaLabel?: string;
    ctaHref?: string;
    links?: Array<{
        label: string;
        href: string;
    }>;
}
export interface ButterflySeriesItem {
    title: string;
    href: string;
    date?: string;
}
export interface ButterflyAsideConfig {
    /** Show auto tag cloud card below author card */
    showTags?: boolean;
    tagsTitle?: string;
    /** Show curated / series posts card below tag cloud */
    seriesTitle?: string;
    series?: ButterflySeriesItem[];
}
export interface ButterflyFeedConfig {
    heading?: string;
    allPostsLabel?: string;
    allPostsHref?: string;
    /** Prefix used to filter blog posts from Quartz allFiles (default: "blog/") */
    blogPrefix?: string;
    maxPosts?: number;
    defaultTag?: string;
}
export interface ButterflyFriendLink {
    name: string;
    link: string;
    avatar: string;
    descr: string;
}
export interface ButterflyFriendGroup {
    class_name: string;
    class_desc?: string;
    link_list: ButterflyFriendLink[];
}
export type ButterflyCardShadowPreset = "none" | "subtle" | "medium" | "butterfly";
export interface ButterflyThemeConfig {
    nav: ButterflyNavConfig;
    hero: ButterflyHeroConfig;
    profile: ButterflyProfileConfig;
    aside?: ButterflyAsideConfig;
    feed?: ButterflyFeedConfig;
    /** Card shadow intensity preset (default: "subtle") */
    cardShadow?: ButterflyCardShadowPreset;
    /** Friend links page slug (default: "link") */
    linksSlug?: string;
    /** Friend link groups aligned with official Butterfly _data/link.yml */
    links?: ButterflyFriendGroup[];
}
