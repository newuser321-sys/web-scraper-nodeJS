export interface ScrapedProduct {
    title: string;
    author: string;
    image: string;
    price: string;
    url: string;
}
export interface CategoryScrapeResult {
    categorySlug: string;
    products: ScrapedProduct[];
}
export declare class WorldOfBooksCategoryScraper {
    scrapeCategory(categorySlug: string, options?: {
        maxPages?: number;
        maxProducts?: number;
        maxDurationMs?: number;
    }): Promise<CategoryScrapeResult>;
    scrapeCategoryPage(categorySlug: string, pageIndex: number): Promise<CategoryScrapeResult>;
    private scrapeProductsFromPage;
}
