
// components/StatsCards.tsx
'use client'

import { DollarSign, Wrench, CheckCircle, Clock } from 'lucide-react'

const stats = [
  {
    title: 'Total Revenue',
    value: '$12,450',
    change: '+12.5%',
    icon: DollarSign,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Active Orders',
    value: '24',
    change: '+3',
    icon: Wrench,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Completed',
    value: '156',
    change: '+18',
    icon: CheckCircle,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Pending',
    value: '8',
    change: '-2',
    icon: Clock,
    color: 'bg-orange-100 text-orange-600',
  },
]

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className={`text-sm font-medium ${
                stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
          </div>
        )
      })}
    </div>
  )
}