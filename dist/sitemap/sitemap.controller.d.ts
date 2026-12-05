import { SitemapService } from './sitemap.service';
import { CreateSitemapDto } from './dto/create-sitemap.dto';
import { UpdateSitemapDto } from './dto/update-sitemap.dto';
import { EventsService } from 'src/events/events.service';
export declare class SitemapController {
    private readonly sitemapService;
    private readonly eventsService;
    constructor(sitemapService: SitemapService, eventsService: EventsService);
    create(createSitemapDto: CreateSitemapDto): string;
    getSitemap(): Promise<string>;
    findOne(id: string): string;
    update(id: string, updateSitemapDto: UpdateSitemapDto): string;
    remove(id: string): string;
}
