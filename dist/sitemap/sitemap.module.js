"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SitemapModule = void 0;
const common_1 = require("@nestjs/common");
const sitemap_service_1 = require("./sitemap.service");
const sitemap_controller_1 = require("./sitemap.controller");
const events_module_1 = require("../events/events.module");
let SitemapModule = class SitemapModule {
};
exports.SitemapModule = SitemapModule;
exports.SitemapModule = SitemapModule = __decorate([
    (0, common_1.Module)({
        controllers: [sitemap_controller_1.SitemapController],
        providers: [sitemap_service_1.SitemapService],
        imports: [events_module_1.EventsModule],
    })
], SitemapModule);
//# sourceMappingURL=sitemap.module.js.map