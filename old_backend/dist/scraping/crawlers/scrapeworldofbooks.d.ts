export interface WorldOfBooksProduct {
    id: string;
    title: string;
    author: string;
    price: number | null;
    image: string;
    url: string;
    inStock: boolean;
    section: string;
}
export interface WorldOfBooksSection {
    key: string;
    title: string;
    products: WorldOfBooksProduct[];
}
export declare class WorldOfBooksScraper {
    private readonly logger;
    scrapeHomepage(): Promise<WorldOfBooksSection[]>;
    private extractSections;
}
