function Message({ message, isLast }) {
  return (
    <div
      className={`message ${message.sender} ${
        isLast ? "last" : ""
      }`}
    >
      {message.text}
    </div>
  );
}

export default Message;