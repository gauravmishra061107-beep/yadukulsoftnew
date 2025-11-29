import React, { useState, useEffect } from 'react';
import type { Invoice } from '../types';

interface UpdateInvoiceModalProps {
  invoice: Invoice;
  onClose: () => void;
  onSave: (invoice: Invoice) => void;
}

export default function UpdateInvoiceModal({
  invoice,
  onClose,
  onSave,
}: UpdateInvoiceModalProps) {
  const [status, setStatus] = useState(invoice.status);

  // Escape key closes modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    onSave({ ...invoice, status });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="modal-title"
          className="text-lg font-medium text-gray-900"
        >
          Update Invoice: {invoice.invoiceId}
        </h3>

        <div className="mt-4 space-y-4">
          {/* Customer info */}
          <p>
            Customer:{' '}
            <span className="font-medium">{invoice.customer}</span>
          </p>

          {/* Amount info */}
          <p>
            Amount:{' '}
            <span className="font-medium">
              ₹{invoice.amount.toLocaleString('en-IN')}
            </span>
          </p>

          {/* Status dropdown */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as Invoice['status'])}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
            >
              <option>Pending</option>
              <option>Paid</option>
            </select>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="bg-brand-blue py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-brand-blue/90"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
