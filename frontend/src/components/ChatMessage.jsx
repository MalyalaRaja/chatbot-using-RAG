import React from "react";
import "../styles/Chat.css";

const ChatMessage = ({ message }) => {

  return (

    <div
      className={
        message.sender === "user"
          ? "user-message"
          : "bot-message"
      }
    >

      <div className="avatar">

        {message.sender === "user" ? "👤" : "🤖"}

      </div>

      <div className="message-content">

        <p>

          {message.text}

        </p>

        {
          message.source && (

            <div className="source-box">

              📄 Source : {message.source}

            </div>

          )
        }

      </div>

    </div>

  );

};

export default ChatMessage;