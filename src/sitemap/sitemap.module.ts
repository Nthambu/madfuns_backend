import { Module } from '@nestjs/common';
import { SitemapService } from './sitemap.service';
import { SitemapController } from './sitemap.controller';
import { EventsModule } from 'src/events/events.module';

@Module({
  controllers: [SitemapController],
  providers: [SitemapService],
  imports: [EventsModule],
})
export class SitemapModule {}
