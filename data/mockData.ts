import type { Product, Staff, Delivery, Invoice, Conversion, Customer } from '../types';

// 🧀 Product Inventory
export const MOCK_PRODUCTS: Product[] = [
  { id: 'P001', name: 'Cow Ghee', category: 'Ghee', stock: 50, unit: 'kg' },
  { id: 'P002', name: 'Buffalo Ghee', category: 'Ghee', stock: 45, unit: 'kg' },
  { id: 'P003', name: 'Curd', category: 'Dairy', stock: 120, unit: 'kg' },
  { id: 'P004', name: 'Paneer', category: 'Dairy', stock: 80, unit: 'kg' },
  { id: 'P005', name: 'Chaach (Buttermilk)', category: 'Beverage', stock: 200, unit: 'litre' },
  { id: 'P006', name: 'Lassi', category: 'Beverage', stock: 150, unit: 'litre' },
  { id: 'P007', name: 'Mawa', category: 'Dairy', stock: 30, unit: 'kg' },
  { id: 'P008', name: 'Mustard Oil', category: 'Oil', stock: 100, unit: 'litre' },
  { id: 'P009', name: 'Cow Milk', category: 'Raw Material', stock: 500, unit: 'litre' },
  { id: 'P010', name: 'Buffalo Milk', category: 'Raw Material', stock: 650, unit: 'litre' },
];

// 👥 Staff Roster
export const MOCK_STAFF: Staff[] = [
  {
    id: 'S01',
    name: 'Ramesh Kumar',
    role: 'Delivery',
    route: 'Sector 15, Gurgaon',
    salary: 15000,
    password: 'password123',
    lastPaidDate: '2024-06-30',
  },
  {
    id: 'S02',
    name: 'Suresh Singh',
    role: 'Delivery',
    route: 'Sector 22, Gurgaon',
    salary: 15000,
    password: 'password123',
    lastPaidDate: '2024-06-30',
  },
  {
    id: 'S03',
    name: 'Amit Patel',
    role: 'Processing',
    route: 'N/A',
    salary: 18000,
    password: 'password123',
    lastPaidDate: '2024-06-30',
  },
  {
    id: 'S04',
    name: 'Priya Sharma',
    role: 'Sales',
    route: 'Counter',
    salary: 16000,
    password: 'password123',
    lastPaidDate: '2024-06-30',
  },
];

// 🚚 Delivery Log
export const MOCK_DELIVERIES: Delivery[] = [
  {
    orderId: 'ORD101',
    customer: 'A. K. Gupta',
    assignedStaff: 'Ramesh Kumar',
    status: 'Delivered',
    reason: '',
    photoCaption: '',
  },
  {
    orderId: 'ORD102',
    customer: 'Sunita Verma',
    assignedStaff: 'Suresh Singh',
    status: 'Delivered',
    reason: '',
    photoCaption: '',
  },
  {
    orderId: 'ORD103',
    customer: 'Rajesh Mehra',
    assignedStaff: 'Ramesh Kumar',
    status: 'Pending',
    reason: '',
    photoCaption: '',
  },
  {
    orderId: 'ORD104',
    customer: 'Vikas Jain',
    assignedStaff: 'Suresh Singh',
    status: 'Returned',
    reason: 'Customer not home',
    photoCaption: 'Door was locked.',
  },
  {
    orderId: 'ORD105',
    customer: 'Pooja Desai',
    assignedStaff: 'Ramesh Kumar',
    status: 'Delivered',
    reason: '',
    photoCaption: '',
  },
];

// 📄 Invoice Records
export const MOCK_INVOICES: Invoice[] = [
  {
    invoiceId: 'INV001',
    customer: 'A. K. Gupta',
    amount: 2500,
    dueDate: '2024-07-05',
    status: 'Paid',
  },
  {
    invoiceId: 'INV002',
    customer: 'Sunita Verma',
    amount: 1800,
    dueDate: '2024-07-05',
    status: 'Paid',
  },
  {
    invoiceId: 'INV003',
    customer: 'Rajesh Mehra',
    amount: 3200,
    dueDate: '2024-07-08',
    status: 'Pending',
  },
  {
    invoiceId: 'INV004',
    customer: 'Vikas Jain',
    amount: 1250,
    dueDate: '2024-07-02',
    status: 'Paid',
  },
];

// 🧪 Conversion Log
export const MOCK_CONVERSIONS: Conversion[] = [
  {
    id: 'C001',
    date: '2024-07-20',
    sourceMilk: 'Cow Milk',
    quantityUsed: 100,
    productYielded: 'Cow Ghee',
    yieldQuantity: '10 kg',
  },
  {
    id: 'C002',
    date: '2024-07-20',
    sourceMilk: 'Buffalo Milk',
    quantityUsed: 150,
    productYielded: 'Paneer',
    yieldQuantity: '30 kg',
  },
  {
    id: 'C003',
    date: '2024-07-19',
    sourceMilk: 'Buffalo Milk',
    quantityUsed: 200,
    productYielded: 'Mawa',
    yieldQuantity: '45 kg',
  },
  {
    id: 'C004',
    date: '2024-07-19',
    sourceMilk: 'Cow Milk',
    quantityUsed: 50,
    productYielded: 'Curd',
    yieldQuantity: '45 kg',
  },
];

// 🧑‍💼 Customer Directory
export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'CUST001',
    name: 'A. K. Gupta',
    address: { sector: 'Patna Sadar', block: 'A', houseNumber: '101' },
    assignedStaff: 'Ramesh Kumar',
    phone: '9876543210',
    subscriptionStatus: 'Active',
  },
  {
    id: 'CUST002',
    name: 'Sunita Verma',
    address: { sector: 'Kankarbagh', block: 'B', houseNumber: '202' },
    assignedStaff: 'Suresh Singh',
    phone: '9876543211',
    subscriptionStatus: 'Active',
  },
  {
    id: 'CUST003',
    name: 'Rajesh Mehra',
    address: { sector: 'Bailey Road', block: 'C', houseNumber: '303' },
    assignedStaff: 'Ramesh Kumar',
    phone: '9876543212',
    subscriptionStatus: 'Active',
  },
  {
    id: 'CUST004',
    name: 'Vikas Jain',
    address: { sector: 'Boring Road', block: 'D', houseNumber: '404' },
    assignedStaff: 'Suresh Singh',
    phone: '9876543213',
    subscriptionStatus: 'Active',
  },
  {
    id: 'CUST005',
    name: 'Pooja Desai',
    address: { sector: 'Ashiana Nagar', block: 'E', houseNumber: '505' },
    assignedStaff: 'Ramesh Kumar',
    phone: '9876543214',
    subscriptionStatus: 'Active',
  },
];
