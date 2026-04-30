import React, { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import {
  doc,
  updateDoc,
  arrayUnion,
  onSnapshot,
  setDoc
} from "firebase/firestore";

const Chat = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // 🔥 Your team document ID
  const TEAM_DOC_ID = "DhGS0AG3BrkANeRe5LUO";

  // 👉 Reference to Firestore document
  const teamChatRef = doc(db, "teamRequests", TEAM_DOC_ID);

  // 📌 Load chat messages LIVE
  useEffect(() => {
    const unsubscribe = onSnapshot(teamChatRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setMessages(data.messages || []);
      }
    });

    return () => unsubscribe();
  }, []);

  // 📌 Send message
  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    try {
      // Create doc if not exists
      await setDoc(
        teamChatRef,
        {
          messages: arrayUnion({
            text: inputMessage,
            sender: "User",
            time: new Date().toISOString()
          }),
        },
        { merge: true }
      );

      setInputMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: "500px", margin: "auto" }}>
      <h2>Team Chat</h2>

      {/* Chat Messages */}
      <div
        style={{
          background: "#f4f4f4",
          padding: "10px",
          height: "350px",
          overflowY: "auto",
          borderRadius: "10px",
          marginBottom: "15px",
        }}
      >
        {messages.length === 0 ? (
          <p>No messages yet...</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                padding: "8px",
                margin: "6px 0",
                borderRadius: "8px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{msg.sender}: </strong> {msg.text}
              <div style={{ fontSize: "10px", color: "gray" }}>
                {new Date(msg.time).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
