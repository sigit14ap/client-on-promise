import { Module } from '@nestjs/common';
import { DownloadController } from './download.controller';

import { WebsocketModule } from '../websocket/websocket.module';

@Module({
  imports: [WebsocketModule],
  controllers: [DownloadController]
})
export class DownloadModule { }
