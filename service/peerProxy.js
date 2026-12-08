const { WebSocketServer, WebSocket } = require('ws');

const HEARTBEAT_MS = 10000;

async function peerProxy(httpServer) {
  const socketServer = new WebSocketServer({ noServer: true });

  httpServer.on('upgrade', (request, socket, head) => {
    socketServer.handleUpgrade(request, socket, head, (ws) => {
      socketServer.emit('connection', ws, request);
    });
  });

  socketServer.on('connection', (socket) => {
    socket.isAlive = true;

    socket.on('message', (data) => {
      const text = data.toString();
      let event;
      try {
        event = JSON.parse(text);
      } catch {
        return;
      }
      if (!event || typeof event.name !== 'string' || typeof event.action !== 'string') {
        return;
      }
      if (event.name.length > 40 || event.action.length > 120) {
        return;
      }

      socketServer.clients.forEach((client) => {
        if (client !== socket && client.readyState === WebSocket.OPEN) {
          try {
            client.send(text);
          } catch (err) {
            console.error('Could not send to a peer:', err.message);
          }
        }
      });
    });

    socket.on('pong', () => {
      socket.isAlive = true;
    });

    socket.on('error', (err) => {
      console.error('Peer socket error:', err.message);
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
  }, HEARTBEAT_MS);

  socketServer.on('close', () => clearInterval(heartbeat));

  return socketServer;
}

module.exports = { peerProxy };
