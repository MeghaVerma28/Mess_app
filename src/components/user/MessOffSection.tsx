import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Plus, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function MessOffSection() {
  const { user } = useAuth();
  const { messOffRequests, createMessOffRequest, mealRates } = useData();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    mealType: 'breakfast' as 'breakfast' | 'lunch' | 'dinner',
    date: '',
    reason: '',
  });

  const userRequests = messOffRequests.filter(r => r.userId === user?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMessOffRequest({
      userId: user!.id,
      mealType: formData.mealType,
      date: formData.date,
      reason: formData.reason,
      deductionAmount: mealRates[formData.mealType],
    });
    setFormData({ mealType: 'breakfast', date: '', reason: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Mess-Off Requests</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus className="size-5" />
          New Request
        </button>
      </div>

      {showForm && (
        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-gray-900 mb-4">Submit Mess-Off Request</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Meal Type</label>
                <select
                  value={formData.mealType}
                  onChange={(e) => setFormData({ ...formData, mealType: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                >
                  <option value="breakfast">Breakfast (₹{mealRates.breakfast})</option>
                  <option value="lunch">Lunch (₹{mealRates.lunch})</option>
                  <option value="dinner">Dinner (₹{mealRates.dinner})</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Reason</label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                rows={3}
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Submit Request
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {userRequests.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No mess-off requests yet</p>
          </div>
        ) : (
          userRequests.map((request) => (
            <div key={request.id} className="p-4 bg-white border border-gray-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-gray-900 capitalize">{request.mealType}</h3>
                  <p className="text-gray-600">{new Date(request.date).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={request.status} />
              </div>
              <p className="text-gray-700 mb-2">{request.reason}</p>
              <p className="text-gray-600">Deduction: ₹{request.deductionAmount}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  const config = {
    pending: { icon: Clock, className: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
    approved: { icon: CheckCircle, className: 'bg-green-100 text-green-800', label: 'Approved' },
    rejected: { icon: XCircle, className: 'bg-red-100 text-red-800', label: 'Rejected' },
  };

  const { icon: Icon, className, label } = config[status];

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${className}`}>
      <Icon className="size-4" />
      {label}
    </span>
  );
}
