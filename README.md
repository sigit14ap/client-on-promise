# Project

This project shows how a cloud server can download a file from on‑premise clients that live behind private networks (NAT, no public IP). The key idea is clients connect out, server sends commands, clients stream data back.

## Prerequisites

- **Node.js**
- **pnpm**

## Project Structure

- `server/`: NestJS backend application.
- `client/`: Node.js socket.io client script.

## Getting Started

Follow these steps to run the project.

### 1. Server Setup

Navigate to the server directory, install dependencies, and start the application.

```bash
cd server
pnpm install
pnpm run start:dev
```

The server will start and listen for connections on **http://localhost:3000**.

### 2. Client Setup

The client script communicates with the server but requires a local file to function correctly.

1.  **Open a new terminal window** and navigate to the project root.

2.  **Go to the client directory**:
    ```bash
    cd client
    ```

3.  **Install dependencies**:
    ```bash
    npm install
    ```

4.  **Create a test file**:
    The client expects a file named `file_to_download.txt` to exist in the `client` directory. You can create a dummy file using the command below:

    ```bash
    echo "This is a test file for streaming content to the server." > file_to_download.txt
    ```

5.  **Run the client**:
    ```bash
    node index.js
    ```

## How It Works

1.  The **Server** initializes and waits for WebSocket connections.
2.  The **Client** connects to the server using the configured URL.
3.  On connection, the server emits a `SEND_FILE` event to the client.
4.  The client reads `file_to_download.txt` and streams it to the server in chunks.
5.  Console logs in both terminals will indicate the progress of the connection and file transfer.
