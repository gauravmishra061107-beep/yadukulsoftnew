import React from 'react';
import type { UserRole } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { DownloadIcon } from './icons';

interface DashboardProps {
  userRole: UserRole;
}

// Manually curated weekly sales data
const salesData = [
  { name: 'Mon', 'Counter Sales': 4000, 'Delivery Sales': 2400 },
  { name: 'Tue', 'Counter Sales': 3000, 'Delivery Sales': 1398 },
  { name: 'Wed', 'Counter Sales': 2000, 'Delivery Sales': 9800 },
  { name: 'Thu', 'Counter Sales': 2780, 'Delivery Sales': 3908 },
  { name: 'Fri', 'Counter Sales': 1890, 'Delivery Sales': 4800 },
  { name: 'Sat', 'Counter Sales': 2390, 'Delivery Sales': 3800 },
  { name: 'Sun', 'Counter Sales': 3490, 'Delivery Sales': 4300 },
];

// Manually entered delivery status breakdown
const deliveryData = [
  { name: 'Delivered', value: 400 },
  { name: 'Pending', value: 30 },
  { name: 'Returned', value: 15 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

// Reusable stat card component
const StatCard: React.FC<{ title: string; value: string }> = ({ title, value }) => (
  <div className="bg-brand-surface rounded-lg shadow p-6 transition-transform transform hover:scale-105">
    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
    <p className="mt-2 text-3xl font-semibold text-gray-900">{value}</p>
  </div>
);

export default function Dashboard({ userRole }: DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Header with greeting and report download */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {userRole.charAt(0).toUpperCase() + userRole.slice(1)}!
          </h1>
          <p className="text-gray-600 mt-1">Here's your dairy's performance overview for today.</p>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="date"
            className="p-2 border rounded-md shadow-sm bg-white"
            defaultValue={new Date().toISOString().substring(0, 10)}
          />
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-md hover:bg-brand-blue/90 shadow-sm transition-colors">
            <DownloadIcon />
            <span>Download Report</span>
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Sales" value="₹1,25,430" />
        <StatCard title="Counter Sales" value="₹75,210" />
        <StatCard title="Delivery Sales" value="₹50,220" />
        <StatCard title="Total Orders" value="485" />
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart for weekly sales */}
        <div className="lg:col-span-2 bg-brand-surface rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Weekly Sales Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis unit="₹" />
                <Tooltip cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }} />
                <Legend />
                <Bar dataKey="Counter Sales" stackId="a" fill="#3b82f6" name="Counter Sales" />
                <Bar dataKey="Delivery Sales" stackId="a" fill="#1e3a8a" name="Delivery Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart for delivery status */}
        <div className="bg-brand-surface rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Product Delivery Stats</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deliveryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {deliveryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
