// components/Dashboard/Dashboard.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Dashboard = () => {
  // Sample data for charts (you can replace with real data)
  const volunteerData = [35.9, 70.5, 105.1, 140.7, 70.5, 0.0, -35.9, -70.5, -140.7];
  const months = ['Dec', 'Jan', 'Feb', 'Mar'];

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm px-8 py-4">
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Electrical Data Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">Electrical Data</h3>
                <span className="text-2xl">⚡</span>
              </div>
              <p className="text-3xl font-bold text-gray-800">0</p>
            </div>

            {/* Energy Numbers Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">Energy Numbers</h3>
                <span className="text-2xl">🔋</span>
              </div>
              <p className="text-3xl font-bold text-gray-800">0</p>
            </div>

            {/* New Project Card */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">New Project</h3>
                <span className="text-2xl">📊</span>
              </div>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                + Create New Project
              </button>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Donations Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-gray-600 text-sm font-medium mb-4">Monthly Donations ($, USD)</h3>
              
              {/* Donation Amount */}
              <div className="mb-6">
                <p className="text-4xl font-bold text-gray-800">$0</p>
                <p className="text-sm text-gray-500 mt-1">Total Donations</p>
              </div>

              {/* Zero State Message */}
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-gray-500 text-sm">$0 (no events)</p>
              </div>

              {/* Mini Chart Placeholder (you can replace with actual chart) */}
              <div className="mt-4 h-16 flex items-end space-x-2">
                {[2, 4, 3, 1, 5, 2, 3, 4].map((height, i) => (
                  <div key={i} className="flex-1">
                    <div 
                      className="bg-green-200 rounded-t"
                      style={{ height: `${height * 8}px` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteer Growth Chart */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-gray-600 text-sm font-medium mb-4">Volunteer Growth</h3>
              
              {/* Chart with grid lines */}
              <div className="relative h-48 mb-4">
                {/* Horizontal grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-400">
                  <div className="border-t border-gray-200 pt-1">140.7</div>
                  <div className="border-t border-gray-200 pt-1">105.1</div>
                  <div className="border-t border-gray-200 pt-1">70.5</div>
                  <div className="border-t border-gray-200 pt-1">35.9</div>
                  <div className="border-t border-gray-200 pt-1">0.0</div>
                  <div className="border-t border-gray-200 pt-1">-35.9</div>
                  <div className="border-t border-gray-200 pt-1">-70.5</div>
                  <div className="border-t border-gray-200 pt-1">-140.7</div>
                </div>

                {/* Bar chart */}
                <div className="absolute inset-0 flex items-end justify-around px-2">
                  {volunteerData.slice(0, 4).map((value, i) => {
                    // Normalize height (max 140.7 = 100%)
                    const maxValue = 140.7;
                    const height = Math.abs((value / maxValue) * 100);
                    const isPositive = value >= 0;
                    
                    return (
                      <div key={i} className="flex flex-col items-center w-12">
                        <div className="relative w-8">
                          <div 
                            className={`${isPositive ? 'bg-green-500' : 'bg-red-400'} rounded-t w-full`}
                            style={{ height: `${height}%`, minHeight: '4px' }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600 mt-2">{months[i]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* New Blog Post */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-gray-600 text-sm font-medium mb-4">New Blog Post</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Blog post title" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <textarea 
                  placeholder="Blog post content..." 
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Publish Post
                </button>
              </div>
            </div>

            {/* View Contacts */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-gray-600 text-sm font-medium mb-4">View Contacts</h3>
              <div className="space-y-3">
                {/* Sample contacts */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">John Doe</p>
                    <p className="text-sm text-gray-600">john@example.com</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">New</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">Jane Smith</p>
                    <p className="text-sm text-gray-600">jane@example.com</p>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Read</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">Mike Johnson</p>
                    <p className="text-sm text-gray-600">mike@example.com</p>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Read</span>
                </div>
                <button className="text-green-600 hover:text-green-700 text-sm font-medium mt-2">
                  View All Contacts →
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;