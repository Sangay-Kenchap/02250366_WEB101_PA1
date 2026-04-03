import { useState, useEffect, useRef } from "react";
import Message from "./message";

function ChatWindow({ chat }) {
  const [messages, setMessages] = useState(chat?.messages || []);
  const [input, setInput] = useState("");
  const bottomRef = useRef();

  useEffect(() => {
    setMessages(chat?.messages || []);
  }, [chat]);

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!chat) return <div className="no-chat">Select a chat</div>;

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = { text: input, sender: "me" };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // fake reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Seen 👀", sender: "them" }
      ]);
    }, 1000);
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <img src={chat.avatar} className="avatar" />
        <div>
          <h4>{chat.name}</h4>
          <span className="online">Active now</span>
        </div>
      </div>

      <div className="messages">
        {messages.map((msg, i) => (
          <Message key={i} message={msg} />
        ))}
        <div ref={bottomRef}></div>
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Aa"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

export default ChatWindow;