require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const express = require("express");
const app = express();

// Body parser middleware
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // allow frontend access
  },
});

// Listen for connections
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join a room
  socket.on("joinRoom", ({ username, room }) => {
    socket.join(room);

    // Notify others in the room
    socket.to(room).emit("receiveMessage", {
      username: "System",
      message: `${username} joined`,
      time: new Date().toLocaleTimeString(),
    });

    console.log(`${username} joined ${room}`);
  });

  // Listen for messages
  socket.on("sendMessage", ({ username, message, room }) => {
    io.to(room).emit("receiveMessage", {
      username,
      message,
      time: new Date().toLocaleTimeString(),
    });
    console.log("Message received:", { username, message, room });
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});