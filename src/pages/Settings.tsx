import { useState } from 'react';
import CalendarProviderCard from '../components/CalendarProviderCard';

export default function Settings() {
  const [providers] = useState([
    {
      id: 'outlook',
      name: 'Microsoft Outlook',
      type: 'outlook' as const,
      connected: false,
    },
    {
      id: 'google',
      name: 'Google Calendar',
      type: 'google' as const,
      connected: false,
    },
  ]);

  return (
    <div className="px-4 py-8 sm:px-0">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Calendar Providers</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {providers.map((provider) => (
              <CalendarProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Privacy Settings</h3>
          <div className="bg-white shadow rounded-lg p-4">
            <p className="text-sm text-gray-600">
              Your calendar data is kept private. External partners can only see availability
              windows, not the actual meeting details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}