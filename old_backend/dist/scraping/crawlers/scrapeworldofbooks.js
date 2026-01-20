"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldOfBooksScraper = void 0;
const playwright_1 = require("playwright");
const common_1 = require("@nestjs/common");
class WorldOfBooksScraper {
    logger = new common_1.Logger(WorldOfBooksScraper.name);
    async scrapeHomepage() {
        this.logger.log('Scraping World of Books homepage products...');
        const browser = await playwright_1.chromium.launch({ headless: true });
        const page = await browser.newPage();
        await page.goto('https://www.worldofbooks.com/en-gb', {
            waitUntil: 'domcontentloaded',
        });
        await page.waitForSelector('.algolia-related-products-container .main-product-card', { timeout: 20000 });
        const sections = await this.extractSections(page);
        await browser.close();
        this.logger.log(`Scraped ${sections.length} homepage sections`);
        return sections;
    }
    async extractSections(page) {
        return await page.$$eval('.algolia-related-products-container', containers => {
            return containers
                .map(container => {
                const titleEl = container.querySelector('.algolia-header h2');
                const title = titleEl?.textContent?.trim();
                if (!title)
                    return null;
                const products = Array.from(container.querySelectorAll('.main-product-card')).map(card => {
                    const link = card.querySelector('.card__heading a');
                    const img = card.querySelector('img');
                    const authorEl = card.querySelector('.author');
                    const priceEl = card.querySelector('.price-item');
                    const rawPrice = priceEl?.textContent
                        ?.replace(/[�$,]/g, '')
                        ?.trim();
                    return {
                        id: link?.getAttribute('data-item_id') ??
                            card.getAttribute('data-product-id') ??
                            crypto.randomUUID(),
                        title: link?.textContent?.trim() ?? '',
                        author: authorEl?.textContent?.trim() ?? 'Unknown Author',
                        price: rawPrice ? Number(rawPrice) : null,
                        image: img?.src ?? '',
                        url: link?.getAttribute('href') ?? '',
                        inStock: link?.getAttribute('data-is_in_stock') === 'true',
                        section: link?.getAttribute('data-item_list_name') ??
                            title,
                    };
                });
                return {
                    key: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    title,
                    products,
                };
            })
                .filter(Boolean);
        });
    }
}
exports.WorldOfBooksScraper = WorldOfBooksScraper;
//# sourceMappingURL=scrapeworldofbooks.js.map