export interface NavbarChild {
    id: string;
    title: string;
    slug: string;
    url: string;
}
export interface NavbarCategory {
    id: string;
    title: string;
    slug: string;
    children: NavbarChild[];
}
