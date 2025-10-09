'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Icon } from '@iconify/react';

export default function DashboardPage() {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <div className="mb-8">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <Icon icon="lucide:construction" className="text-3xl text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Coming Soon
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Welcome back, <span className="font-semibold text-pink-600">{currentUser?.displayName || currentUser?.email}</span>!
            </p>
            <p className="text-gray-500">
              We&apos;re working hard to bring you an amazing dashboard experience.
            </p>
          </div>

          {/* Features Preview */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">What&apos;s Coming</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon icon="lucide:bar-chart" className="text-pink-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Analytics Dashboard</h3>
                  <p className="text-sm text-gray-500">Track your performance and insights</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon icon="lucide:users" className="text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">User Management</h3>
                  <p className="text-sm text-gray-500">Manage your team and permissions</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon icon="lucide:settings" className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Settings & Preferences</h3>
                  <p className="text-sm text-gray-500">Customize your experience</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon icon="lucide:bell" className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Notifications</h3>
                  <p className="text-sm text-gray-500">Stay updated with real-time alerts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Development Progress</span>
              <span>75%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 h-3 rounded-full w-3/4 transition-all duration-1000"></div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleLogout}
              variant="outline"
              className="px-8 py-3"
            >
              <Icon icon="lucide:log-out" className="mr-2" />
              Sign Out
            </Button>
            <Button 
              onClick={() => window.location.href = '/'}
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              <Icon icon="lucide:home" className="mr-2" />
              Back to Home
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-12 text-sm text-gray-400">
            <p>We&apos;ll notify you as soon as the dashboard is ready!</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
