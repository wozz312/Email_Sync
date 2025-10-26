import React, { useState } from 'react';
import { Building2, MapPin, Globe, Mail, Calendar, Clock, Edit2, Save, X } from 'lucide-react';
import { currentUserCompany } from '../data/companies';
import TagInput from '../components/TagInput';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [company, setCompany] = useState({ ...currentUserCompany });
  
  const handleSave = () => {
    // Here you would normally save to backend
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setCompany({ ...currentUserCompany });
    setIsEditing(false);
  };
  
  const handleTagChange = (newTags: string[]) => {
    setCompany(prev => ({
      ...prev,
      tags: newTags
    }));
  };
  
  const tagSuggestions = [
    'property management', 'commercial real estate', 'office spaces', 
    'retail locations', 'facility management', 'corporate housing',
    'real estate development', 'property leasing', 'commercial landlord',
    'building maintenance', 'property investment'
  ];
  
  return (
    <div className="p-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Company Profile</h1>
          <p className="text-gray-600">Manage your company information and public profile.</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            <Edit2 size={16} className="mr-2" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              <X size={16} className="mr-2" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              <Save size={16} className="mr-2" />
              Save Changes
            </button>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Basic Information</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={company.name}
                    onChange={(e) => setCompany({ ...company, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-gray-900">{company.name}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Summary</label>
                {isEditing ? (
                  <textarea
                    value={company.summary}
                    onChange={(e) => setCompany({ ...company, summary: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-gray-700">{company.summary}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Tags</label>
                {isEditing ? (
                  <TagInput 
                    tags={company.tags} 
                    onChange={handleTagChange} 
                    placeholder="Add tags that describe your business..."
                    suggestions={tagSuggestions}
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {company.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                  {isEditing ? (
                    <select
                      value={company.industry}
                      onChange={(e) => setCompany({ ...company, industry: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="Real Estate">Real Estate</option>
                      <option value="Construction & Services">Construction & Services</option>
                      <option value="Facilities Services">Facilities Services</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Design Services">Design Services</option>
                    </select>
                  ) : (
                    <div className="flex items-center">
                      <Building2 size={18} className="text-gray-400 mr-2" />
                      <span className="text-gray-700">{company.industry}</span>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
                  {isEditing ? (
                    <select
                      value={company.size}
                      onChange={(e) => setCompany({ ...company, size: e.target.value as any })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="solo">Solo (1 person)</option>
                      <option value="small">Small (2-10 employees)</option>
                      <option value="medium">Medium (11-50 employees)</option>
                      <option value="large">Large (51-250 employees)</option>
                      <option value="enterprise">Enterprise (250+ employees)</option>
                    </select>
                  ) : (
                    <div className="flex items-center">
                      <span className="text-gray-700">
                        {company.size === 'solo' && 'Solo (1 person)'}
                        {company.size === 'small' && 'Small (2-10 employees)'}
                        {company.size === 'medium' && 'Medium (11-50 employees)'}
                        {company.size === 'large' && 'Large (51-250 employees)'}
                        {company.size === 'enterprise' && 'Enterprise (250+ employees)'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Founded Year</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={company.founded}
                      onChange={(e) => setCompany({ ...company, founded: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  ) : (
                    <div className="flex items-center">
                      <Calendar size={18} className="text-gray-400 mr-2" />
                      <span className="text-gray-700">{company.founded}</span>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  {isEditing ? (
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={company.location.city}
                        onChange={(e) => setCompany({ 
                          ...company, 
                          location: { ...company.location, city: e.target.value } 
                        })}
                        placeholder="City"
                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        value={company.location.region}
                        onChange={(e) => setCompany({ 
                          ...company, 
                          location: { ...company.location, region: e.target.value } 
                        })}
                        placeholder="Region"
                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <MapPin size={18} className="text-gray-400 mr-2" />
                      <span className="text-gray-700">{company.location.city}, {company.location.region}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Contact Information</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                {isEditing ? (
                  <input
                    type="url"
                    value={company.website || ''}
                    onChange={(e) => setCompany({ ...company, website: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="https://example.com"
                  />
                ) : (
                  <div className="flex items-center">
                    <Globe size={18} className="text-gray-400 mr-2" />
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      {company.website || 'Not specified'}
                    </a>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={company.contactEmail || ''}
                    onChange={(e) => setCompany({ ...company, contactEmail: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="contact@example.com"
                  />
                ) : (
                  <div className="flex items-center">
                    <Mail size={18} className="text-gray-400 mr-2" />
                    <a 
                      href={`mailto:${company.contactEmail}`}
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      {company.contactEmail || 'Not specified'}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Profile Completeness</h2>
            
            <div className="mb-4">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">85% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span className="text-sm text-gray-600">Basic information</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3">
                  <span className="text-green-600 text-xs">✓</span>
                </div>
                <span className="text-sm text-gray-600">Company tags</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                  <span className="text-gray-400 text-xs">!</span>
                </div>
                <span className="text-sm text-gray-600">Company website missing</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                  <span className="text-gray-400 text-xs">!</span>
                </div>
                <span className="text-sm text-gray-600">Logo not uploaded</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Account Activity</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <Clock size={18} className="text-gray-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Last profile update</p>
                  <p className="text-sm text-gray-500">May 12, 2025</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock size={18} className="text-gray-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Joined MatchPoint</p>
                  <p className="text-sm text-gray-500">January 15, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;