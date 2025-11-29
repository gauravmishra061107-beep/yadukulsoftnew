import React, { useEffect } from 'react';
import type { Staff } from '../types';

interface DeleteStaffModalProps {
  staffMember: Staff;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteStaffModal({ staffMember, onCancel, onConfirm }: DeleteStaffModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancel(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onCancel}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={(e)=>e.stopPropagation()}>
        <h3 className="text-lg font-semibold text-gray-900">Confirm Delete</h3>
        <p className="mt-2 text-sm text-gray-600">Are you sure you want to delete this staff member? This action cannot be undone.</p>
        <div className="mt-4 text-sm text-gray-700">
          <p><span className="font-medium">Name:</span> {staffMember.name}</p>
          <p><span className="font-medium">Role:</span> {staffMember.role}</p>
          <p><span className="font-medium">Route:</span> {staffMember.route}</p>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button onClick={onCancel} className="bg-white py-2 px-4 border rounded-md">Cancel</button>
          <button onClick={onConfirm} className="bg-red-600 py-2 px-4 text-white rounded-md">Delete</button>
        </div>
      </div>
    </div>
  );
}
