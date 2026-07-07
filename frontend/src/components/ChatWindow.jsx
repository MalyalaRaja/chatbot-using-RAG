import React from "react";

import "../styles/ChatWindow.css";

function ChatWindow({ messages }) {

  return (

    <div className="chat-window">

      {

        messages.map((message, index) => (

          <div
            key={index}
            className={message.sender === "You" ? "user" : "bot"}
          >

            <strong>{message.sender}</strong>

            <p>{message.text}</p>

          </div>

        ))

      }

    </div>

  );
}

export default ChatWindow;