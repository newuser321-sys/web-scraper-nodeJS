"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldOfBooksCategoryScraper = void 0;
const playwright_1 = require("playwright");
class WorldOfBooksCategoryScraper {
    async scrapeCategory(categorySlug, options) {
        const { maxPages = 1, maxProducts = 60, maxDurationMs = 4000, } = options ?? {};
        const allProducts = [];
        const start = Date.now();
        for (let pageIndex = 1; pageIndex <= maxPages; pageIndex++) {
            if (Date.now() - start > maxDurationMs)
                break;
            if (allProducts.length >= maxProducts)
                break;
            const result = await this.scrapeCategoryPage(categorySlug, pageIndex);
            if (result.products.length === 0)
                break;
            for (const p of result.products) {
                if (allProducts.length >= maxProducts)
                    break;
                allProducts.push(p);
            }
        }
        return {
            categorySlug,
            products: allProducts,
        };
    }
    async scrapeCategoryPage(categorySlug, pageIndex) {
        const browser = await playwright_1.chromium.launch({ headless: true });
        const page = await browser.newPage();
        const baseUrl = `https://www.worldofbooks.com/en-gb/collections/${categorySlug}`;
        const url = pageIndex === 1
            ? baseUrl
            : `${baseUrl}?shopify_products[page]=${pageIndex}`;
        await page.goto(url, { waitUntil: 'networkidle' });
        try {
            await page.waitForSelector('.main-product-card', { timeout: 8000 });
        }
        catch {
            await browser.close();
            return { categorySlug, products: [] };
        }
        const products = await this.scrapeProductsFromPage(page);
        await browser.close();
        return {
            categorySlug,
            products,
        };
    }
    async scrapeProductsFromPage(page) {
        return page.$$eval('.main-product-card', cards => cards.map(card => {
            const titleEl = card.querySelector('.card__heading a');
            const authorEl = card.querySelector('.author');
            const imgEl = card.querySelector('img');
            const priceEl = card.querySelector('.price-item');
            return {
                title: titleEl?.textContent?.trim() ?? '',
                author: authorEl?.textContent?.trim() ?? '',
                image: imgEl?.getAttribute('src') ?? '',
                price: priceEl?.textContent?.trim() ?? '',
                url: titleEl?.getAttribute('href')
                    ? `https://www.worldofbooks.com${titleEl.getAttribute('href')}`
                    : '',
            };
        }));
    }
}
exports.WorldOfBooksCategoryScraper = WorldOfBooksCategoryScraper;
//# sourceMappingURL=category.crawler.js.map