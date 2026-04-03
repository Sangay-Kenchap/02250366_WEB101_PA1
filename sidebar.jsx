function Sidebar({ chats, setActiveChat }) {
  return (
    <div className="sidebar">
      {chats.map((chat) => (
        <div
          key={chat.id}
          className="chat-item"
          onClick={() => setActiveChat(chat)}
        >
          <img src={chat.avatar} className="avatar" />
          <span>{chat.name}</span>
          <div className="online-dot"></div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;