import React, { useState } from 'react';
import type { Page } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon, SearchIcon } from './icons';

interface HeaderProps {
  currentPage: Page;
  onQuerySubmit: (query: string) => void;
}

// Page title mapping for display
const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  inventory: 'Inventory',
  conversions: 'Milk Conversions',
  staff: 'Staff Management',
  invoices: 'Invoice Collection',
  salaries: 'Salary Management',
  deliveries: 'Delivery Tracking',
};

export default function Header({ currentPage, onQuerySubmit }: HeaderProps) {
  const [query, setQuery] = useState('');

  // Voice command integration for dashboard query
  const { isListening, toggleListening } = useVoiceRecognition((transcript) => {
    setQuery(transcript);
    onQuerySubmit(transcript);
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onQuerySubmit(query);
  };

  return (
    <header className="bg-brand-surface border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
      {/* Current page title */}
      <h1 className="text-2xl font-bold text-gray-900">
        {pageTitles[currentPage] || 'Dashboard'}
      </h1>

      {/* Query input with voice support */}
      <div className="w-full max-w-xs lg:max-w-sm">
        <form onSubmit={handleSubmit} className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="block w-full rounded-md border border-gray-300 bg-white py-2 pl-10 pr-12 text-sm placeholder-gray-500 focus:border-brand-light-blue focus:outline-none focus:ring-1 focus:ring-brand-light-blue"
            placeholder="Ask something, e.g., 'show today's deliveries'"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <button
              type="button"
              onClick={toggleListening}
              className={`p-1 rounded-full ${
                isListening ? 'text-red-500 bg-red-100' : 'text-gray-500 hover:bg-gray-100'
              }`}
              aria-label={isListening ? 'Stop listening' : 'Start voice command'}
            >
              <MicrophoneIcon className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}
