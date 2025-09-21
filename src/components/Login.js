// src/components/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import tuaLogo from '../assets/tua-logo.png'; // make sure to place logo in src/assets

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@example.com' && password === 'password') {
      localStorage.setItem('token', 'mockToken');
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="Login-container">
      <div className="Login-card">
        <img src={tuaLogo} alt="TUA Logo" className="Login-logo" />
        <h2>Welcome to Document Vault</h2>
        <form onSubmit={handleLogin} className="Login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
