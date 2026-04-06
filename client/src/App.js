import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const joinRoom = () => {
    if (username && room) {
      socket.emit("joinRoom", { username, room });
    }
  };

  const sendMessage = () => {
    if (message) {
      socket.emit("sendMessage", { username, message, room });
      setMessage("");
    }
  };

  useEffect(() => {
  socket.off("receiveMessage"); 

  socket.on("receiveMessage", (data) => {
    setChat((prev) => [...prev, data]);
  });
}, []);

  return (
    <div className="app" style={{ background: "yellow" }}>
      <h2>💬 Chat App</h2>

      <div className="join">
        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Room"
          onChange={(e) => setRoom(e.target.value)}
        />
        <button onClick={joinRoom}>Join</button>
      </div>

      <div className="chat-box">
        {chat.map((msg, i) => {
          const isMe = msg.username === username;

          return (
            <div key={i} className={isMe ? "msg right" : "msg left"}>
              <div className="bubble">
                {!isMe && <div className="name">{msg.username}</div>}
                <div>{msg.message}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="input-box">
        <input
          value={message}
          placeholder="Type message..."
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;