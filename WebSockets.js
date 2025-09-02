const socketURL = "ws://your-websocket-server.com";
const ws = new WebSocket(socketURL);
ws.onopen = function (event) {
  console.log("Connected to WebSocket server:", socketURL);
  ws.send("Hello, WebSocket server!");
};
ws.onmessage = function (event) {
  console.log("Received:", event.data);
  // Display or process the received data as needed.
};
ws.onclose = function (event) {
  if (event.wasClean) {
    console.log(`Closed cleanly, code=${event.code}, reason=${event.reason}`);
  } else {
    console.log("Connection died");
  }
};
ws.onerror = function (error) {
  console.log(`Error: ${error.message}`);
};
