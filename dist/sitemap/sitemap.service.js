"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SitemapService = void 0;
const common_1 = require("@nestjs/common");
let SitemapService = class SitemapService {
    create(createSitemapDto) {
        return 'This action adds a new sitemap';
    }
    findAll() {
        return `This action returns all sitemap`;
    }
    findOne(id) {
        return `This action returns a #${id} sitemap`;
    }
    update(id, updateSitemapDto) {
        return `This action updates a #${id} sitemap`;
    }
    remove(id) {
        return `This action removes a #${id} sitemap`;
    }
};
exports.SitemapService = SitemapService;
exports.SitemapService = SitemapService = __decorate([
    (0, common_1.Injectable)()
], SitemapService);
//# sourceMappingURL=sitemap.service.js.map