import { useState } from "react";
import chats from "./data/chats";
import Sidebar from "./components/sidebar";
import ChatWindow from "./components/chatwindow";
import "./components/chat.css";

function App() {
  const [activeChat, setActiveChat] = useState(chats[0]);

  return (
    <div className="app">
      <Sidebar chats={chats} setActiveChat={setActiveChat} />
      <ChatWindow chat={activeChat} />
    </div>
  );
}

export default App;