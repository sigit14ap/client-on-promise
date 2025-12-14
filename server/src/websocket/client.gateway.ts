import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    ConnectedSocket,
    MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import * as fs from 'fs';
import * as path from 'path';

@WebSocketGateway({
    cors: true,
    maxHttpBufferSize: 1e7, // allow large chunks without blowing memory
})
export class ClientGateway {
    @WebSocketServer()
    server: Server;

    /**
     * Keep track of connected clients.
     * Key is clientId provided by the on-prem machine.
     */
    private clients = new Map<string, Socket>();

    /**
     * Called automatically when a client connects.
     * We register the socket so the server can address it later.
     */
    handleConnection(client: Socket) {
        const clientId = client.handshake.query.clientId as string;

        if (!clientId) {
            client.disconnect();
            return;
        }

        this.clients.set(clientId, client);
        console.log(`Client connected: ${clientId}`);
    }

    /**
     * Cleanup when the client disconnects.
     * Prevents sending commands to dead sockets.
     */
    handleDisconnect(client: Socket) {
        for (const [id, socket] of this.clients.entries()) {
            if (socket.id === client.id) {
                this.clients.delete(id);
                console.log(`Client disconnected: ${id}`);
                break;
            }
        }
    }

    /**
     * Sends a command to the client telling it to start uploading the file.
     * This is invoked by the HTTP controller.
     */
    requestFile(clientId: string) {
        const client = this.clients.get(clientId);

        if (!client) {
            throw new Error('Client not connected');
        }

        const downloadDir = path.join(process.cwd(), 'downloads');
        fs.mkdirSync(downloadDir, { recursive: true });

        // Reset file before receiving new data
        fs.writeFileSync(path.join(downloadDir, `${clientId}.txt`), '');

        client.emit('SEND_FILE');
    }

    /**
     * Receives file chunks from the client and appends them to disk.
     * We write directly to disk to avoid holding large buffers in memory.
     */
    @SubscribeMessage('FILE_CHUNK')
    handleFileChunk(
        @MessageBody() chunk: Buffer,
        @ConnectedSocket() client: Socket,
    ) {
        const clientId = client.handshake.query.clientId as string;
        const filePath = path.join(process.cwd(), 'downloads', `${clientId}.txt`);

        fs.appendFileSync(filePath, chunk);
    }
}
