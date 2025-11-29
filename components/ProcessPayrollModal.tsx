import React, { useEffect } from 'react';

interface ProcessPayrollModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export default function ProcessPayrollModal({ onClose, onConfirm }: ProcessPayrollModalProps) {
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-medium text-gray-900">Confirm Payroll Processing</h3>
        <div className="mt-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to process the payroll for this month? This will update the "Last Paid Date" for all staff members to today's date. This action cannot be undone.
          </p>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button type="button" onClick={onClose} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
          <button type="button" onClick={onConfirm} className="bg-brand-blue py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-brand-blue/90">Confirm & Process</button>
        </div>
      </div>
    </div>
  );
}