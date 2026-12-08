const RECONNECT_INTERVAL = 3000;

const handlers = [];
let socket = null;
let reconnectTimer = null;

function broadcast(event) {
  for (const handler of handlers) handler(event);
}

function connect() {
  if (socket || typeof window === 'undefined') return;
}

const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
socket = new WebSocket('${protocol}://${window.location.host/ws');

socket.onopen = () => {
  broadcast({ name: 'The Sanctuary', action: 'is listening for other players', at: now() });
};

socket.onmessage = async (message) => {
  try {
    const text = typeof message.data == 'string' ? message.data : await message.data.text();
    const event = JSON.parse(text);
    if (event && typeof event.name == 'string' && typeof event.action == 'string') {
      broadcast({ name: event.name, action: event.action, at: event.at || now() });
    }
  } catch (error) {
    console.error('Could not read a chamber event:', error);
  }
};

socket.oneerror = () => {

};

function disconnect() {
  if (reconnectTimer) {
    reconnectTimer = null;
  }
  if (socket) {
    const closing = socket;
    socket = null;
    closing.close();
  }
}


function now() {
  return new Date().toLocaleTimeString();
}

export const ChamberNotifier = {
  addHandler(handler) {
    handlers.push(handler);
    connect();
  },

  removeHandler(handler) {
    const index = handlers.indexOf(handler);
    if (index >= 0) handlers.splice(index, 1);
    if (handlers.length === 0) disconnect();
  },

  announce(name, action) {
    const event = { name, action, at: now() };
    broadcast(event);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(event));
    }
  },
};