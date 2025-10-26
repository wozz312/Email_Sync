import React from 'react';
import { TrendingUp, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import CompanyCard from '../components/CompanyCard';
import { companies, currentUserCompany } from '../data/companies';

const Growth: React.FC = () => {
  // Mock data for business areas
  const businessAreas = [
    {
      name: 'Property Management',
      status: 'strong',
      connections: 8,
      description: 'Strong network of property management partners'
    },
    {
      name: 'Maintenance Services',
      status: 'weak',
      connections: 2,
      description: 'Limited connections in maintenance services'
    },
    {
      name: 'Technology Solutions',
      status: 'gap',
      connections: 0,
      description: 'No connections in technology solutions'
    },
    {
      name: 'Security Services',
      status: 'moderate',
      connections: 4,
      description: 'Growing network in security services'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'strong':
        return 'bg-green-100 text-green-800';
      case 'moderate':
        return 'bg-blue-100 text-blue-800';
      case 'weak':
        return 'bg-yellow-100 text-yellow-800';
      case 'gap':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Growth Overview</h1>
        <p className="text-gray-600">Analyze your business network and identify growth opportunities</p>
      </div>

      {/* Business Areas Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {businessAreas.map((area) => (
          <div key={area.name} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-medium text-gray-900">{area.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(area.status)}`}>
                {area.status.charAt(0).toUpperCase() + area.status.slice(1)}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">{area.connections}</p>
            <p className="text-sm text-gray-500">{area.description}</p>
          </div>
        ))}
      </div>

      {/* Growth Opportunities */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Recommended Growth Opportunities</h2>
            <p className="text-sm text-gray-600">Companies that could help fill gaps in your network</p>
          </div>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
            View all opportunities
            <ArrowRight size={16} className="ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {companies.slice(0, 4).map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
              matchReason="This company's expertise could help strengthen your maintenance services network"
            />
          ))}
        </div>
      </div>

      {/* Growth Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Network Growth Insights</h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-900 mb-2">Strong Areas</h3>
              <p className="text-green-800">Your property management network is well-established with 8 active partnerships.</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-medium text-yellow-900 mb-2">Areas to Strengthen</h3>
              <p className="text-yellow-800">Consider expanding your maintenance services network to improve service delivery.</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <h3 className="font-medium text-red-900 mb-2">Growth Gaps</h3>
              <p className="text-red-800">Adding technology solution providers could enhance your service offerings.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-150">
              Browse Technology Partners
            </button>
            <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-150">
              View Network Analysis
            </button>
            <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-150">
              Set Growth Goals
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Growth;