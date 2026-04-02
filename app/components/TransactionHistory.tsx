import React from 'react';

interface Transaction {
  id: string;
  date: string;
  service: string;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
}

interface TransactionHistoryProps {
  history: Transaction[];
}

export default function TransactionHistory({ history }: TransactionHistoryProps) {
  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'text-green-600';
      case 'Pending': return 'text-yellow-600';
      case 'Failed': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
      {history.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Status</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {history.map(transaction => (
                <tr key={transaction.id}>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{transaction.date}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{transaction.service}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm">
                    <span className={`font-medium ${getPaymentStatusColor(transaction.paymentStatus)}`}>
                      {transaction.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                      Download Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500">No transaction history available.</p>
      )}
    </div>
  );
}