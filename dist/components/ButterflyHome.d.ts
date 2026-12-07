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
export interface ButterflyHomeViewProps {
    siteTitle: string;
    config: ButterflyThemeConfig;
    posts: ButterflyPostSummary[];
    searchSlot?: ComponentChildren;
    darkmodeSlot?: ComponentChildren;
}
export declare function ButterflyHomeView({ siteTitle, config, posts, searchSlot, darkmodeSlot, }: ButterflyHomeViewProps): import("preact").JSX.Element;
