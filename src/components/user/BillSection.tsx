import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { IndianRupee, Calendar, TrendingDown, Receipt } from 'lucide-react';

export default function BillSection() {
  const { user } = useAuth();
  const { bills } = useData();

  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const userBill = bills.find(b => b.userId === user?.id && b.month === currentMonth);

  if (!userBill) {
    return (
      <div className="text-center py-12">
        <Receipt className="size-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600">No bill generated for this month yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">Monthly Bill</h2>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="size-5 text-blue-600" />
            <span className="text-blue-900">Month</span>
          </div>
          <p className="text-blue-900">{userBill.month}</p>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <IndianRupee className="size-5 text-green-600" />
            <span className="text-green-900">Base Amount</span>
          </div>
          <p className="text-green-900">₹{userBill.baseAmount}</p>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="size-5 text-orange-600" />
            <span className="text-orange-900">Deductions</span>
          </div>
          <p className="text-orange-900">₹{userBill.totalDeductions}</p>
        </div>

        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center gap-2 mb-2">
            <Receipt className="size-5 text-indigo-600" />
            <span className="text-indigo-900">Final Amount</span>
          </div>
          <p className="text-indigo-900">₹{userBill.finalAmount}</p>
        </div>
      </div>

      <div className="p-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg text-white">
        <h3 className="mb-2">Total Payable Amount</h3>
        <p className="mb-4">₹{userBill.finalAmount}</p>
        <p className="text-indigo-100">
          This amount reflects your base monthly charge minus any approved mess-off deductions.
        </p>
      </div>
    </div>
  );
}
