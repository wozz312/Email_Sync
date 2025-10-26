import React from 'react';
import { Company } from '../types';
import { Building2, MapPin, Globe, Calendar, Users, ArrowUpRight } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
  matchReason?: string;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company, matchReason }) => {
  const sizeLabelMap = {
    solo: '1 person',
    small: '2-10 employees',
    medium: '11-50 employees',
    large: '51-250 employees',
    enterprise: '250+ employees'
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-36 bg-indigo-100">
        {company.logo ? (
          <img src={company.logo} alt={`${company.name} cover`} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
            <Building2 size={48} className="text-white" />
          </div>
        )}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black opacity-50"></div>
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{company.name}</h3>
          <span className="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded-full">
            {company.industry}
          </span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin size={16} className="mr-1" />
          <span>{company.location.city}, {company.location.region}</span>
          <span className="mx-2">•</span>
          <Users size={16} className="mr-1" />
          <span>{sizeLabelMap[company.size]}</span>
        </div>
        
        {matchReason && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-md">
            <p className="font-medium">Growth Opportunity</p>
            <p>{matchReason}</p>
          </div>
        )}
        
        <p className="text-gray-700 mb-4 line-clamp-2">{company.summary}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {company.tags.slice(0, 4).map((tag, index) => (
            <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
              {tag}
            </span>
          ))}
          {company.tags.length > 4 && (
            <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
              +{company.tags.length - 4} more
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>Founded {company.founded}</span>
          </div>
          {company.website && (
            <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center text-indigo-600 hover:text-indigo-800">
              <Globe size={16} className="mr-1" />
              <span>Website</span>
            </a>
          )}
        </div>
        
        <div className="mt-4 flex gap-2">
          <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-150 flex items-center justify-center">
            View Profile
            <ArrowUpRight size={16} className="ml-1" />
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-150">
            Save
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-150">
            Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;