import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebsocketModule } from './websocket/websocket.module';
import { DownloadModule } from './download/download.module';

@Module({
  imports: [WebsocketModule, DownloadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
