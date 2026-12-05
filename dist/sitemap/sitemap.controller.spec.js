"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const sitemap_controller_1 = require("./sitemap.controller");
const sitemap_service_1 = require("./sitemap.service");
describe('SitemapController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [sitemap_controller_1.SitemapController],
            providers: [sitemap_service_1.SitemapService],
        }).compile();
        controller = module.get(sitemap_controller_1.SitemapController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=sitemap.controller.spec.js.map