

// app/page.tsx
'use client'

import { useState } from 'react'
import Sidebar from './components/sidebar'
import Header from './components/header'
import QuickActions from './components/QuickActions'
import RecentActivity from './components/RecentActivity'
import ServiceOrder from './components/ServiceOrder'
import StatsCards from './components/StatsCards'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, David</h1>
              <p className="text-gray-600 mt-1">Here's what's happening with your services today</p>
            </div>
            
            {/* Stats Cards */}
            <StatsCards />
            
            {/* Quick Actions */}
            <QuickActions />
            
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ServiceOrder />
              </div>
              <div className="lg:col-span-1">
                <RecentActivity />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}