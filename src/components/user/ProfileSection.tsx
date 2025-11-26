import { useAuth } from '../../contexts/AuthContext';
import { User, Mail, Shield, CheckCircle } from 'lucide-react';

export default function ProfileSection() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">My Profile</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <User className="size-5 text-gray-600" />
            <span className="text-gray-700">Full Name</span>
          </div>
          <p className="text-gray-900">{user?.name}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Mail className="size-5 text-gray-600" />
            <span className="text-gray-700">Email</span>
          </div>
          <p className="text-gray-900">{user?.email}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="size-5 text-gray-600" />
            <span className="text-gray-700">Role</span>
          </div>
          <p className="text-gray-900 capitalize">{user?.role}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="size-5 text-gray-600" />
            <span className="text-gray-700">Account Status</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-block px-3 py-1 rounded-full ${
                user?.isApproved
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {user?.isApproved ? 'Approved' : 'Pending Approval'}
            </span>
          </div>
        </div>
      </div>

      {!user?.isApproved && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-900">
            ⚠️ Your account is pending admin approval. You will have full access once approved.
          </p>
        </div>
      )}
    </div>
  );
}
