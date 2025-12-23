import React,{ useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    // Create socket connection
    socketRef.current = io("https://chat-backend-jgzk.onrender.com");

    socketRef.current.on("connect", () => {
      console.log("✅ Connected to server!");
      setIsConnected(true);
    });

    socketRef.current.on("disconnect", () => {
      console.log("❌ Disconnected from server");
      setIsConnected(false);
    });

    socketRef.current.on("receive_message", (msg) => {
      console.log("📩 Message received:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;
    
    console.log("📤 Sending:", message);
    socketRef.current.emit("send_message", message);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>WebSocket Chat 💬</h1>

      {/* Connection Status */}
      <div
        style={{
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "5px",
          textAlign: "center",
          backgroundColor: isConnected ? "#4CAF50" : "#f44336",
          color: "white",
          fontWeight: "bold",
        }}
      >
        {isConnected ? "✅ Connected" : "❌ Disconnected"}
      </div>

      {/* Message Input */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          style={{
            padding: "10px",
            fontSize: "16px",
            width: "70%",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />
        <button
          onClick={sendMessage}
          disabled={!isConnected}
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
            fontSize: "16px",
            backgroundColor: isConnected ? "#2196F3" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: isConnected ? "pointer" : "not-allowed",
          }}
        >
          Send 📤
        </button>
      </div>

      {/* Messages Display */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "5px",
          padding: "20px",
          minHeight: "300px",
          maxHeight: "400px",
          overflowY: "auto",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3>Messages:</h3>
        {messages.length === 0 ? (
          <p style={{ color: "#999", fontStyle: "italic" }}>
            No messages yet. Start chatting!
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {messages.map((msg, index) => (
              <li
                key={index}
                style={{
                  padding: "10px",
                  margin: "5px 0",
                  backgroundColor: "#e3f2fd",
                  borderRadius: "5px",
                  wordWrap: "break-word",
                }}
              >
                {msg}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;