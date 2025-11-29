import React, { useState, useEffect } from 'react';
import type { Customer, Staff } from '../types';

interface AddCustomerModalProps {
  onClose: () => void;
  onSave: (customer: Omit<Customer, 'id'>) => void;
  staff?: Staff[];
}

export default function AddCustomerModal({ onClose, onSave, staff }: AddCustomerModalProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [alternateNumber, setAlternateNumber] = useState('');
  const [email, setEmail] = useState('');
  const [subscriptionStatus, setSubscriptionStatus] = useState<'Active' | 'Inactive'>('Active');

  const [line1, setLine1] = useState('');
  const [society, setSociety] = useState('');
  const [line2, setLine2] = useState('');
  const [sector, setSector] = useState('');
  const [block, setBlock] = useState('');

  const [deliveryTime, setDeliveryTime] = useState<'Morning' | 'Evening' | 'Both'>('Morning');
  const [assignedStaff, setAssignedStaff] = useState<string>('');

  const [error, setError] = useState('');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!fullName || !mobile || !line1 || !society || !sector || !block) {
      setError('Please fill in all required fields.');
      return;
    }

    // Normalize to canonical Customer shape: { name, phone, address: { sector, block, houseNumber }, phone }
    onSave({
      name: fullName,
      phone: mobile,
      subscriptionStatus,
      assignedStaff: assignedStaff || undefined,
      address: {
        sector,
        block,
        houseNumber: line1,
      },
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-lg flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <h3 className="text-lg font-medium text-gray-900 px-6 pt-6">Add New Customer</h3>

        {/* Scrollable Content */}
        <div className="mt-4 space-y-4 px-6 overflow-y-auto flex-1">
          {error && <p className="text-sm text-red-600">{error}</p>}

          <Field label="Full Name" value={fullName} onChange={setFullName} />
          <Field label="Mobile Number" value={mobile} onChange={setMobile} />
          <Field label="Alternate Number" value={alternateNumber} onChange={setAlternateNumber} />
          <Field label="Email" value={email} onChange={setEmail} />

          {/* Subscription */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Subscription Status</label>
            <select
              value={subscriptionStatus}
              onChange={(e) => setSubscriptionStatus(e.target.value as 'Active' | 'Inactive')}
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Address */}
          <Field label="Address Line 1 (House/Street/Shop)" value={line1} onChange={setLine1} />
          <Field label="Society" value={society} onChange={setSociety} />
          <Field label="Address Line 2 (Landmark/Additional Info)" value={line2} onChange={setLine2} />
          <Field label="Sector" value={sector} onChange={setSector} />
          <Field label="Block" value={block} onChange={setBlock} />

          {/* Delivery Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Preferred Delivery Time</label>
            <select
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value as 'Morning' | 'Evening' | 'Both')}
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            >
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
              <option value="Both">Both</option>
            </select>
          </div>

          {/* Assigned Delivery Boy */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Assigned Delivery Boy</label>
            <select
              value={assignedStaff}
              onChange={(e) => setAssignedStaff(e.target.value)}
              className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            >
              <option value="">-- Unassigned --</option>
              {(staff || []).map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex justify-end space-x-3 px-6 py-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-brand-blue py-2 px-4 rounded-md text-sm font-medium text-white hover:bg-brand-blue/90"
          >
            Save Customer
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
      />
    </div>
  );
}


