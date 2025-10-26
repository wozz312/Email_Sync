import React, { useState } from 'react';
import { Search, MapPin, Building2, SlidersHorizontal } from 'lucide-react';
import CompanyCard from '../components/CompanyCard';
import FilterPanel from '../components/FilterPanel';
import MatchScore from '../components/MatchScore';
import { companies, currentUserCompany, matchCompanies } from '../data/companies';

const Discover: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCompanies, setFilteredCompanies] = useState(matchCompanies(currentUserCompany));
  
  const filterCategories = [
    {
      id: 'industry',
      name: 'Industry',
      options: [
        { id: 'real-estate', name: 'Real Estate' },
        { id: 'construction', name: 'Construction & Services' },
        { id: 'facilities', name: 'Facilities Services' },
        { id: 'it', name: 'Information Technology' },
        { id: 'design', name: 'Design Services' },
      ],
    },
    {
      id: 'location',
      name: 'Location',
      options: [
        { id: 'london', name: 'London' },
        { id: 'manchester', name: 'Manchester' },
        { id: 'birmingham', name: 'Birmingham' },
        { id: 'leeds', name: 'Leeds' },
        { id: 'glasgow', name: 'Glasgow' },
        { id: 'edinburgh', name: 'Edinburgh' },
      ],
    },
    {
      id: 'companySize',
      name: 'Company Size',
      options: [
        { id: 'solo', name: 'Solo (1 person)' },
        { id: 'small', name: 'Small (2-10)' },
        { id: 'medium', name: 'Medium (11-50)' },
        { id: 'large', name: 'Large (51-250)' },
        { id: 'enterprise', name: 'Enterprise (250+)' },
      ],
    },
  ];
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setFilteredCompanies(matchCompanies(currentUserCompany));
      return;
    }
    
    const term = searchTerm.toLowerCase();
    const results = companies.filter(company => 
      company.id !== currentUserCompany.id && (
        company.name.toLowerCase().includes(term) ||
        company.tags.some(tag => tag.toLowerCase().includes(term)) ||
        company.industry.toLowerCase().includes(term) ||
        company.summary.toLowerCase().includes(term)
      )
    );
    
    setFilteredCompanies(results);
  };
  
  const handleFilterChange = (selectedFilters: Record<string, string[]>) => {
    // Start with all companies except the current user's
    let results = companies.filter(company => company.id !== currentUserCompany.id);
    
    // Apply industry filters
    if (selectedFilters.industry?.length) {
      results = results.filter(company => 
        selectedFilters.industry.some(industry => 
          company.industry.toLowerCase().includes(industry.toLowerCase())
        )
      );
    }
    
    // Apply location filters
    if (selectedFilters.location?.length) {
      results = results.filter(company => 
        selectedFilters.location.some(location => 
          company.location.city.toLowerCase().includes(location.toLowerCase())
        )
      );
    }
    
    // Apply company size filters
    if (selectedFilters.companySize?.length) {
      results = results.filter(company => 
        selectedFilters.companySize.includes(company.size)
      );
    }
    
    setFilteredCompanies(results);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Discover Companies</h1>
        <p className="text-gray-600">Find businesses that complement yours and create new connections.</p>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search size={20} className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Search by company name, tags, or industry..."
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Search
          </button>
        </form>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center">
            <MapPin size={20} className="text-gray-400 mr-2" />
            <select className="border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
              <option value="">All Locations</option>
              <option value="london">London</option>
              <option value="manchester">Manchester</option>
              <option value="birmingham">Birmingham</option>
              <option value="leeds">Leeds</option>
              <option value="glasgow">Glasgow</option>
              <option value="edinburgh">Edinburgh</option>
            </select>
          </div>
          
          <div className="flex items-center">
            <Building2 size={20} className="text-gray-400 mr-2" />
            <select className="border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
              <option value="">All Industries</option>
              <option value="real-estate">Real Estate</option>
              <option value="construction">Construction & Services</option>
              <option value="facilities">Facilities Services</option>
              <option value="it">Information Technology</option>
              <option value="design">Design Services</option>
            </select>
          </div>
          
          <div className="flex-grow"></div>
          
          <FilterPanel categories={filterCategories} onFilterChange={handleFilterChange} />
        </div>
      </div>
      
      {/* Company Results */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            {filteredCompanies.length} matching companies
          </h2>
          <div className="flex items-center">
            <span className="mr-2 text-sm text-gray-600">Sort by:</span>
            <select className="border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500">
              <option value="relevance">Match Relevance</option>
              <option value="name">Company Name</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.length === 0 ? (
            <div className="col-span-full p-8 text-center bg-gray-50 rounded-lg">
              <p className="text-gray-600">No companies found matching your criteria. Try adjusting your filters.</p>
            </div>
          ) : (
            filteredCompanies.map((company, index) => (
              <div key={company.id} className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <MatchScore score={Math.max(40, 90 - index * 8)} />
                </div>
                <CompanyCard company={company} />
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Pagination */}
      {filteredCompanies.length > 0 && (
        <div className="flex justify-center mt-8">
          <nav className="flex items-center">
            <button className="px-3 py-1 border border-gray-300 rounded-l-md text-gray-700 hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 border-t border-b border-gray-300 text-indigo-600 bg-indigo-50 font-medium">
              1
            </button>
            <button className="px-3 py-1 border-t border-b border-gray-300 text-gray-700 hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border-t border-b border-gray-300 text-gray-700 hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-r-md text-gray-700 hover:bg-gray-50">
              Next
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Discover;