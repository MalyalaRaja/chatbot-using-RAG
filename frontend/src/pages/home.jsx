import React, { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";

import "../styles/Home.css";

function Home() {

  const [messages, setMessages] = useState([]);

  return (
    <div className="home">

      <Navbar />

      <div className="main-container">

        <Sidebar />

        <div className="chat-section">

          <ChatWindow messages={messages} />

          <ChatInput
            messages={messages}
            setMessages={setMessages}
          />

        </div>

      </div>

    </div>
  );
}

export default Home;