import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UtensilsCrossed, Users, Calendar, CreditCard, Shield } from 'lucide-react';

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="size-8 text-indigo-600" />
              <span className="text-indigo-900">Hostel Mess Management</span>
            </div>
            <div className="flex gap-4">
              {isAuthenticated ? (
                <Link
                  to={user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-indigo-900 mb-4">
            Welcome to Hostel Mess Management System
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Streamline your hostel mess operations with our comprehensive management system.
            Track meals, manage bills, and handle mess-off requests efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <FeatureCard
            icon={<Calendar className="size-8 text-indigo-600" />}
            title="Weekly Menu"
            description="View and manage weekly meal schedules"
          />
          <FeatureCard
            icon={<CreditCard className="size-8 text-indigo-600" />}
            title="Bill Management"
            description="Track monthly bills and deductions"
          />
          <FeatureCard
            icon={<Users className="size-8 text-indigo-600" />}
            title="Mess-Off Requests"
            description="Submit and manage meal cancellations"
          />
          <FeatureCard
            icon={<Shield className="size-8 text-indigo-600" />}
            title="Secure Access"
            description="Admin approval required for all users"
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-indigo-900 mb-6">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Step number={1} title="Register" description="Create your account with your hostel details" />
            <Step number={2} title="Get Approved" description="Wait for admin approval to access the system" />
            <Step number={3} title="Manage Meals" description="View menus, submit mess-off requests, and track bills" />
          </div>
        </div>
      </main>

      <footer className="bg-white mt-16 py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p>&copy; 2025 Hostel Mess Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center size-12 rounded-full bg-indigo-600 text-white mb-4">
        {number}
      </div>
      <h3 className="text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
