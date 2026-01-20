"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrapingModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const scraping_service_1 = require("./scraping.service");
const scraping_controller_1 = require("./scraping.controller");
const navigation_snapshot_entity_1 = require("./entities/navigation-snapshot.entity");
const homepage_snapshot_entity_1 = require("./entities/homepage-snapshot.entity");
const category_snapshot_entity_1 = require("./entities/category-snapshot.entity");
const category_products_entity_1 = require("./entities/category-products.entity");
let ScrapingModule = class ScrapingModule {
};
exports.ScrapingModule = ScrapingModule;
exports.ScrapingModule = ScrapingModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([navigation_snapshot_entity_1.NavigationSnapshotEntity, category_products_entity_1.CategoryProductEntity, homepage_snapshot_entity_1.HomepageSnapshotEntity, category_snapshot_entity_1.CategorySnapshotEntity]),
        ],
        providers: [scraping_service_1.ScrapingService],
        controllers: [scraping_controller_1.ScrapingController],
    })
], ScrapingModule);
//# sourceMappingURL=scraping.module.js.map