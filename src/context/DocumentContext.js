import React, { createContext, useState, useContext } from 'react';

// Create context
const DocumentContext = createContext();

// Provider component
export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState([]);

  // Add new document
  const addDocument = (file) => {
    const newDoc = {
      id: documents.length + 1,
      title: file.name,
      date: new Date().toISOString().split('T')[0],
    };
    setDocuments([...documents, newDoc]);
  };

  // Delete document
  const deleteDocument = (id) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
  };

  // Edit document title
  const editDocument = (id, newTitle) => {
    setDocuments(
      documents.map((doc) =>
        doc.id === id ? { ...doc, title: newTitle } : doc
      )
    );
  };

  return (
    <DocumentContext.Provider
      value={{ documents, addDocument, deleteDocument, editDocument }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

// Custom hook to use the context
export function useDocuments() {
  return useContext(DocumentContext);
}
