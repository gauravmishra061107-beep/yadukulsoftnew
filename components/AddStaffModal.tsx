import React, { useState, useEffect } from 'react';
import type { Staff } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon } from './icons';

interface AddStaffModalProps {
  onClose: () => void;
  onSave: (staff: Omit<Staff, 'id'>) => void;
}

export default function AddStaffModal({ onClose, onSave }: AddStaffModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState<Staff['role']>('Delivery');
  const [route, setRoute] = useState('');
  const [salary, setSalary] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { isListening: isListeningName, toggleListening: toggleListeningName, error: nameError } = useVoiceRecognition(setName);
  const { isListening: isListeningRoute, toggleListening: toggleListeningRoute, error: routeError } = useVoiceRecognition(setRoute);
  const { isListening: isListeningSalary, toggleListening: toggleListeningSalary, error: salaryError } = useVoiceRecognition(setSalary);
  const { isListening: isListeningPassword, toggleListening: toggleListeningPassword, error: passwordError } = useVoiceRecognition(setPassword);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!name || !salary || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    onSave({
      name,
      role,
      route,
      salary: Number(salary),
      password,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-add-staff"
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="modal-title-add-staff"
          className="text-lg font-medium leading-6 text-gray-900"
        >
          Add New Staff Member
        </h3>

        <div className="mt-4 space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <div className="relative mt-1">
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
                required
              />
              <button
                type="button"
                onClick={toggleListeningName}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningName ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningName ? 'Stop dictating name' : 'Dictate name'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {nameError && <p className="text-xs text-red-500 mt-1">{nameError}</p>}
          </div>

          {/* Role */}
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as Staff['role'])}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
            >
              <option>Delivery</option>
              <option>Processing</option>
              <option>Sales</option>
            </select>
          </div>

          {/* Route */}
          <div>
            <label htmlFor="route" className="block text-sm font-medium text-gray-700">
              Assigned Route/Area
            </label>
            <div className="relative mt-1">
              <input
                type="text"
                id="route"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
              />
              <button
                type="button"
                onClick={toggleListeningRoute}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningRoute ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningRoute ? 'Stop dictating route' : 'Dictate route'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {routeError && <p className="text-xs text-red-500 mt-1">{routeError}</p>}
          </div>

          {/* Salary */}
          <div>
            <label htmlFor="salary" className="block text-sm font-medium text-gray-700">
              Monthly Salary (₹)
            </label>
            <div className="relative mt-1">
              <input
                type="number"
                id="salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
                required
              />
              <button
                type="button"
                onClick={toggleListeningSalary}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningSalary ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningSalary ? 'Stop dictating salary' : 'Dictate salary'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {salaryError && <p className="text-xs text-red-500 mt-1">{salaryError}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Temporary Password
            </label>
            <div className="relative mt-1">
              <input
                type="text"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
                required
              />
              <button
                type="button"
                onClick={toggleListeningPassword}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningPassword ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningPassword ? 'Stop dictating password' : 'Dictate password'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {passwordError && <p className="text-xs text-red-500 mt-1">{passwordError}</p>}
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-brand-blue text-white rounded-md hover:bg-brand-dark-blue"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
