import React from "react";
import "../styles/Chat.css";

const TypingIndicator = () => {

  return (

    <div className="typing-container">

      <div className="avatar">

        🤖

      </div>

      <div className="typing-box">

        <span></span>

        <span></span>

        <span></span>

      </div>

    </div>

  );

};

export default TypingIndicator;