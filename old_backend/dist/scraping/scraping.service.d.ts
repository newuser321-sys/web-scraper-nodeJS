import { Repository } from 'typeorm';
import { NavigationSnapshotEntity } from './entities/navigation-snapshot.entity';
import { HomepageSnapshotEntity } from './entities/homepage-snapshot.entity';
import { NavbarCategory } from './types/navbar.types';
import { CategorySnapshotEntity } from './entities/category-snapshot.entity';
import { CategoryProductEntity } from './entities/category-products.entity';
export declare class ScrapingService {
    private snapshotRepo;
    private homepageRepo;
    private readonly categoryRepo;
    private readonly categoryProductRepo;
    private readonly logger;
    private readonly navigationScraper;
    private readonly wobScraper;
    private wobCategoryScraper;
    constructor(snapshotRepo: Repository<NavigationSnapshotEntity>, homepageRepo: Repository<HomepageSnapshotEntity>, categoryRepo: Repository<CategorySnapshotEntity>, categoryProductRepo: Repository<CategoryProductEntity>);
    scrapeAndStoreNavigation(): Promise<void>;
    getLatestSnapshot(): Promise<NavigationSnapshotEntity>;
    getNavbarCategories(): Promise<NavbarCategory[]>;
    scrapeAndStoreHomepage(): Promise<void>;
    getHomepageSections(): Promise<any>;
    getHomepageProducts(): Promise<any>;
    scrapeAndStoreCategory(slug: string, maxPages?: number): Promise<{
        status: string;
    }>;
    getCategoryPage(slug: string, limit: number, offset: number): Promise<{
        total: number;
        products: CategoryProductEntity[];
    }>;
}
