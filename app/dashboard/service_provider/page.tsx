import React from 'react';
import StatsCards from '../../components/StatsCards';
import ServiceOrder from '../../components/ServiceOrder';
import RecentActivity from '../../components/RecentActivity';
import TransactionHistory from '../../components/TransactionHistory';

export default function ServiceProviderDashboard() {
  // Placeholder data for the transaction history matching the Transaction type
  const history = [
    { id: '1', date: '2024-12-07', service: 'Brake System Issue', paymentStatus: 'Paid' as const },
    { id: '2', date: '2024-12-06', service: 'Engine Overheating', paymentStatus: 'Pending' as const },
    { id: '3', date: '2024-12-05', service: 'Cooling System Repair', paymentStatus: 'Paid' as const },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <StatsCards />
        <ServiceOrder />
        <RecentActivity />
        <TransactionHistory history={history} />
      </div>
    </div>
  );
}
