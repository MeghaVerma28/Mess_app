import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, Edit2, Save, X } from 'lucide-react';

export default function BillManagementSection() {
  const { bills, updateBill, getUsers } = useData();
  const [users, setUsers] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBill, setEditingBill] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    userId: '',
    month: '',
    baseAmount: 3000,
  });

  useEffect(() => {
    const allUsers = getUsers();
    setUsers(allUsers.filter(u => u.role === 'user' && u.isApproved));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBill({
      id: `bill_${Date.now()}`,
      userId: formData.userId,
      month: formData.month,
      baseAmount: formData.baseAmount,
      totalDeductions: 0,
      finalAmount: formData.baseAmount,
    });
    setFormData({ userId: '', month: '', baseAmount: 3000 });
    setShowForm(false);
  };

  const handleEdit = (billId: string, newBaseAmount: number) => {
    const bill = bills.find(b => b.id === billId);
    if (bill) {
      updateBill({
        ...bill,
        baseAmount: newBaseAmount,
        finalAmount: newBaseAmount - bill.totalDeductions,
      });
      setEditingBill(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Bill Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus className="size-5" />
          Create Bill
        </button>
      </div>

      {showForm && (
        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-gray-900 mb-4">Create New Bill</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">User</label>
                <select
                  value={formData.userId}
                  onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                >
                  <option value="">Select User</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Month</label>
                <input
                  type="text"
                  value={formData.month}
                  onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                  placeholder="e.g., November 2025"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Base Amount (₹)</label>
                <input
                  type="number"
                  value={formData.baseAmount}
                  onChange={(e) => setFormData({ ...formData, baseAmount: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Create Bill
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

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">User</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Month</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Base Amount</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Deductions</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Final Amount</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-600">
                  No bills created yet
                </td>
              </tr>
            ) : (
              bills.map((bill, index) => {
                const user = users.find(u => u.id === bill.userId);
                const isEditing = editingBill === bill.id;
                const [editValue, setEditValue] = useState(bill.baseAmount);

                return (
                  <tr key={bill.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                      {user?.name || 'Unknown'}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-200 text-gray-700">{bill.month}</td>
                    <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(Number(e.target.value))}
                          className="w-24 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      ) : (
                        `₹${bill.baseAmount}`
                      )}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-200 text-gray-700">₹{bill.totalDeductions}</td>
                    <td className="px-4 py-3 border-b border-gray-200 text-gray-700">₹{bill.finalAmount}</td>
                    <td className="px-4 py-3 border-b border-gray-200">
                      {isEditing ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(bill.id, editValue)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Save className="size-5" />
                          </button>
                          <button
                            onClick={() => setEditingBill(null)}
                            className="text-gray-600 hover:text-gray-700"
                          >
                            <X className="size-5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingBill(bill.id);
                            setEditValue(bill.baseAmount);
                          }}
                          className="text-indigo-600 hover:text-indigo-700"
                        >
                          <Edit2 className="size-5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
