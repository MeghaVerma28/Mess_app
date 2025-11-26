import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export default function UserApprovalSection() {
  const { approveUser, rejectUser, getUsers } = useData();
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const pendingUsers = users.filter(u => u.role === 'user' && !u.isApproved);
  const approvedUsers = users.filter(u => u.role === 'user' && u.isApproved);

  const handleApprove = (userId: string) => {
    approveUser(userId);
    setUsers(getUsers());
  };

  const handleReject = (userId: string) => {
    if (confirm('Are you sure you want to reject this user? This will delete their account.')) {
      rejectUser(userId);
      setUsers(getUsers());
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">User Approvals</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-gray-900 mb-4">Pending Approvals ({pendingUsers.length})</h3>
          {pendingUsers.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <Clock className="size-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-600">No pending approvals</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingUsers.map(user => (
                <div key={user.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-gray-900">{user.name}</h4>
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(user.id)}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                      >
                        <CheckCircle className="size-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(user.id)}
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                      >
                        <XCircle className="size-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-gray-900 mb-4">Approved Users ({approvedUsers.length})</h3>
          {approvedUsers.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-600">No approved users yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Name</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Email</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedUsers.map((user, index) => (
                    <tr key={user.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-900">{user.name}</td>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-700">{user.email}</td>
                      <td className="px-4 py-3 border-b border-gray-200">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-800">
                          <CheckCircle className="size-4" />
                          Approved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
