import React, { useEffect } from "react";
import type { Customer } from "../types";

interface DeleteConfirmationModalProps {
  customer: Customer;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmationModal({
  customer,
  onCancel,
  onConfirm,
}: DeleteConfirmationModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-gray-900">Confirm Deletion</h3>
        <p className="mt-2 text-sm text-gray-600">
          Are you sure you want to delete this customer? This action cannot be undone.
        </p>

        {/* ✅ Show customer details before deletion */}
        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <p><span className="font-medium">Name:</span> {(customer as any).name || (customer as any).fullName}</p>
          <p><span className="font-medium">Phone:</span> {(customer as any).phone || (customer as any).mobile}</p>
          <p>
            <span className="font-medium">Subscription:</span>{' '}
            {(customer as any).subscriptionStatus || 'Active'}
          </p>
          <p>
            <span className="font-medium">Address:</span>{' '}
            {customer.address && (() => {
              const a: any = customer.address;
              const parts: string[] = [];
              if (a.houseNumber) parts.push(a.houseNumber);
              if (a.line1) parts.push(a.line1);
              if (a.society) parts.push(a.society);
              if (a.sector) parts.push(a.sector);
              if (a.block) parts.push(`Block ${a.block}`);
              return parts.join(', ');
            })()}
          </p>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-600 py-2 px-4 rounded-md text-sm font-medium text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
