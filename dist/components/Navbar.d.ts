import type { ComponentChildren } from "preact";
import { type ButterflyNavConfig } from "../config";
export interface NavbarProps {
    siteTitle: string;
    nav: ButterflyNavConfig;
    searchSlot?: ComponentChildren;
    darkmodeSlot?: ComponentChildren;
}
export declare function ButterflyNavbar({ siteTitle, nav, searchSlot, darkmodeSlot }: NavbarProps): import("preact").JSX.Element;
