import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FileViewer = () => {
  const [filePath, setFilePath] = useState('');
  const email = 'shraa@gmail.com'; // Replace with dynamic email if needed

  useEffect(() => {
    axios.get('http://localhost:3001s/api/getFilePath', {
      params: { email }
    })
    .then(response => {
      setFilePath(response.data.filePath);
    })
    .catch(error => console.error('Error fetching file path:', error));
  }, []);

  return (
    <div>
      {filePath ? (
        <div>
          <h3>View Uploaded Aadhar PDF</h3>
          <a href={`http://localhost:3001/${encodeURI(filePath)}`} target="_blank" rel="noopener noreferrer">
            Open PDF in New Tab
          </a>
          <br />
          <embed 
            src={`http://localhost:3001/${encodeURI(filePath)}`} 
            type="application/pdf" 
            width="100%" 
            height="600px" 
            title="Aadhar Document"
          />
        </div>
      ) : (
        <p>Loading PDF...</p>
      )}
    </div>
  );
};

export default FileViewer;
