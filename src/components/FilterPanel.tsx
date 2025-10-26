import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';

interface FilterOption {
  id: string;
  name: string;
}

interface FilterCategory {
  id: string;
  name: string;
  options: FilterOption[];
}

interface FilterPanelProps {
  categories: FilterCategory[];
  onFilterChange: (selectedFilters: Record<string, string[]>) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ categories, onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

  const toggleFilter = (categoryId: string, optionId: string) => {
    setSelectedFilters(prev => {
      const newFilters = { ...prev };
      
      if (!newFilters[categoryId]) {
        newFilters[categoryId] = [];
      }
      
      if (newFilters[categoryId].includes(optionId)) {
        newFilters[categoryId] = newFilters[categoryId].filter(id => id !== optionId);
        if (newFilters[categoryId].length === 0) {
          delete newFilters[categoryId];
        }
      } else {
        newFilters[categoryId] = [...newFilters[categoryId], optionId];
      }
      
      return newFilters;
    });
  };

  const clearFilters = () => {
    setSelectedFilters({});
  };

  const applyFilters = () => {
    onFilterChange(selectedFilters);
    setIsOpen(false);
  };

  const selectedCount = Object.values(selectedFilters).reduce(
    (total, options) => total + options.length, 
    0
  );

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
      >
        <Filter size={18} className="mr-2" />
        <span>Filters</span>
        {selectedCount > 0 && (
          <span className="ml-2 px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs rounded-full">
            {selectedCount}
          </span>
        )}
      </button>
      
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-72 bg-white rounded-md shadow-lg z-10 border border-gray-200">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="font-medium text-gray-700">Filters</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {categories.map((category) => (
              <div key={category.id} className="p-4 border-b border-gray-200">
                <h4 className="font-medium text-gray-700 mb-2">{category.name}</h4>
                <div className="space-y-2">
                  {category.options.map((option) => (
                    <label key={option.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedFilters[category.id]?.includes(option.id) || false}
                        onChange={() => toggleFilter(category.id, option.id)}
                        className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      <span className="ml-2 text-sm text-gray-600">{option.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 bg-gray-50 flex justify-between">
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800"
            >
              Clear all
            </button>
            <button
              onClick={applyFilters}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Apply filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;