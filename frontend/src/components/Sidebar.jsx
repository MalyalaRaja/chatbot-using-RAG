import React, { useState } from "react";

import { uploadPDF } from "../services/api";

import "../styles/Sidebar.css";

function Sidebar() {

  const [selectedFile, setSelectedFile] = useState(null);

  const handleUpload = async () => {

    if (!selectedFile) {
      alert("Please select a PDF");
      return;
    }

    try {

      const response = await uploadPDF(selectedFile);

      alert(response.data.message);

    } catch (error) {

      alert("Upload Failed");

      console.log(error);

    }

  };

  return (

    <div className="sidebar">

      <h3>Upload PDF</h3>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setSelectedFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>
        Upload
      </button>

    </div>

  );
}

export default Sidebar;