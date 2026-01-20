export interface ScrapedNavItem {
    title: string;
    url: string;
}
export interface ScrapedNavigationSection {
    title: string;
    items: ScrapedNavItem[];
}
