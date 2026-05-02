const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

async function translate(text) {
  try {
    const res = await axios.get(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|te`
    );
    return res.data.responseData.translatedText;
  } catch (err) {
    console.log("Translation error:", err.message);
    return "⚠️ అనువాదం విఫలమైంది";
  }
}

let onlineUsers = 0;

io.on("connection", (socket) => {
  onlineUsers++;
  io.emit("onlineCount", onlineUsers);

  socket.on("typing", () => socket.broadcast.emit("typing"));
  socket.on("stopTyping", () => socket.broadcast.emit("stopTyping"));

  socket.on("sendMessage", async (data) => {
    const translated = await translate(data.message);
    const msgId = Date.now().toString();

    const msg = {
      id: msgId,
      original: data.message,
      translated,
      status: "sent",
      time: new Date(),
    };

    io.emit("receiveMessage", msg);

    setTimeout(() => {
      io.emit("updateMessageStatus", { id: msgId, status: "delivered" });
    }, 800);

    setTimeout(() => {
      io.emit("updateMessageStatus", { id: msgId, status: "read" });
    }, 1800);
  });

  socket.on("disconnect", () => {
    onlineUsers = Math.max(0, onlineUsers - 1);
    io.emit("onlineCount", onlineUsers);
  });
});

server.listen(5000, () => console.log("🚀 Server running on port 5000"));
