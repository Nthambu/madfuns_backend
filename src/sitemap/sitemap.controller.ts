import { Controller, Get, Post, Body, Patch, Param, Delete, Header } from '@nestjs/common';
import { SitemapService } from './sitemap.service';
import { CreateSitemapDto } from './dto/create-sitemap.dto';
import { UpdateSitemapDto } from './dto/update-sitemap.dto';
import { EventsService } from 'src/events/events.service';

@Controller()
export class SitemapController {
  constructor(private readonly sitemapService: SitemapService,private readonly eventsService:EventsService) {}

  @Post()
  create(@Body() createSitemapDto: CreateSitemapDto) {
    return this.sitemapService.create(createSitemapDto);
  }

@Get('sitemap.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  @Header('Cache-Control', 'public, max-age=3600') // Google can cache for 1 hour
  async getSitemap(): Promise<string> {
    const events = await this.eventsService.findAll();
    const base = 'https://madfuns.co.ke';

    const staticUrls = [
      { loc: `${base}/`,               priority: '1.0', changefreq: 'daily'  },
      { loc: `${base}/privacy-policy`, priority: '0.3', changefreq: 'yearly' },
      { loc: `${base}/refund-policy`,  priority: '0.3', changefreq: 'yearly' },
    ];

    const eventUrls = events.map(e => ({
        loc:        `${base}/event/${e.id}`,
        priority:   '0.9',
        changefreq: 'weekly',
        lastmod:    new Date(e.updated_at).toISOString().split('T')[0],
      }));

    const allUrls = [...staticUrls, ...eventUrls];

    const urlTags = allUrls.map(u => `
  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    ${(u as any).lastmod ? `<lastmod>${(u as any).lastmod}</lastmod>` : ''}
  </url>`).join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlTags}
</urlset>`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sitemapService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSitemapDto: UpdateSitemapDto) {
    return this.sitemapService.update(+id, updateSitemapDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sitemapService.remove(+id);
  }
}
