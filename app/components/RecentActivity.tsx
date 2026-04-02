
// components/RecentActivity.tsx
'use client'

import { Activity, User, Wrench, FileText } from 'lucide-react'

const activities = [
  {
    id: 1,
    type: 'order',
    title: 'New service order created',
    description: 'Brake System Issue - Toyota Camry',
    time: '2 minutes ago',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    type: 'repair',
    title: 'Repair completed',
    description: 'Engine Overheating - Honda Accord',
    time: '1 hour ago',
    icon: Wrench,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 3,
    type: 'customer',
    title: 'New customer registered',
    description: 'Sarah Johnson',
    time: '3 hours ago',
    icon: User,
    color: 'bg-purple-100 text-purple-600',
  },
]

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        <p className="text-sm text-gray-500 mt-1">Latest updates from your services</p>
      </div>
      
      <div className="divide-y divide-gray-100">
        {activities.map((activity) => {
          const Icon = activity.icon
          return (
            <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${activity.color} flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{activity.description}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All Activity
        </button>
      </div>
    </div>
  )
}