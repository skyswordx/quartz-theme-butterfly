import type { ComponentChildren } from "preact";
import type { ButterflyHeroConfig, ButterflyNavConfig } from "../config";
export interface HeroCurtainProps {
    siteTitle: string;
    nav: ButterflyNavConfig;
    hero: ButterflyHeroConfig;
    searchSlot?: ComponentChildren;
    darkmodeSlot?: ComponentChildren;
}
export declare function ButterflyHeroCurtain({ siteTitle, nav, hero, searchSlot, darkmodeSlot, }: HeroCurtainProps): import("preact").JSX.Element;
