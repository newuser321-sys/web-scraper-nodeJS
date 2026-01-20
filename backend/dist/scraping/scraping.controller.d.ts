import { ScrapingService } from './scraping.service';
import { NavbarCategory } from './types/navbar.types';
export declare class ScrapingController {
    private readonly scrapingService;
    constructor(scrapingService: ScrapingService);
    getLatestSnapshot(): Promise<import("./entities/navigation-snapshot.entity").NavigationSnapshotEntity>;
    scrapeNavigation(): Promise<{
        message: string;
    }>;
    getNavbarCategories(): Promise<NavbarCategory[]>;
    scrapeAndStoreHomepage(): Promise<{
        message: string;
    }>;
    getHomepage(): Promise<any>;
    getProducts(): Promise<any>;
    scrapeCategory(slug: string, pages?: string): Promise<{
        status: string;
    }>;
    getCategoryPage(slug: string, limit?: string, offset?: string): Promise<{
        total: number;
        products: import("./entities/category-products.entity").CategoryProductEntity[];
    }>;
}
