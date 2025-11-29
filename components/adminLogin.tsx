import React, { useState } from 'react';

export default function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (email === 'admin@yadukul.com' && password === 'dairy123') {
      localStorage.setItem('userRole', 'admin');
      onLogin();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-brand-surface">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-brand-blue">Admin Login</h2>

        {error && <p className="text-sm text-red-600 mb-2">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-3 w-full px-3 py-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full px-3 py-2 border rounded"
        />
        <button
          onClick={handleLogin}
          className="w-full bg-brand-blue text-white py-2 rounded hover:bg-brand-dark-blue"
        >
          Login
        </button>
      </div>
    </div>
  );
}
