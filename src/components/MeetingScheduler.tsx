import { useState } from 'react';
import type { Attendee, MeetingProposal } from '../types';

export default function MeetingScheduler() {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(30);
  const [description, setDescription] = useState('');
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [isExternal, setIsExternal] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSchedule = () => {
    // This would call the backend API to find optimal meeting times
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Create Meeting Proposal</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Meeting Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Q4 Planning Discussion"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (minutes)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>1 hour</option>
              <option value={90}>1.5 hours</option>
              <option value={120}>2 hours</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Add any additional context for this meeting..."
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="external"
              checked={isExternal}
              onChange={(e) => setIsExternal(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="external" className="ml-2 block text-sm text-gray-700">
              External meeting (with partner companies)
            </label>
          </div>

          <button
            onClick={handleSchedule}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Find Optimal Times
          </button>
        </div>
      </div>

      {showResults && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Suggested Time Slots</h3>
          <div className="space-y-3">
            <div className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">Wednesday, Nov 15</p>
                  <p className="text-sm text-gray-600">2:00 PM - 2:30 PM</p>
                </div>
                <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">All available</span>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">Thursday, Nov 16</p>
                  <p className="text-sm text-gray-600">10:00 AM - 10:30 AM</p>
                </div>
                <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">All available</span>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">Friday, Nov 17</p>
                  <p className="text-sm text-gray-600">3:30 PM - 4:00 PM</p>
                </div>
                <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">4/5 available</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
