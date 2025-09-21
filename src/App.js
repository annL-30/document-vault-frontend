// src/App.js

import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';

import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Upload from './components/Upload';
import AdminPanel from './components/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';
import { DocumentProvider } from './context/DocumentContext';

function App() {
  return (
    <DocumentProvider>
      <Router>
        <div className="App">
          <header className="App-header">
            <h1 className="logo">Document Vault</h1>
            <nav className="top-nav">
              {/* You could put links here if you want persistent nav */}
            </nav>
          </header>
          <main className="App-content">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <ProtectedRoute>
                    <Upload />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminPanel />
                  </ProtectedRoute>
                }
              />
              {/* optional: fallback route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="App-footer">
            &copy; {new Date().getFullYear()} Trinity University of Asia ‒ Document Vault
          </footer>
        </div>
      </Router>
    </DocumentProvider>
  );
}

export default App;
