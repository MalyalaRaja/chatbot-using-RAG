import React, { useState } from "react";

import { askQuestion } from "../services/api";

import "../styles/ChatInput.css";

function ChatInput({ messages, setMessages }) {

  const [question, setQuestion] = useState("");

  const handleSend = async () => {

    if (question.trim() === "") return;

    const userMessage = {

      sender: "You",

      text: question,

    };

    setMessages((prev) => [...prev, userMessage]);

    try {

      const response = await askQuestion(question);

      const botMessage = {

        sender: "Gemini",

        text: response.data.answer,

      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {

      console.log(error);

    }

    setQuestion("");

  };

  return (

    <div className="chat-input">

      <input

        type="text"

        placeholder="Ask a question..."

        value={question}

        onChange={(e) => setQuestion(e.target.value)}

      />

      <button onClick={handleSend}>

        Send

      </button>

    </div>

  );
}

export default ChatInput;