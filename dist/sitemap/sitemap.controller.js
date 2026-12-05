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
exports.SitemapController = void 0;
const common_1 = require("@nestjs/common");
const sitemap_service_1 = require("./sitemap.service");
const create_sitemap_dto_1 = require("./dto/create-sitemap.dto");
const update_sitemap_dto_1 = require("./dto/update-sitemap.dto");
const events_service_1 = require("../events/events.service");
let SitemapController = class SitemapController {
    constructor(sitemapService, eventsService) {
        this.sitemapService = sitemapService;
        this.eventsService = eventsService;
    }
    create(createSitemapDto) {
        return this.sitemapService.create(createSitemapDto);
    }
    async getSitemap() {
        const events = await this.eventsService.findAll();
        const base = 'https://madfuns.co.ke';
        const staticUrls = [
            { loc: `${base}/`, priority: '1.0', changefreq: 'daily' },
            { loc: `${base}/privacy-policy`, priority: '0.3', changefreq: 'yearly' },
            { loc: `${base}/refund-policy`, priority: '0.3', changefreq: 'yearly' },
        ];
        const eventUrls = events.map(e => ({
            loc: `${base}/event/${e.id}`,
            priority: '0.9',
            changefreq: 'weekly',
            lastmod: new Date(e.updated_at).toISOString().split('T')[0],
        }));
        const allUrls = [...staticUrls, ...eventUrls];
        const urlTags = allUrls.map(u => `
  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}
  </url>`).join('');
        return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlTags}
</urlset>`;
    }
    findOne(id) {
        return this.sitemapService.findOne(+id);
    }
    update(id, updateSitemapDto) {
        return this.sitemapService.update(+id, updateSitemapDto);
    }
    remove(id) {
        return this.sitemapService.remove(+id);
    }
};
exports.SitemapController = SitemapController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_sitemap_dto_1.CreateSitemapDto]),
    __metadata("design:returntype", void 0)
], SitemapController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('sitemap.xml'),
    (0, common_1.Header)('Content-Type', 'application/xml; charset=utf-8'),
    (0, common_1.Header)('Cache-Control', 'public, max-age=3600'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SitemapController.prototype, "getSitemap", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SitemapController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_sitemap_dto_1.UpdateSitemapDto]),
    __metadata("design:returntype", void 0)
], SitemapController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SitemapController.prototype, "remove", null);
exports.SitemapController = SitemapController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [sitemap_service_1.SitemapService, events_service_1.EventsService])
], SitemapController);
//# sourceMappingURL=sitemap.controller.js.map