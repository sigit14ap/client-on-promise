import { Controller, Post, Param, HttpException, HttpStatus } from '@nestjs/common';
import { ClientGateway } from '../websocket/client.gateway';

@Controller('download')
export class DownloadController {
    constructor(private readonly gateway: ClientGateway) { }

    /**
     * API endpoint used by admin / CLI / automation
     * to trigger a file download from a specific client.
     */
    @Post(':clientId')
    triggerDownload(@Param('clientId') clientId: string) {
        try {
            this.gateway.requestFile(clientId);
            return { status: 'download triggered', clientId };
        } catch (err) {
            throw new HttpException(
                err.message,
                HttpStatus.BAD_REQUEST,
            );
        }
    }
}
