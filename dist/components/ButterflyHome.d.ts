import type { ComponentChildren } from "preact";
import type { ButterflyThemeConfig } from "../config";
export interface ButterflyPostSummary {
    title: string;
    href: string;
    description?: string;
    createdLabel?: ComponentChildren;
    modifiedLabel?: ComponentChildren;
    tag?: string;
}
export interface ButterflySiteStats {
    posts: number;
    tags: number;
    links: number;
}
export interface ButterflyTagSummary {
    name: string;
    href: string;
    count: number;
}
export interface ButterflyHomeViewProps {
    siteTitle: string;
    config: ButterflyThemeConfig;
    posts: ButterflyPostSummary[];
    stats?: ButterflySiteStats;
    tags?: ButterflyTagSummary[];
    searchSlot?: ComponentChildren;
    darkmodeSlot?: ComponentChildren;
}
export declare function ButterflyHomeView({ siteTitle, config, posts, stats, tags, searchSlot, darkmodeSlot, }: ButterflyHomeViewProps): import("preact").JSX.Element;
