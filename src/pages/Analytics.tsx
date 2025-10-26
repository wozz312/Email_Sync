import React from 'react';
import { BarChart3, TrendingUp, Users, ArrowUp, ArrowDown, Activity } from 'lucide-react';

const Analytics: React.FC = () => {
  const metrics = [
    {
      name: 'Total Connections',
      value: '124',
      change: '+12%',
      trend: 'up',
      description: 'vs. last month'
    },
    {
      name: 'Growth Opportunities',
      value: '45',
      change: '+8%',
      trend: 'up',
      description: 'vs. last month'
    },
    {
      name: 'Messages Sent',
      value: '892',
      change: '-3%',
      trend: 'down',
      description: 'vs. last month'
    },
    {
      name: 'Profile Views',
      value: '2,847',
      change: '+24%',
      trend: 'up',
      description: 'vs. last month'
    }
  ];

  const recentActivity = [
    {
      type: 'connection',
      company: 'WattWorks Electrical',
      action: 'accepted your connection request',
      time: '2 hours ago'
    },
    {
      type: 'message',
      company: 'CleanTech Solutions',
      action: 'sent you a message',
      time: '4 hours ago'
    },
    {
      type: 'view',
      company: 'NetSphere IT',
      action: 'viewed your profile',
      time: '6 hours ago'
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">Track your business growth and engagement metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.name} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">{metric.name}</h3>
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-sm ${
                metric.trend === 'up' 
                  ? 'text-green-800 bg-green-100' 
                  : 'text-red-800 bg-red-100'
              }`}>
                {metric.trend === 'up' ? <ArrowUp size={16} className="mr-1" /> : <ArrowDown size={16} className="mr-1" />}
                {metric.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
            <p className="mt-1 text-sm text-gray-500">{metric.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Growth Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Growth Trends</h2>
            <select className="border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
            <p className="text-gray-500">Growth chart visualization goes here</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h2>
          
          <div className="space-y-6">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="p-2 bg-indigo-100 rounded-full">
                  <Activity size={20} className="text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.company}
                  </p>
                  <p className="text-sm text-gray-500">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-6 w-full px-4 py-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            View all activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;