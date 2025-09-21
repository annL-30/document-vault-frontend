import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDocuments } from "../context/DocumentContext";

function Dashboard() {
  const { documents, deleteDocument } = useDocuments();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("");

  const filteredDocs = documents.filter((doc) =>
    doc.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="Dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to the Document Vault! Here are your documents:</p>

      {/* Action buttons */}
      <div className="dashboard-actions">
        <button className="btn-upload" onClick={() => navigate("/upload")}>
          Upload
        </button>
        <button className="btn-admin" onClick={() => navigate("/admin")}>
          Admin Panel
        </button>
        <button
          className="btn-logout"
          onClick={() => {
            localStorage.removeItem("isAuthenticated");
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search documents..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* ✅ Documents Table */}
      {filteredDocs.length > 0 ? (
        <table className="doc-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocs.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.title}</td>
                <td>{doc.date}</td>
                <td>
                  <button>Edit</button>
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete this file?")) {
                        deleteDocument(doc.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No files yet.</p>
      )}
    </div>
  );
}

export default Dashboard;
