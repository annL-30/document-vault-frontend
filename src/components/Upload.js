import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocuments } from '../context/DocumentContext';

function Upload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const { addDocument } = useDocuments();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      alert('Please select a file first');
      return;
    }

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          addDocument(file);
          alert(`${file.name} uploaded successfully!`);
          navigate('/dashboard'); // send back to dashboard after upload
        }
        return prev + 10;
      });
    }, 200);
  };

  const goBack = () => {
    navigate('/dashboard');
  };

  return (
    <div className="Upload">
      <h2>Upload a Document</h2>
      <input type="file" onChange={handleFileChange} />
      <div style={{ marginTop: '1rem' }}>
        <button onClick={handleUpload}>Upload</button>
        <button onClick={goBack} style={{ marginLeft: '0.5rem' }}>
          Back to Dashboard
        </button>
      </div>
      {progress > 0 && <p>Progress: {progress}%</p>}
    </div>
  );
}

export default Upload;
