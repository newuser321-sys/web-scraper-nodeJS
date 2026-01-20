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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrapingController = void 0;
const common_1 = require("@nestjs/common");
const scraping_service_1 = require("./scraping.service");
let ScrapingController = class ScrapingController {
    scrapingService;
    constructor(scrapingService) {
        this.scrapingService = scrapingService;
    }
    async getLatestSnapshot() {
        return this.scrapingService.getLatestSnapshot();
    }
    async scrapeNavigation() {
        await this.scrapingService.scrapeAndStoreNavigation();
        return {
            message: 'Navigation snapshot stored successfully.',
        };
    }
    getNavbarCategories() {
        return this.scrapingService.getNavbarCategories();
    }
    async scrapeAndStoreHomepage() {
        await this.scrapingService.scrapeAndStoreHomepage();
        return {
            message: 'Navigation snapshot stored successfully.',
        };
    }
    getHomepage() {
        return this.scrapingService.getHomepageSections();
    }
    getProducts() {
        return this.scrapingService.getHomepageProducts();
    }
    scrapeCategory(slug, pages) {
        return this.scrapingService.scrapeAndStoreCategory(slug, Number(pages) || 1);
    }
    getCategoryPage(slug, limit = '20', offset = '0') {
        return this.scrapingService.getCategoryPage(slug, Number(limit), Number(offset));
    }
};
exports.ScrapingController = ScrapingController;
__decorate([
    (0, common_1.Get)('navigation/latest'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ScrapingController.prototype, "getLatestSnapshot", null);
__decorate([
    (0, common_1.Post)('store/navigation'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ScrapingController.prototype, "scrapeNavigation", null);
__decorate([
    (0, common_1.Get)('navigation/categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ScrapingController.prototype, "getNavbarCategories", null);
__decorate([
    (0, common_1.Post)('store/sections'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ScrapingController.prototype, "scrapeAndStoreHomepage", null);
__decorate([
    (0, common_1.Get)('homepage'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ScrapingController.prototype, "getHomepage", null);
__decorate([
    (0, common_1.Get)('products'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ScrapingController.prototype, "getProducts", null);
__decorate([
    (0, common_1.Post)('categories/:slug/scrape'),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Query)('pages')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ScrapingController.prototype, "scrapeCategory", null);
__decorate([
    (0, common_1.Get)('categories/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], ScrapingController.prototype, "getCategoryPage", null);
exports.ScrapingController = ScrapingController = __decorate([
    (0, common_1.Controller)('scraping'),
    __metadata("design:paramtypes", [scraping_service_1.ScrapingService])
], ScrapingController);
//# sourceMappingURL=scraping.controller.js.map