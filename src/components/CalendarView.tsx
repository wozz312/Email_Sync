export default function CalendarView() {
  const events = [
    { time: '9:00 AM', title: 'Team Standup', participants: ['John', 'Sarah', 'Mike'] },
    { time: '11:00 AM', title: 'Client Call', participants: ['John', 'External: ABC Corp'] },
    { time: '2:00 PM', title: 'Product Review', participants: ['Sarah', 'Mike'] },
    { time: '4:00 PM', title: 'External Partner Meeting', participants: ['John', 'External: XYZ Inc'] },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Today's Schedule</h3>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-900">{event.time}</p>
                <p className="text-base text-gray-900">{event.title}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {event.participants.length} {event.participants.length === 1 ? 'participant' : 'participants'}
                </p>
              </div>
              {event.title.includes('External') && (
                <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">External</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
