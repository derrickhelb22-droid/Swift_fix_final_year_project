
// components/ServiceOrder.tsx
'use client'

import { ChevronDown, Plus, Printer, Download, MoreVertical } from 'lucide-react'
import { useState } from 'react'

interface OrderItem {
  id: string
  title: string
  amount: number
  status: 'pending' | 'in-progress' | 'completed'
  date: string
}

const recentOrders: OrderItem[] = [
  { id: 'SRV-001', title: 'Brake System Issue', amount: 240.00, status: 'in-progress', date: '2024-12-07' },
  { id: 'SRV-002', title: 'Engine Overheating', amount: 240.00, status: 'pending', date: '2024-12-06' },
  { id: 'SRV-003', title: 'Cooling System Repair', amount: 320.00, status: 'completed', date: '2024-12-05' },
]

export default function ServiceOrder() {
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null)
  
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700'
      case 'in-progress': return 'bg-blue-100 text-blue-700'
      default: return 'bg-yellow-100 text-yellow-700'
    }
  }
  
  const getStatusText = (status: string) => {
    switch(status) {
      case 'completed': return 'Completed'
      case 'in-progress': return 'In Progress'
      default: return 'Pending'
    }
  }
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Recent Service Orders</h2>
          <p className="text-sm text-gray-500 mt-1">Manage and track service requests</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          <Plus className="w-4 h-4" />
          New Order
        </button>
      </div>
      
      <div className="divide-y divide-gray-100">
        {recentOrders.map((order) => (
          <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{order.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                <p className="text-sm text-gray-500">Order #{order.id}</p>
                <p className="text-sm text-gray-500 mt-1">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">${order.amount.toFixed(2)}</p>
                <button className="mt-2 text-blue-600 text-sm hover:text-blue-700 font-medium">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All Orders
        </button>
      </div>
    </div>
  )
}