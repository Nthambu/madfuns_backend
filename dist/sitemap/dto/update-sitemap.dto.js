"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSitemapDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_sitemap_dto_1 = require("./create-sitemap.dto");
class UpdateSitemapDto extends (0, mapped_types_1.PartialType)(create_sitemap_dto_1.CreateSitemapDto) {
}
exports.UpdateSitemapDto = UpdateSitemapDto;
//# sourceMappingURL=update-sitemap.dto.js.map