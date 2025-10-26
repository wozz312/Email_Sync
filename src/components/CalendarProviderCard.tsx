import type { CalendarProvider } from '../types';

interface CalendarProviderCardProps {
  provider: CalendarProvider;
}

export default function CalendarProviderCard({ provider }: CalendarProviderCardProps) {
  const getLogo = () => {
    switch (provider.type) {
      case 'outlook':
        return '📧';
      case 'google':
        return '📅';
      default:
        return '📋';
    }
  };

  const getButtonText = () => {
    return provider.connected ? 'Connected' : 'Connect';
  };

  const getButtonClass = () => {
    return provider.connected
      ? 'bg-green-600 hover:bg-green-700 text-white'
      : 'bg-blue-600 hover:bg-blue-700 text-white';
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getLogo()}</span>
          <div>
            <h3 className="text-lg font-medium text-gray-900">{provider.name}</h3>
            <p className="text-sm text-gray-500">
              {provider.connected ? 'Connected' : 'Not connected'}
            </p>
          </div>
        </div>
      </div>

      {provider.lastSynced && (
        <p className="text-xs text-gray-500 mb-4">
          Last synced: {provider.lastSynced.toLocaleString()}
        </p>
      )}

      <button
        className={`w-full py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${getButtonClass()}`}
      >
        {getButtonText()}
      </button>
    </div>
  );
}
