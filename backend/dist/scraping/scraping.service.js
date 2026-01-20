"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ScrapingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrapingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const navigation_snapshot_entity_1 = require("./entities/navigation-snapshot.entity");
const homepage_snapshot_entity_1 = require("./entities/homepage-snapshot.entity");
const navigation_crawler_1 = require("./crawlers/navigation.crawler");
const scrapeworldofbooks_1 = require("./crawlers/scrapeworldofbooks");
const category_snapshot_entity_1 = require("./entities/category-snapshot.entity");
const category_products_entity_1 = require("./entities/category-products.entity");
const category_crawler_1 = require("./crawlers/category.crawler");
let ScrapingService = ScrapingService_1 = class ScrapingService {
    snapshotRepo;
    homepageRepo;
    categoryRepo;
    categoryProductRepo;
    logger = new common_1.Logger(ScrapingService_1.name);
    navigationScraper = new navigation_crawler_1.NavigationScraper();
    wobScraper = new scrapeworldofbooks_1.WorldOfBooksScraper();
    wobCategoryScraper = new category_crawler_1.WorldOfBooksCategoryScraper();
    constructor(snapshotRepo, homepageRepo, categoryRepo, categoryProductRepo) {
        this.snapshotRepo = snapshotRepo;
        this.homepageRepo = homepageRepo;
        this.categoryRepo = categoryRepo;
        this.categoryProductRepo = categoryProductRepo;
    }
    async scrapeAndStoreNavigation() {
        this.logger.log('Scraping + storing navigation snapshot...');
        const navigation = await this.navigationScraper.scrapeNavigation();
        await this.snapshotRepo.clear();
        await this.snapshotRepo.save(this.snapshotRepo.create({
            source: 'worldofbooks',
            data: navigation,
        }));
        this.logger.log('Navigation snapshot stored successfully');
    }
    async getLatestSnapshot() {
        const [latest] = await this.snapshotRepo.find({
            order: { createdAt: 'DESC' },
            take: 1,
        });
        return latest ?? null;
    }
    async getNavbarCategories() {
        const [snapshot] = await this.snapshotRepo.find({
            order: { createdAt: 'DESC' },
            take: 1,
        });
        if (!snapshot) {
            this.logger.warn('No navigation snapshot found');
            return [];
        }
        return this.navigationScraper.buildNavbarFromSnapshot(snapshot.data);
    }
    async scrapeAndStoreHomepage() {
        this.logger.log('Scraping homepage sections + products');
        const sections = await this.wobScraper.scrapeHomepage();
        await this.homepageRepo.clear();
        await this.homepageRepo.save(this.homepageRepo.create({
            source: 'worldofbooks',
            data: sections,
        }));
        this.logger.log(`Stored homepage snapshot with ${sections.length} sections`);
    }
    async getHomepageSections() {
        const [snapshot] = await this.homepageRepo.find({
            order: { createdAt: 'DESC' },
            take: 1,
        });
        if (!snapshot) {
            this.logger.warn('No homepage snapshot found');
            return [];
        }
        return snapshot.data;
    }
    async getHomepageProducts() {
        const sections = await this.getHomepageSections();
        return sections.flatMap(section => section.products ?? []);
    }
    async scrapeAndStoreCategory(slug, maxPages = 1) {
        for (let page = 1; page <= maxPages; page++) {
            const result = await this.wobCategoryScraper.scrapeCategoryPage(slug, page);
            if (result.products.length === 0)
                break;
            for (const product of result.products) {
                await this.categoryProductRepo.upsert({
                    categorySlug: slug,
                    ...product,
                }, ['url']);
            }
        }
        return { status: 'ok' };
    }
    async getCategoryPage(slug, limit, offset) {
        const [products, total] = await this.categoryProductRepo.findAndCount({
            where: { categorySlug: slug },
            order: { id: 'ASC' },
            take: limit,
            skip: offset,
        });
        return {
            total,
            products,
        };
    }
};
exports.ScrapingService = ScrapingService;
exports.ScrapingService = ScrapingService = ScrapingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(navigation_snapshot_entity_1.NavigationSnapshotEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(homepage_snapshot_entity_1.HomepageSnapshotEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(category_snapshot_entity_1.CategorySnapshotEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(category_products_entity_1.CategoryProductEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ScrapingService);
//# sourceMappingURL=scraping.service.js.map