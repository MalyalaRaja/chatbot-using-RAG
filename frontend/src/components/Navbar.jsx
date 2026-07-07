import React, { useState } from "react";
import "../styles/Navbar.css";

const Navbar = ({ pdfCount = 0 }) => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);

    // This only changes the icon for now.
    // Later we'll connect it to the application's theme.
  };

  return (
    <header className="navbar">

      {/* ================= Left Section ================= */}

      <div className="navbar-left">

        <div className="logo-container">

          <div className="logo">

            🤖

          </div>

        </div>

        <div className="app-details">

          <h1>RAG PDF Assistant</h1>

          <p>
            Ask questions from your uploaded documents
          </p>

        </div>

      </div>

      {/* ================= Center Section ================= */}

      <div className="navbar-center">

        <div className="pdf-info">

          📄 Uploaded PDFs

          <span className="pdf-count">

            {pdfCount}

          </span>

        </div>

      </div>

      {/* ================= Right Section ================= */}

      <div className="navbar-right">

        <div className="status">

          <span className="status-dot"></span>

          <span>Online</span>

        </div>

        <button
          className="theme-button"
          onClick={toggleTheme}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        <div className="profile">

          👤

        </div>

      </div>

    </header>
  );
};

export default Navbar;