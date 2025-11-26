import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import UserApprovalSection from '../components/admin/UserApprovalSection';
import MenuManagementSection from '../components/admin/MenuManagementSection';
import BillManagementSection from '../components/admin/BillManagementSection';
import MessOffApprovalSection from '../components/admin/MessOffApprovalSection';
import MealRatesSection from '../components/admin/MealRatesSection';
import { UserCheck, Calendar, CreditCard, FileCheck, DollarSign } from 'lucide-react';

type Tab = 'users' | 'menu' | 'bills' | 'messoff' | 'rates';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('users');
  const { user } = useAuth();

  const tabs = [
    { id: 'users' as Tab, label: 'User Approvals', icon: UserCheck },
    { id: 'menu' as Tab, label: 'Menu Management', icon: Calendar },
    { id: 'bills' as Tab, label: 'Bill Management', icon: CreditCard },
    { id: 'messoff' as Tab, label: 'Mess-Off Approvals', icon: FileCheck },
    { id: 'rates' as Tab, label: 'Meal Rates', icon: DollarSign },
  ];

  return (
    <DashboardLayout title="Admin Dashboard" userName={user?.name || ''}>
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 border-b-2 transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="size-5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {activeTab === 'users' && <UserApprovalSection />}
        {activeTab === 'menu' && <MenuManagementSection />}
        {activeTab === 'bills' && <BillManagementSection />}
        {activeTab === 'messoff' && <MessOffApprovalSection />}
        {activeTab === 'rates' && <MealRatesSection />}
      </div>
    </DashboardLayout>
  );
}
