import React from 'react';
import ActionCenter from    '../../components/ActionCenter';
import ServiceDiscovery from '../../components/ServiceDiscovery';

import TransactionHistory from '../../components/TransactionHistory';
import JobCard from '../../components/JobCard';

// Define types
interface Job {
  id: string;
  serviceType: string;
  providerId: string;
  status: 'Pending' | 'Accepted' | 'On-site';
}

interface Service {
  id: string;
  name: string;
  category: 'Emergency' | 'Routine';
}

interface Transaction {
  id: string;
  date: string;
  service: string;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
}

export default function ClientDashboard() {
  // Placeholder data - in real app, fetch from Supabase
  const hasActiveBooking = false; // Set to true to test Status Tracker
  const activeJobs: Job[] = [
    // Example data
    { id: '1', serviceType: 'Plumbing', providerId: 'P001', status: 'Pending' },
    { id: '2', serviceType: 'Electrical', providerId: 'E001', status: 'Accepted' },
  ];
  const services: Service[] = [
    { id: '1', name: 'Emergency Plumbing', category: 'Emergency' },
    { id: '2', name: 'Routine Electrical Check', category: 'Routine' },
    { id: '3', name: 'Urgent AC Repair', category: 'Emergency' },
    { id: '4', name: 'Monthly Cleaning', category: 'Routine' },
  ];
  const history: Transaction[] = [
    { id: '1', date: '2023-10-01', service: 'Plumbing', paymentStatus: 'Paid' },
    { id: '2', date: '2023-09-15', service: 'Electrical', paymentStatus: 'Pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <ActionCenter hasActiveBooking={hasActiveBooking} />
        <ServiceDiscovery services={services} />
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4">Active Jobs</h2>
          {activeJobs.length > 0 ? (
            <div className="space-y-4">
              {activeJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No active jobs at the moment.</p>
          )}
        </div>
        <TransactionHistory history={history} />
      </div>
    </div>
  );
}