import React, { useState } from 'react';
import type { UserRole } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon } from './icons';

interface LoginScreenProps {
  onLogin: (role: UserRole, credentials?: { id: string; pass: string }) => void;
  error: string | null;
}

export default function LoginScreen({ onLogin, error }: LoginScreenProps) {
  const [role, setRole] = useState<UserRole>('staff');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const {
    isListening: isListeningId,
    toggleListening: toggleListeningId,
    error: idError,
  } = useVoiceRecognition(setUserId);

  const {
    isListening: isListeningPass,
    toggleListening: toggleListeningPass,
    error: passError,
  } = useVoiceRecognition(setPassword);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !password) return;
    onLogin(role, { id: userId, pass: password });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-brand-background">
      <div className="w-full max-w-sm p-8 space-y-6 bg-brand-surface rounded-xl shadow-lg">
        {/* Logo and heading */}
        <div className="text-center">
          <img
            src="https://res.cloudinary.com/dxbugufks/image/upload/v1762728750/WhatsApp_Image_2025-10-27_at_10.49.12_AM_ht7vdx.jpg"
            alt="Yadukul Dairy Logo"
            className="rounded-full mx-auto mb-4 h-24 w-24 object-cover border-4 border-white shadow-md"
          />
          <h1 className="text-3xl font-bold text-brand-blue">Yadukul Dairy Pvt. Ltd.</h1>
          <p className="mt-2 text-gray-600">Management Software</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-center text-lg font-semibold text-gray-700">Login</h2>

          {/* Role selector */}
          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* ID input with voice */}
          <div>
            <label htmlFor="userId" className="sr-only">User ID</label>
            <div className="relative">
              <input
                id="userId"
                name="userId"
                type="text"
                required
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue focus:z-10 sm:text-sm pr-10"
                placeholder={role === 'admin' ? 'Admin ID (e.g., admin)' : 'Staff ID (e.g., S01)'}
              />
              <button
                type="button"
                onClick={toggleListeningId}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${isListeningId ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>
            </div>
            {idError && <p className="text-xs text-red-500 mt-1">{idError}</p>}
          </div>

          {/* Password input with voice */}
          <div>
            <label htmlFor="password" className="sr-only">Password</label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue focus:z-10 sm:text-sm pr-10"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={toggleListeningPass}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${isListeningPass ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>
            </div>
            {passError && <p className="text-xs text-red-500 mt-1">{passError}</p>}
          </div>

          {/* Error message */}
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-brand-blue bg-blue-100 rounded-lg hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light-blue transition-all duration-200 transform hover:scale-105"
          >
            Login as {role === 'admin' ? 'Admin' : 'Staff'}
          </button>
        </form>
      </div>
    </div>
  );
}
