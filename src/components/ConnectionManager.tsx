import { useState } from 'react';
import type { CompanyConnection } from '../types';

export default function ConnectionManager() {
  const [connections] = useState<CompanyConnection[]>([
    {
      id: '1',
      companyName: 'ABC Corp',
      status: 'approved',
      initiator: 'Current User',
    },
    {
      id: '2',
      companyName: 'XYZ Inc',
      status: 'pending',
      initiator: 'Current User',
    },
    {
      id: '3',
      companyName: 'Tech Solutions Ltd',
      status: 'approved',
      initiator: 'Current User',
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Company Connections</h3>
        <p className="text-sm text-gray-600 mb-4">
          Manage connections with partner companies to enable secure cross-company meeting scheduling.
        </p>

        <div className="space-y-3">
          {connections.map((connection) => (
            <div key={connection.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
              <div>
                <p className="font-medium text-gray-900">{connection.companyName}</p>
                <p className="text-sm text-gray-500">
                  Status: <span className={`font-medium ${
                    connection.status === 'approved' ? 'text-green-600' : 
                    connection.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {connection.status.charAt(0).toUpperCase() + connection.status.slice(1)}
                  </span>
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Request New Connection
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">🔒 Privacy Notice</h4>
        <p className="text-sm text-blue-800">
          External partners can only see your availability windows, not the actual meeting details. 
          All calendar data remains encrypted and secure.
        </p>
      </div>
    </div>
  );
}
