import React, { useState } from 'react';
import { DownloadIcon, MicrophoneIcon } from './icons';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';

interface Column<T> {
  key: keyof T;
  header: string;
}

interface DataTableProps<T> {
  title: string;
  data: T[];
  columns: Column<T>[];
  actionButton?: {
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
  };
  isUpdatable?: boolean;
  onUpdateClick?: (item: T) => void;
  onDeleteClick?: (item: T) => void; // ✅ added delete support
}

const statusColorMap: { [key: string]: string } = {
  Delivered: 'bg-green-100 text-green-800',
  Pending: 'bg-yellow-100 text-yellow-800',
  Returned: 'bg-red-100 text-red-800',
  Paid: 'bg-blue-100 text-blue-800',
};

export default function DataTable<T extends { [key: string]: any }>({
  title,
  data,
  columns,
  actionButton,
  isUpdatable = false,
  onUpdateClick,
  onDeleteClick,
}: DataTableProps<T>) {
  const [filter, setFilter] = useState('');
  const { isListening, toggleListening, error } = useVoiceRecognition((transcript) => {
    setFilter(transcript);
  });

  const filteredData = data.filter((item) =>
    Object.values(item).some((value) =>
      String(value).toLowerCase().includes(filter.toLowerCase())
    )
  );

  return (
    <div className="bg-brand-surface rounded-lg shadow">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and view all {title.toLowerCase()} records.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Search with voice */}
          <div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 border rounded-md shadow-sm text-sm pr-10"
              />
              <button
                onClick={toggleListening}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListening
                    ? 'text-red-500'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                aria-label={isListening ? 'Stop listening' : 'Start voice search'}
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>
            </div>
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          </div>

          {/* Export */}
          <button className="flex items-center gap-2 px-3 py-2 border text-sm text-gray-600 bg-white rounded-md hover:bg-gray-50 shadow-sm">
            <DownloadIcon />
            <span>Export CSV</span>
          </button>

          {/* Action button */}
          {actionButton && (
            <button
              onClick={actionButton.onClick}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-brand-blue text-white rounded-md hover:bg-brand-blue/90 shadow-sm"
            >
              {actionButton.icon}
              <span>{actionButton.label}</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {col.header}
                </th>
              ))}
              {(isUpdatable || onUpdateClick || onDeleteClick) && (
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredData.map((row, rowIndex) => {
              const rowKey = row.id || row.orderId || row.invoiceId || rowIndex;
              return (
                <tr key={rowKey} className="hover:bg-gray-50 transition-colors">
                  {columns.map((col) => (
                    <td
                      key={`${rowKey}-${String(col.key)}`}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                    >
                      {(() => {
                        const value = row[col.key];
                        if (String(col.key).toLowerCase().includes('status')) {
                          return (
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                statusColorMap[value] || 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {String(value)}
                            </span>
                          );
                        }

                        if (value && typeof value === 'object') {
                          // Try to format common address shapes
                          const addr: any = value;
                          const parts: string[] = [];
                          if (addr.line1) parts.push(addr.line1);
                          if (addr.society) parts.push(addr.society);
                          if (addr.houseNumber) parts.push(addr.houseNumber);
                          if (addr.sector) parts.push(addr.sector);
                          if (addr.block) parts.push(addr.block);
                          if (parts.length > 0) return parts.join(', ');
                          return JSON.stringify(value);
                        }

                        return String(value ?? '');
                      })()}
                    </td>
                  ))}
                  {(isUpdatable || onUpdateClick || onDeleteClick) && (
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                      {onUpdateClick && (
                        <button
                          onClick={() => onUpdateClick(row)}
                          className="inline-flex items-center gap-2 text-brand-light-blue hover:text-brand-blue"
                          title="Edit"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                          </svg>
                          <span>Edit</span>
                        </button>
                      )}
                      {onDeleteClick && (
                        <button
                          onClick={() => onDeleteClick(row)}
                          className="inline-flex items-center gap-2 text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H3a1 1 0 100 2h14a1 1 0 100-2h-2V3a1 1 0 00-1-1H6zm2 6a1 1 0 011 1v6a1 1 0 11-2 0V9a1 1 0 011-1zm4 0a1 1 0 011 1v6a1 1 0 11-2 0V9a1 1 0 011-1z" clipRule="evenodd" />
                          </svg>
                          <span>Delete</span>
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + (isUpdatable || onUpdateClick || onDeleteClick ? 1 : 0)}
                  className="text-center py-10 text-gray-500"
                >
                  No results found for "{filter}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}