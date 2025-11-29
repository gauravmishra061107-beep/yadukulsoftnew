import React, { useState } from "react";
import type { Customer } from "../types";
import AddCustomerModal from "./AddCustomerModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";

export default function CustomerModel() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [deleteCustomer, setDeleteCustomer] = useState<Customer | null>(null);

  // ADD CUSTOMER
  const handleAddCustomer = (customer: Omit<Customer, "id">) => {
    const newCustomer: Customer = {
      id: String(Date.now()),
      ...customer,
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setIsAddOpen(false);
  };

  // DELETE CUSTOMER
  const handleDeleteCustomer = () => {
    if (deleteCustomer) {
      setCustomers((prev) => prev.filter((c) => c.id !== deleteCustomer.id));
      setDeleteCustomer(null);
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Customers</h2>
        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-blue-600 px-4 py-2 text-white rounded-md"
        >
          Add Customer
        </button>
      </div>

      {/* Customer List */}
      <div className="mt-4 space-y-3">
        {customers.length === 0 && (
          <p className="text-gray-500">No customers found.</p>
        )}

        {customers.map((cust) => (
          <div
            key={cust.id}
            className="border p-3 rounded-md flex justify-between items-center"
          >
            <div className="space-y-1">
              <p className="font-medium">{cust.fullName}</p>
              <p className="text-sm text-gray-600">📞 {cust.mobile}</p>
              <p className="text-sm text-gray-600">
                Subscription:{" "}
                <span
                  className={
                    cust.subscriptionStatus === "Active"
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {cust.subscriptionStatus}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Address: {cust.address.line1}, {cust.address.society},{" "}
                {cust.address.line2 && `${cust.address.line2}, `}
                Sector {cust.address.sector}, Block {cust.address.block}
              </p>
              <p className="text-sm text-gray-600">
                Delivery Time: {cust.deliveryTime}
              </p>
              <p className="text-sm text-gray-600">
                Assigned Delivery Boy: {cust.assignedDeliveryBoy || "Not Assigned"}
              </p>
            </div>

            {/* ✅ Delete Button */}
            <button
              onClick={() => setDeleteCustomer(cust)}
              className="text-red-600 font-medium hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* MODALS */}
      {isAddOpen && (
        <AddCustomerModal
          onClose={() => setIsAddOpen(false)}
          onSave={handleAddCustomer}
        />
      )}

      {deleteCustomer && (
        <DeleteConfirmationModal
          customer={deleteCustomer}
          onCancel={() => setDeleteCustomer(null)}
          onConfirm={handleDeleteCustomer}
        />
      )}
    </div>
  );
}
