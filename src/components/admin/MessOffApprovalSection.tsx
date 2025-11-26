import { useData } from '../../contexts/DataContext';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export default function MessOffApprovalSection() {
  const { messOffRequests, approveMessOffRequest, rejectMessOffRequest } = useData();

  const pendingRequests = messOffRequests.filter(r => r.status === 'pending');
  const processedRequests = messOffRequests.filter(r => r.status !== 'pending');

  const handleApprove = (id: string) => {
    approveMessOffRequest(id);
  };

  const handleReject = (id: string) => {
    rejectMessOffRequest(id);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">Mess-Off Request Approvals</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-gray-900 mb-4">Pending Requests ({pendingRequests.length})</h3>
          {pendingRequests.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <Clock className="size-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-600">No pending requests</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingRequests.map(request => (
                <div key={request.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-gray-900">{request.userName}</h4>
                      <p className="text-gray-600 capitalize">{request.mealType} • {new Date(request.date).toLocaleDateString()}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800">
                      <Clock className="size-4" />
                      Pending
                    </span>
                  </div>
                  <p className="text-gray-700 mb-3">{request.reason}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-600">Deduction: ₹{request.deductionAmount}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                      >
                        <CheckCircle className="size-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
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
          <h3 className="text-gray-900 mb-4">Processed Requests ({processedRequests.length})</h3>
          {processedRequests.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-600">No processed requests yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">User</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Meal Type</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Date</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Deduction</th>
                    <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {processedRequests.map((request, index) => (
                    <tr key={request.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-900">{request.userName}</td>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-700 capitalize">{request.mealType}</td>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                        {new Date(request.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 border-b border-gray-200 text-gray-700">₹{request.deductionAmount}</td>
                      <td className="px-4 py-3 border-b border-gray-200">
                        {request.status === 'approved' ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-800">
                            <CheckCircle className="size-4" />
                            Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 text-red-800">
                            <XCircle className="size-4" />
                            Rejected
                          </span>
                        )}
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
