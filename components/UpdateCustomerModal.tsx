import React, { useState, useEffect } from 'react';
import type { Customer, Staff } from '../types';

interface UpdateCustomerModalProps {
  customer: Customer;
  onClose: () => void;
  onSave: (updatedCustomer: Customer) => void;
  staff?: Staff[];
}

export default function UpdateCustomerModal({ customer, onClose, onSave, staff }: UpdateCustomerModalProps) {
  // Support both legacy and current shapes by falling back
  const initialName = (customer as any).name || (customer as any).fullName || '';
  const initialPhone = (customer as any).phone || (customer as any).mobile || '';
  const initialSubscription = (customer as any).subscriptionStatus || 'Active';
  const address = (customer as any).address || {};

  const [name, setName] = useState<string>(initialName);
  const [phone, setPhone] = useState<string>(initialPhone);
  const [subscriptionStatus, setSubscriptionStatus] = useState<'Active' | 'Inactive'>(initialSubscription);
  const [houseNumber, setHouseNumber] = useState<string>(address.houseNumber || address.line1 || '');
  const [sector, setSector] = useState<string>(address.sector || address.society || '');
  const [block, setBlock] = useState<string>(address.block || '');
  const [assignedStaff, setAssignedStaff] = useState<string>((customer as any).assignedStaff || '');

  const [error, setError] = useState('');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!name || !phone) {
      setError('Please fill in name and phone.');
      return;
    }

    const updated: Customer = {
      id: customer.id,
      name,
      phone,
      subscriptionStatus,
      assignedStaff: assignedStaff || undefined,
      address: {
        sector: sector || '',
        block: block || '',
        houseNumber: houseNumber || '',
      },
    };

    onSave(updated);
  };

  const isDisabled = !name || !phone;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-medium text-gray-900">Update Customer</h3>

        <div className="mt-4 space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}

          <Field label="Name" value={name} onChange={setName} required />
          <Field label="Phone" value={phone} onChange={setPhone} required type="tel" />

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

          <Field label="House / Line 1" value={houseNumber} onChange={setHouseNumber} />
          <Field label="Sector / Area" value={sector} onChange={setSector} />
          <Field label="Block" value={block} onChange={setBlock} />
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

        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isDisabled}
            className={`py-2 px-4 rounded-md text-sm font-medium text-white ${
              isDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-blue hover:bg-brand-blue/90'
            }`}

          >
            Update Customer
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
  type = 'text',
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  required?: boolean;
}) {
  const id = label.replace(/\s+/g, '-').toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
      />
    </div>
  );
}


