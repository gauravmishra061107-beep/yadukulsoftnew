import React from 'react';
import type { UserRole, Page } from '../types';
import {
  DashboardIcon,
  InventoryIcon,
  ConversionIcon,
  UserGroupIcon,
  InvoiceIcon,
  SalaryIcon,
  DeliveryIcon,
  LogoutIcon,
} from './icons';

interface SidebarProps {
  userRole: UserRole;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-brand-blue text-white shadow-md'
        : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
    }`}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </button>
);

// ⭐ FULL ADMIN NAV ITEMS WITH CUSTOMERS ADDED
const adminNavItems: { page: Page; label: string; icon: React.ReactNode }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { page: 'inventory', label: 'Inventory', icon: <InventoryIcon /> },
  { page: 'conversions', label: 'Conversions', icon: <ConversionIcon /> },
  { page: 'deliveries', label: 'Deliveries', icon: <DeliveryIcon /> },
  { page: 'staff', label: 'Staff', icon: <UserGroupIcon /> },
  { page: 'invoices', label: 'Invoices', icon: <InvoiceIcon /> },
  { page: 'salaries', label: 'Salaries', icon: <SalaryIcon /> },
  { page: 'customers', label: 'Customers', icon: <UserGroupIcon /> }, // ✅ Added Customers
];

// ⭐ STAFF NAV
const staffNavItems: { page: Page; label: string; icon: React.ReactNode }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { page: 'deliveries', label: 'Update Deliveries', icon: <DeliveryIcon /> },
  { page: 'invoices', label: 'Update Invoices', icon: <InvoiceIcon /> },
];

export default function Sidebar({
  userRole,
  currentPage,
  setCurrentPage,
  onLogout,
}: SidebarProps) {
  const navItems = userRole === 'admin' ? adminNavItems : staffNavItems;

  return (
    <aside className="flex flex-col w-64 bg-brand-surface border-r border-gray-200 p-4 justify-between">
      {/* LOGO */}
      <div>
        <div className="flex items-center justify-center mb-10">
          <img
            src="https://static.vecteezy.com/system/resources/previews/010/841/297/original/cow-head-logo-vector.jpg"
            alt="logo"
            className="rounded-full h-12 w-12 object-cover"
          />
          <h1 className="text-xl font-bold ml-3 text-brand-blue">Yadukul Dairy</h1>
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-2">
          {navItems.map(({ page, label, icon }) => (
            <NavItem
              key={page}
              icon={icon}
              label={label}
              isActive={currentPage === page}
              onClick={() => setCurrentPage(page)}
            />
          ))}
        </nav>
      </div>

      {/* LOGOUT BUTTON */}
      <div className="mt-6">
        <NavItem
          icon={<LogoutIcon />}
          label="Logout"
          isActive={false}
          onClick={onLogout}
        />
      </div>
    </aside>
  );
}
