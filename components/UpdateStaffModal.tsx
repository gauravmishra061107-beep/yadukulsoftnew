import React, { useState, useEffect } from 'react';
import type { Staff } from '../types';

interface UpdateStaffModalProps {
  staffMember: Staff;
  onClose: () => void;
  onSave: (updated: Staff) => void;
}

export default function UpdateStaffModal({ staffMember, onClose, onSave }: UpdateStaffModalProps) {
  const [name, setName] = useState(staffMember.name || '');
  const [role, setRole] = useState<Staff['role']>(staffMember.role || 'Delivery');
  const [route, setRoute] = useState(staffMember.route || '');
  const [salary, setSalary] = useState(String(staffMember.salary || ''));
  const [password, setPassword] = useState(staffMember.password || '');
  const [error, setError] = useState('');

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!name || !salary) {
      setError('Please fill in required fields.');
      return;
    }
    onSave({ ...staffMember, name, role, route, salary: Number(salary), password });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={(e)=>e.stopPropagation()}>
        <h3 className="text-lg font-medium text-gray-900">Update Staff</h3>
        <div className="mt-4 space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input className="block w-full mt-1 rounded-md border-gray-300" value={name} onChange={(e)=>setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Role</label>
            <select className="block w-full mt-1 rounded-md border-gray-300" value={role} onChange={(e)=>setRole(e.target.value as Staff['role'])}>
              <option>Delivery</option>
              <option>Processing</option>
              <option>Sales</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Route</label>
            <input className="block w-full mt-1 rounded-md border-gray-300" value={route} onChange={(e)=>setRoute(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Salary (₹)</label>
            <input type="number" className="block w-full mt-1 rounded-md border-gray-300" value={salary} onChange={(e)=>setSalary(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input className="block w-full mt-1 rounded-md border-gray-300" value={password} onChange={(e)=>setPassword(e.target.value)} />
          </div>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-brand-blue text-white rounded-md">Save</button>
        </div>
      </div>
    </div>
  );
}
