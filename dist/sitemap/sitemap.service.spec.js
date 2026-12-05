"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const sitemap_service_1 = require("./sitemap.service");
describe('SitemapService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [sitemap_service_1.SitemapService],
        }).compile();
        service = module.get(sitemap_service_1.SitemapService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=sitemap.service.spec.js.map