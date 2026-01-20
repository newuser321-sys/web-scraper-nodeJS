import { NavbarCategory } from '../types/navbar.types';
export interface NavItem {
    title: string;
    url: string;
}
export interface NavGroup {
    title: string | null;
    items: NavItem[];
}
export interface NavSection {
    title: string;
    groups: NavGroup[];
}
export declare class NavigationScraper {
    private readonly logger;
    scrapeNavigation(): Promise<NavSection[]>;
    buildNavbarFromSnapshot(data: NavSection[]): NavbarCategory[];
    private slugify;
}
