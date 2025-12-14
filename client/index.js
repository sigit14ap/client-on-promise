import { io } from 'socket.io-client';
import fs from 'fs';
import path from 'path';

/**
 * Configuration is intentionally simple.
 * In real deployments this usually comes from env variables.
 */
const SERVER_URL = 'http://localhost:3000';
const CLIENT_ID = 'restaurant-001';
const FILE_PATH = path.join('.', 'file_to_download.txt');
const CHUNK_SIZE = 1024 * 1024; // 1MB chunks

/**
 * Establish a persistent outbound connection to the server.
 * This works behind NAT and firewalls without special config.
 */
const socket = io(SERVER_URL, {
    query: { clientId: CLIENT_ID },
    transports: ['websocket'],
});

/**
 * The server sends this command when it wants the file.
 * The client responds by streaming the file in chunks.
 */
socket.on('SEND_FILE', () => {
    console.log('Server requested file upload');

    const stream = fs.createReadStream(FILE_PATH, {
        highWaterMark: CHUNK_SIZE,
    });

    stream.on('data', chunk => {
        socket.emit('FILE_CHUNK', chunk);
    });

    stream.on('end', () => {
        console.log('File upload completed');
    });

    stream.on('error', err => {
        console.error('File read error:', err.message);
    });
});

/**
 * Basic connection logging.
 * Useful for diagnosing network or firewall issues.
 */
socket.on('connect', () => {
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
});
