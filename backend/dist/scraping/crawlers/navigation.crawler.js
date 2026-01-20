"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavigationScraper = void 0;
const common_1 = require("@nestjs/common");
const playwright_1 = require("playwright");
class NavigationScraper {
    logger = new common_1.Logger(NavigationScraper.name);
    async scrapeNavigation() {
        this.logger.log('Starting navigation scrape...');
        const browser = await playwright_1.chromium.launch({ headless: true });
        const page = await browser.newPage();
        await page.goto('https://www.worldofbooks.com/en-gb', {
            waitUntil: 'domcontentloaded',
        });
        const sections = await page.$$eval('li.has-submenu', sectionsEl => sectionsEl.map(sectionEl => {
            const anchor = sectionEl.querySelector('a');
            const title = anchor?.textContent?.trim() || '';
            const submenuId = anchor?.getAttribute('aria-controls');
            const submenu = submenuId
                ? document.getElementById(submenuId)
                : null;
            const groups = [];
            if (submenu) {
                submenu
                    .querySelectorAll('.onstate-mega-menu__submenu__links > ul > li')
                    .forEach(column => {
                    const heading = column
                        .querySelector('.caption-large')
                        ?.textContent?.trim() || null;
                    const items = Array.from(column.querySelectorAll('a[href]')).map(a => ({
                        title: a.textContent?.trim() || '',
                        url: a.getAttribute('href')
                            ? new URL(a.getAttribute('href'), location.origin).href
                            : '',
                    }));
                    if (items.length > 0) {
                        groups.push({ title: heading, items });
                    }
                });
            }
            return { title, groups };
        }));
        await browser.close();
        this.logger.log(`Navigation scrape complete: ${sections.length} sections`);
        return sections;
    }
    buildNavbarFromSnapshot(data) {
        if (!Array.isArray(data)) {
            this.logger.warn('Snapshot data is not an array');
            return [];
        }
        return data.map(section => {
            const children = [];
            for (const group of section.groups ?? []) {
                for (const item of group.items ?? []) {
                    children.push({
                        id: `item_${this.slugify(item.title)}`,
                        title: item.title,
                        slug: this.slugify(item.title),
                        url: item.url,
                    });
                }
            }
            return {
                id: `cat_${this.slugify(section.title)}`,
                title: section.title,
                slug: this.slugify(section.title),
                children,
            };
        });
    }
    slugify(text) {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }
}
exports.NavigationScraper = NavigationScraper;
//# sourceMappingURL=navigation.crawler.js.map