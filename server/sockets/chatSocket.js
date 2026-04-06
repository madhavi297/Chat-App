const chatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", ({ username, room }) => {
      socket.join(room);
      console.log(`${username} joined ${room}`);
    });

    socket.on("sendMessage", (data) => {
      console.log("Message received:", data);

      const { username, message, room } = data;

      io.to(room).emit("receiveMessage", {
        username,
        message,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = chatSocket;