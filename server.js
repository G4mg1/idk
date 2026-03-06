// JS WebSocket chat client for PieSocket
const WebSocket = require("ws"); // if using Node.js
const readline = require("readline");

const wsURL = "wss://free.blr2.piesocket.com/v3/1?api_key=eLudeCBiiTiQSr6DWJPMPfpZK9B6ghEu90ZbJwzm&notify_self=1";

// Define your developers
const Developers = ["C00lHamo0t2025"];

// Connect to PieSocket WebSocket server
const socket = new WebSocket(wsURL);

// Simple CLI input for messages
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Current username
const username = "JSUser"; // Change this dynamically if you want
const userid = Math.floor(Math.random() * 1000000); // Random user ID for demo

// Send a message function
function sendMessage(text) {
  if (!text) return;
  const msgObj = {
    type: "message",
    username: username,
    message: text,
    userid: userid
  };
  socket.send(JSON.stringify(msgObj));
}

// On WebSocket open
socket.on("open", () => {
  console.log("Connected to PieSocket WebSocket server!");
  rl.on("line", (input) => {
    sendMessage(input);
  });
});

// On receiving messages
socket.on("message", (msg) => {
  try {
    const data = JSON.parse(msg);
    const user = data.username || "Unknown";
    const text = data.message || "";
    const id = data.userid || 0;

    let displayName = Developers.includes(user) ? `${user} (Dev)` : user;

    console.log(`[${displayName}] ${text} (ID: ${id})`);
  } catch (err) {
    console.warn("Failed to decode message:", msg);
  }
});

// Handle errors
socket.on("error", (err) => {
  console.error("WebSocket error:", err);
});

// Handle close and attempt reconnect
socket.on("close", () => {
  console.log("WebSocket closed. Reconnect manually to continue.");
});