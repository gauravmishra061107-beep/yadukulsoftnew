import React, { useState, useEffect } from 'react';
import type {
  UserRole,
  Page,
  Product,
  Staff,
  Delivery,
  Invoice,
  Conversion,
  Customer
} from './types';

import {
  MOCK_PRODUCTS,
  MOCK_STAFF,
  MOCK_DELIVERIES,
  MOCK_INVOICES,
  MOCK_CONVERSIONS,
  MOCK_CUSTOMERS
} from './data/mockData';

import { parseQueryWithGemini } from './services/geminiService';

import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DataTable from './components/DataTable';

import { PlusIcon, UserIcon } from './components/icons';
import UpdateDeliveryModal from './components/UpdateDeliveryModal';
import AddStaffModal from './components/AddStaffModal';
import AddProductModal from './components/AddProductModal';
import AddConversionModal from './components/AddConversionModal';
import UpdateInvoiceModal from './components/UpdateInvoiceModal';
import ProcessPayrollModal from './components/ProcessPayrollModal';
import Notification from './components/Notification';
import UpdateStaffModal from './components/UpdateStaffModal';
import DeleteStaffModal from './components/DeleteStaffModal';

import AddCustomerModal from './components/AddCustomerModal';
import UpdateCustomerModal from './components/UpdateCustomerModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Mock Data in State
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [staff, setStaff] = useState<Staff[]>(MOCK_STAFF);
  const [deliveries, setDeliveries] = useState<Delivery[]>(MOCK_DELIVERIES);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [conversions, setConversions] = useState<Conversion[]>(MOCK_CONVERSIONS);
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);

  // Modals
  const [editingDelivery, setEditingDelivery] = useState<Delivery | null>(null);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false);
  const [editingStaffMember, setEditingStaffMember] = useState<Staff | null>(null);
  const [deletingStaffMember, setDeletingStaffMember] = useState<Staff | null>(null);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isAddConversionModalOpen, setIsAddConversionModalOpen] = useState(false);
  const [isPayrollModalOpen, setIsPayrollModalOpen] = useState(false);
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null);

  // ✅ Load login state from localStorage on refresh
  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    const savedPage = localStorage.getItem('currentPage');
    if (savedRole) {
      setUserRole(savedRole as UserRole);
      setCurrentPage((savedPage as Page) || 'dashboard');
    }
  }, []);

  // LOGIN HANDLER
  const handleLogin = (role: UserRole, credentials?: { id: string; pass: string }) => {
    setLoginError(null);
    if (role === 'admin') {
      setUserRole('admin');
      setCurrentPage('dashboard');
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('currentPage', 'dashboard');
      return;
    }

    if (role === 'staff' && credentials) {
      const staffMember = staff.find((s) => s.id === credentials.id);
      if (staffMember && staffMember.password === credentials.pass) {
        setUserRole('staff');
        setCurrentPage('dashboard');
        localStorage.setItem('userRole', 'staff');
        localStorage.setItem('currentPage', 'dashboard');
      } else {
        setLoginError('Invalid Staff ID or Password.');
      }
      return;
    }

    setLoginError('An unexpected error occurred.');
  };

  // ✅ Logout handler
  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('dashboard');
    localStorage.removeItem('userRole');
    localStorage.removeItem('currentPage');
  };

  // PRODUCT ADD
  const handleAddNewProduct = (data: Omit<Product, 'id'>) => {
    // Delegate to shared helper so price handling and notifications are consistent
    addProductWithPrice(data.name, data.price ?? 0, {
      category: data.category,
      stock: data.stock,
      unit: data.unit,
    });
    setIsAddProductModalOpen(false);
  };

  // Add product helper that guarantees a price is set and shows a notification
  const addProductWithPrice = (
    name: string,
    price: number,
    opts?: { category?: string; stock?: number; unit?: string }
  ) => {
    const newProduct: Product = {
      id: `P${(products.length + 1).toString().padStart(3, '0')}`,
      name,
      category: opts?.category || 'General',
      stock: opts?.stock ?? 0,
      unit: opts?.unit || 'kg',
      price,
    };
    setProducts((prev) => [newProduct, ...prev]);
    setNotification(`Product "${name}" added at ₹${price}.`);
  };

  // STAFF ADD
  const handleAddNewStaff = (data: Omit<Staff, 'id'>) => {
    const newStaff: Staff = {
      ...data,
      id: `S${(staff.length + 1).toString().padStart(2, '0')}`,
      lastPaidDate: new Date().toISOString().split('T')[0],
    };
    setStaff([...staff, newStaff]);
    setIsAddStaffModalOpen(false);
  };

  // STAFF UPDATE
  const handleUpdateStaff = (updated: Staff) => {
    setStaff((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    setEditingStaffMember(null);
    setNotification('Staff updated successfully.');
  };

  // STAFF DELETE
  const handleDeleteStaff = () => {
    if (deletingStaffMember?.id) {
      setStaff((prev) => prev.filter((s) => s.id !== deletingStaffMember.id));
    }
    setDeletingStaffMember(null);
    setNotification('Staff member deleted.');
  };

  // CUSTOMER ADD
  const handleAddNewCustomer = (data: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...data,
      id: `CUST${(customers.length + 1).toString().padStart(3, '0')}`,
      subscriptionStatus: 'Active',
    };
    setCustomers([newCustomer, ...customers]);
    setIsAddCustomerModalOpen(false);
    setNotification(`Customer "${(data as any).fullName || (data as any).name || 'Customer'}" added.`);
  };

  // CUSTOMER UPDATE
  const handleUpdateCustomer = (updated: Customer) => {
    setCustomers(customers.map((c) => (c.id === updated.id ? updated : c)));
    setEditingCustomer(null);
    setNotification('Customer updated successfully.');
  };

  // CUSTOMER DELETE
  const handleDeleteCustomer = () => {
    if (deletingCustomer?.id) {
      setCustomers((prev) => prev.filter((c) => c.id !== deletingCustomer.id));
    }
    setDeletingCustomer(null);
    setNotification('Customer deleted.');
  };


  // DELIVERY UPDATE
  const handleUpdateDelivery = (updated: Delivery) => {
    setDeliveries(deliveries.map((d) => (d.orderId === updated.orderId ? updated : d)));
    setEditingDelivery(null);
  };

  // INVOICE UPDATE
  const handleUpdateInvoice = (updated: Invoice) => {
    setInvoices(invoices.map((i) => (i.invoiceId === updated.invoiceId ? updated : i)));
    setEditingInvoice(null);
  };

  // CONVERSION ADD
  const handleAddNewConversion = (data: Omit<Conversion, 'id'>) => {
    const newConversion: Conversion = {
      ...data,
      id: `C${(conversions.length + 1).toString().padStart(3, '0')}`,
    };
    setConversions([newConversion, ...conversions]);
    setIsAddConversionModalOpen(false);
  };

  // PAYROLL PROCESS
  const handleProcessPayroll = () => {
    const today = new Date().toISOString().split('T')[0];
    setStaff(staff.map((s) => ({ ...s, lastPaidDate: today })));
    setIsPayrollModalOpen(false);
  };

  // AI Query
  const handleAiQuery = async (query: string) => {
    if (!query) return;
    await new Promise((res) => setTimeout(res, 300));
    const command = await parseQueryWithGemini(query);
    if (command && command.action === 'navigate') {
      const page = command.payload.page as Page;
      const adminPages: Page[] = [
        'dashboard', 'inventory', 'conversions', 'staff',
        'invoices', 'salaries', 'deliveries', 'customers'
      ];
      const staffPages: Page[] = ['dashboard', 'deliveries', 'invoices'];

      if (userRole === 'admin' && adminPages.includes(page)) {
        setCurrentPage(page);
        localStorage.setItem('currentPage', page);
      } else if (userRole === 'staff' && staffPages.includes(page)) {
        setCurrentPage(page);
        localStorage.setItem('currentPage', page);
      } else {
        setNotification(`Access denied to "${page}" page.`);
      }
    } else {
      setNotification(`Command not understood.`);
    }
  };

  // 👇 Yaha function abhi close nahi karna hai
  // Part 2 ka render aur return isi ke andar aayega
  // RENDER PAGE
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userRole={userRole!} />;

      case 'inventory':
        return (
          <DataTable<Product>
            title="Inventory Tracking"
            data={products}
            columns={[
              { key: 'name', header: 'Product Name' },
              { key: 'category', header: 'Category' },
              { key: 'stock', header: 'Stock' },
              { key: 'unit', header: 'Unit' },
              { key: 'price', header: 'Price (₹)' },
            ]}
            actionButton={{
              label: 'Add Product',
              icon: <PlusIcon />,
              onClick: () => setIsAddProductModalOpen(true),
            }}
          />
        );

      case 'customers':
        return (
          <DataTable<Customer>
            title="Customer Management"
            data={customers}
            columns={[
              { key: 'name', header: 'Name' },
              { key: 'assignedStaff', header: 'Assigned Staff' },
              { key: 'address', header: 'Address' },
              { key: 'phone', header: 'Phone' },
              { key: 'subscriptionStatus', header: 'Subscription' },
            ]}
            actionButton={{
              label: 'Add Customer',
              icon: <UserIcon />,
              onClick: () => setIsAddCustomerModalOpen(true),
            }}
            isUpdatable={true}
            onUpdateClick={(c) => setEditingCustomer(c)}
            onDeleteClick={(c) => setDeletingCustomer(c)}
          />
        );

      case 'deliveries':
        return (
          <DataTable<Delivery>
            title="Delivery Log"
            data={deliveries}
            columns={[
              { key: 'orderId', header: 'Order ID' },
              { key: 'customer', header: 'Customer' },
              { key: 'assignedStaff', header: 'Assigned Staff' },
              { key: 'status', header: 'Status' },
              { key: 'reason', header: 'Return Reason' },
              { key: 'photoCaption', header: 'Photo Note' },
            ]}
            isUpdatable={userRole === 'staff'}
            onUpdateClick={(d) => setEditingDelivery(d)}
          />
        );

      case 'conversions':
        return (
          <DataTable<Conversion>
            title="Milk to Product Conversion"
            data={conversions}
            columns={[
              { key: 'date', header: 'Date' },
              { key: 'sourceMilk', header: 'Source Milk' },
              { key: 'quantityUsed', header: 'Quantity Used (L)' },
              { key: 'productYielded', header: 'Product Yielded' },
              { key: 'yieldQuantity', header: 'Yield Quantity' },
            ]}
            actionButton={{
              label: 'Log Conversion',
              icon: <PlusIcon />,
              onClick: () => setIsAddConversionModalOpen(true),
            }}
          />
        );

      case 'staff':
        return (
          <DataTable<Staff>
            title="Staff Management"
            data={staff}
            columns={[
              { key: 'id', header: 'Staff ID' },
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              { key: 'route', header: 'Assigned Route' },
            ]}
            actionButton={{
              label: 'Add Staff',
              icon: <UserIcon />,
              onClick: () => setIsAddStaffModalOpen(true),
            }}
            isUpdatable={true}
            onUpdateClick={(s) => setEditingStaffMember(s)}
            onDeleteClick={(s) => setDeletingStaffMember(s)}
          />
        );

      case 'invoices':
        return (
          <DataTable<Invoice>
            title="Invoice Collection"
            data={invoices}
            columns={[
              { key: 'invoiceId', header: 'Invoice ID' },
              { key: 'customer', header: 'Customer' },
              { key: 'amount', header: 'Amount (₹)' },
              { key: 'dueDate', header: 'Due Date' },
              { key: 'status', header: 'Status' },
            ]}
            isUpdatable={userRole === 'staff'}
            onUpdateClick={(i) => setEditingInvoice(i)}
          />
        );

      case 'salaries':
        return (
          <DataTable<Staff>
            title="Salary Management"
            data={staff}
            columns={[
              { key: 'id', header: 'Staff ID' },
              { key: 'name', header: 'Name' },
              { key: 'role', header: 'Role' },
              { key: 'salary', header: 'Salary (₹)' },
              { key: 'lastPaidDate', header: 'Last Paid Date' },
            ]}
            actionButton={{
              label: 'Process Payroll',
              icon: <PlusIcon />,
              onClick: () => setIsPayrollModalOpen(true),
            }}
          />
        );

      default:
        return <Dashboard userRole={userRole!} />;
    }
  };

  // ✅ Login check
  if (!userRole) {
    return <LoginScreen onLogin={handleLogin} error={loginError} />;
  }

  // ✅ Main return
  return (
    <div className="flex h-screen bg-brand-background font-sans">
      <Sidebar
        userRole={userRole}
        currentPage={currentPage}
        setCurrentPage={(page) => {
          setCurrentPage(page);
          localStorage.setItem('currentPage', page);
        }}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} onQuerySubmit={handleAiQuery} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderPage()}
        </main>
      </div>

      {notification && (
        <Notification message={notification} onClose={() => setNotification(null)} />
      )}

      {/* Modals */}
      {editingDelivery && (
        <UpdateDeliveryModal
          delivery={editingDelivery}
          customerDetails={customers.find((c) => c.name === editingDelivery.customer) || { id: 'unknown', name: editingDelivery.customer, address: { sector: '', block: '', houseNumber: '' }, subscriptionStatus: 'Active' }}
          onClose={() => setEditingDelivery(null)}
          onSave={handleUpdateDelivery}
        />
      )}
      {editingInvoice && (
        <UpdateInvoiceModal
          invoice={editingInvoice}
          onClose={() => setEditingInvoice(null)}
          onSave={handleUpdateInvoice}
        />
      )}
      {isAddStaffModalOpen && (
        <AddStaffModal
          onClose={() => setIsAddStaffModalOpen(false)}
          onSave={handleAddNewStaff}
        />
      )}
      {editingStaffMember && (
        <UpdateStaffModal
          staffMember={editingStaffMember}
          onClose={() => setEditingStaffMember(null)}
          onSave={handleUpdateStaff}
        />
      )}
      {deletingStaffMember && (
        <DeleteStaffModal
          staffMember={deletingStaffMember}
          onCancel={() => setDeletingStaffMember(null)}
          onConfirm={handleDeleteStaff}
        />
      )}
      {isAddProductModalOpen && (
        <AddProductModal
          onClose={() => setIsAddProductModalOpen(false)}
          onSave={handleAddNewProduct}
        />
      )}
      {isAddCustomerModalOpen && (
        <AddCustomerModal
          onClose={() => setIsAddCustomerModalOpen(false)}
          onSave={handleAddNewCustomer}
          staff={staff}
        />
      )}
      {editingCustomer && (
        <UpdateCustomerModal
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSave={handleUpdateCustomer}
          staff={staff}
        />
      )}
      {deletingCustomer && (
        <DeleteConfirmationModal
          customer={deletingCustomer}
          onCancel={() => setDeletingCustomer(null)}
          onConfirm={handleDeleteCustomer}
        />
      )}
      {isAddConversionModalOpen && (
        <AddConversionModal
          onClose={() => setIsAddConversionModalOpen(false)}
          onSave={handleAddNewConversion}
        />
      )}
      {isPayrollModalOpen && (
        <ProcessPayrollModal
          onClose={() => setIsPayrollModalOpen(false)}
          onConfirm={handleProcessPayroll}
        />
      )}
    </div>
  );
} // ✅ App function yaha close hoga