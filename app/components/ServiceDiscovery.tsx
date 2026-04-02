import React from 'react';

interface Service {
  id: string;
  name: string;
  category: 'Emergency' | 'Routine';
}

interface ServiceDiscoveryProps {
  services: Service[];
}

export default function ServiceDiscovery({ services }: ServiceDiscoveryProps) {
  const emergencyServices = services.filter(service => service.category === 'Emergency');
  const routineServices = services.filter(service => service.category === 'Routine');

  const renderServiceGrid = (services: Service[], title: string) => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(service => (
          <div key={service.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
            <p className="text-gray-600 mb-4">Category: {service.category}</p>
            <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Service Discovery</h2>
      {renderServiceGrid(emergencyServices, 'Emergency/Urgent Services')}
      {renderServiceGrid(routineServices, 'Routine Maintenance Services')}
    </div>
  );
}