import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import DashboardLayout from '../components/DashboardLayout';
import ProfileSection from '../components/user/ProfileSection';
import BillSection from '../components/user/BillSection';
import MenuSection from '../components/user/MenuSection';
import MessOffSection from '../components/user/MessOffSection';
import { User, CreditCard, Calendar, FileText } from 'lucide-react';

type Tab = 'profile' | 'bill' | 'menu' | 'messoff';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const { user } = useAuth();

  const tabs = [
    { id: 'profile' as Tab, label: 'Profile', icon: User },
    { id: 'bill' as Tab, label: 'Monthly Bill', icon: CreditCard },
    { id: 'menu' as Tab, label: 'Weekly Menu', icon: Calendar },
    { id: 'messoff' as Tab, label: 'Mess-Off Requests', icon: FileText },
  ];

  return (
    <DashboardLayout title="User Dashboard" userName={user?.name || ''}>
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
        {activeTab === 'profile' && <ProfileSection />}
        {activeTab === 'bill' && <BillSection />}
        {activeTab === 'menu' && <MenuSection />}
        {activeTab === 'messoff' && <MessOffSection />}
      </div>
    </DashboardLayout>
  );
}
