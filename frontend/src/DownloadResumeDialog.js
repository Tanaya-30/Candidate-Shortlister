import React, { useState } from "react";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from "@mui/material";
import axios from "axios";

const DownloadResumeDialog = ({ open, onClose }) => {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      // Make a request to backend to generate and download the resume PDF
      const response = await axios.get("http://localhost:3000/candidate/download-resume", {
        withCredentials: true, // Make sure credentials are sent for session authentication
        responseType: "blob", // Handle binary data (PDF)
      });

      // Create a link to trigger the download
      const fileBlob = new Blob([response.data], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(fileBlob);
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = 'resume.pdf'; // You can dynamically change the filename if needed
      link.click();

      setLoading(false);
    } catch (error) {
      console.error("Error downloading resume:", error);
      setLoading(false);
      alert("Failed to download resume. Please try again.");
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Download Resume</DialogTitle>
      <DialogContent>
        <p>Do you want to download your resume?</p>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">No</Button>
        <Button onClick={handleDownload} color="primary" disabled={loading}>
          {loading ? "Downloading..." : "Yes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DownloadResumeDialog;
