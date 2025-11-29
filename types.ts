in add // User roles in the system
export type UserRole = 'admin' | 'staff';

// All possible pages in the app
export type Page =
  | 'dashboard'
  | 'inventory'
  | 'deliveries'
  | 'conversions'
  | 'staff'
  | 'invoices'
  | 'salaries'
  | 'customers';

// Product entity
export type Product = {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  price?: number;
};

// Staff entity
export type Staff = {
  id: string;
  name: string;
  role: string;
  route: string;
  salary: number;
  password: string;
  lastPaidDate: string;
};

// Delivery entity
export type Delivery = {
  orderId: string;
  customer: string;
  assignedStaff: string;
  status: 'Delivered' | 'Pending' | 'Returned';
  reason: string;
  photoCaption: string;
};

// Invoice entity
export type Invoice = {
  invoiceId: string;
  customer: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending';
};

// Conversion entity
export type Conversion = {
  id: string;
  date: string;
  sourceMilk: string;
  quantityUsed: number;
  productYielded: string;
  yieldQuantity: string;
};

// ✅ Customer entity (updated for clarity)
export type Customer = {
  id: string;
  name: string; // ✅ use this consistently in UI & DeleteConfirmationModal
  address: {
    sector: string;
    block: string;
    houseNumber: string;
  };
  phone?: string;
  assignedStaff?: string; // optional assigned delivery staff name or id
  subscriptionStatus: 'Active' | 'Inactive'; // default: 'Active'
};
