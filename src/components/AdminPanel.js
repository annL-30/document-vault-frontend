import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Added for navigation

function AdminPanel() {
  const navigate = useNavigate(); // ✅ Hook for navigation

  // Mock users (backend will replace with real API calls later)
  const [users, setUsers] = useState([
    { id: 1, name: "Alice Admin", email: "alice@tua.edu.ph", role: "admin" },
    { id: 2, name: "Sam Staff", email: "sam@tua.edu.ph", role: "staff" },
    { id: 3, name: "Uly User", email: "uly@tua.edu.ph", role: "user" },
  ]);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "user",
  });

  // Handle adding a new user
  const handleAddUser = (e) => {
    e.preventDefault();
    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const userToAdd = { id: nextId, ...newUser };

    setUsers([...users, userToAdd]);
    setNewUser({ name: "", email: "", role: "user" });
  };

  // Handle deleting a user
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  return (
    <div className="AdminPanel">
      {/* ✅ Back to Dashboard Button */}
      <button
        className="back-button"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>

      <h2>Admin Panel – Manage Users</h2>

      {/* Add User Form */}
      <form onSubmit={handleAddUser} className="add-user-form">
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          required
        />
        <select
          value={newUser.role}
          onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
        >
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="user">User</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      {/* Users Table */}
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button onClick={() => alert("Edit feature not yet implemented")}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No users found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;
