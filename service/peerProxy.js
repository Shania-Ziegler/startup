const { WebSocketServer, WebSocket } = require('ws');

const HEARTBEAT_INTERVAL = 10000;

async function peerProxy(httpServer) {
  const socketServer = new WebSocketServer({ noServer: true });

  httpServer.on('upgrade', (request, socket, head) => {
    socketServer.handleUpgrade(request, socket, head, (ws) => {
      socketServer.emit('connection', ws, request);
    });
  });

  socketServer.on('connection', (socket) => {
    socket.isAlive = true;

    // Pass each message on to every other user. sender skipped as thats sent locally
    socket.on('message', (data) => {
      const text = data.toString();
      socketServer.clients.forEach((client) => {
        if (client !== socket && client.readyState === WebSocket.OPEN) {
          client.send(text);
        }
      });
    });

    socket.on('pong', () => {
      socket.isAlive = true;
    });

    socket.on('error', () => {
    });
  });

  const heartbeat = setInterval(() => {
    socketServer.clients.forEach((client) => {
      if (!client.isAlive) {
        client.terminate();
        return;
      }
      client.isAlive = false;
      client.ping();
    });
  }, HEARTBEAT_INTERVAL);

  socketServer.on('close', () => clearInterval(heartbeat));

  return socketServer;
}

module.exports = { peerProxy };