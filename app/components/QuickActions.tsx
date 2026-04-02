
// components/QuickActions.tsx
'use client'

import { Wrench, FileText, Users, Calendar, Plus, Search } from 'lucide-react'

const actions = [
  { icon: Wrench, label: 'New Repair', color: 'bg-blue-100 text-blue-600' },
  { icon: FileText, label: 'Create Invoice', color: 'bg-green-100 text-green-600' },
  { icon: Users, label: 'Add Customer', color: 'bg-purple-100 text-purple-600' },
  { icon: Calendar, label: 'Schedule', color: 'bg-orange-100 text-orange-600' },
]

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 animate-fade-in">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className={`p-3 rounded-xl ${action.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                {action.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}