'use client';

import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome to your YIMA dashboard. Start exploring the exam archive!
        </p>
      </div>

      {/* Quick stats/features */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="font-semibold mb-2">Available Exams</h3>
          <p className="text-2xl font-bold text-primary">1,234</p>
          <p className="text-sm text-muted-foreground">Across all subjects</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="font-semibold mb-2">Your Downloads</h3>
          <p className="text-2xl font-bold text-green-600">0</p>
          <p className="text-sm text-muted-foreground">This month</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="font-semibold mb-2">Subscription</h3>
          <p className="text-2xl font-bold text-orange-600">Free</p>
          <p className="text-sm text-muted-foreground">Upgrade for more access</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
          <h3 className="font-semibold mb-2">Browse Exams</h3>
          <p className="text-blue-100 text-sm mb-4">
            Explore our comprehensive exam archive organized by year, section, and subject.
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-blue-600 hover:bg-blue-50"
            onClick={() => window.location.href = '/exams'}
          >
            Get Started →
          </Button>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6">
          <h3 className="font-semibold mb-2">My Downloads</h3>
          <p className="text-green-100 text-sm mb-4">
            Quickly access exams you have downloaded.
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-green-600 hover:bg-green-50"
            onClick={() => window.location.href = '/downloads'}
          >
            View Files
          </Button>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6">
          <h3 className="font-semibold mb-2">Subscribe</h3>
          <p className="text-purple-100 text-sm mb-4">
            Unlock full access with detailed corrections.
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-purple-600 hover:bg-purple-50"
            onClick={() => window.location.href = '/subscription'}
          >
            View Plans
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border p-6 mb-8">
        <h3 className="font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b last:border-b-0">
            <div>
              <p className="font-medium">Mathematics - Terminale C</p>
              <p className="text-sm text-gray-600">Downloaded 2 hours ago</p>
            </div>
            <span className="text-green-600 text-sm">✓ Downloaded</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b last:border-b-0">
            <div>
              <p className="font-medium">Physics - Terminale D</p>
              <p className="text-sm text-gray-600">Viewed 1 day ago</p>
            </div>
            <span className="text-blue-600 text-sm">👁 Viewed</span>
          </div>
          <div className="text-center py-4 text-gray-500">
            <p>No more recent activity</p>
          </div>
        </div>
      </div>

      {/* Subscription banner */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold mb-2">Unlock Full Access</h3>
            <p className="text-orange-100">
              Subscribe now to access all exam corrections and offline downloads
            </p>
          </div>
          <Button 
            variant="secondary"
            className="bg-white text-orange-600 hover:bg-orange-50"
            onClick={() => window.location.href = '/subscription'}
          >
            View Plans
          </Button>
        </div>
      </div>
    </div>
  );
}