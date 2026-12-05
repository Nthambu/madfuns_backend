import { CreateSitemapDto } from './dto/create-sitemap.dto';
import { UpdateSitemapDto } from './dto/update-sitemap.dto';
export declare class SitemapService {
    create(createSitemapDto: CreateSitemapDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateSitemapDto: UpdateSitemapDto): string;
    remove(id: number): string;
}
