
import React, { useState } from 'react';
import { Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface VehicleFiltersProps {
  vehicleType: 'car' | 'tractor';
  onFilterChange: (filters: any) => void;
}

const VehicleFilters: React.FC<VehicleFiltersProps> = ({ vehicleType, onFilterChange }) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: '',
    year: '',
    make: '',
    condition: ''
  });

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    const updatedFilters = {
      ...filters,
      [name]: value
    };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    const resetFilters = {
      priceRange: '',
      year: '',
      make: '',
      condition: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const makes = vehicleType === 'car' 
    ? ['Toyota', 'Honda', 'Ford', 'Subaru', 'Chevrolet', 'BMW', 'Mercedes', 'Audi'] 
    : ['John Deere', 'New Holland', 'Kubota', 'Case IH', 'Massey Ferguson', 'Mahindra', 'Kioti'];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex justify-between items-center cursor-pointer" onClick={toggleFilters}>
        <div className="flex items-center">
          <Filter size={20} className="mr-2 text-gearblue-600" />
          <h3 className="text-lg font-medium text-gearblue-800">Filter {vehicleType === 'car' ? 'Cars' : 'Tractors'}</h3>
        </div>
        <button className="text-gearblue-600">
          {isFiltersOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      {isFiltersOpen && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700 mb-1">
              Price Range
            </label>
            <select
              id="priceRange"
              name="priceRange"
              value={filters.priceRange}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
            >
              <option value="">Any Price</option>
              <option value="0-5000">$0 - $5,000</option>
              <option value="5000-10000">$5,000 - $10,000</option>
              <option value="10000-25000">$10,000 - $25,000</option>
              <option value="25000-50000">$25,000 - $50,000</option>
              <option value="50000+">$50,000+</option>
            </select>
          </div>

          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
              Year
            </label>
            <select
              id="year"
              name="year"
              value={filters.year}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
            >
              <option value="">Any Year</option>
              <option value="2022+">2022 or newer</option>
              <option value="2020-2021">2020 - 2021</option>
              <option value="2015-2019">2015 - 2019</option>
              <option value="2010-2014">2010 - 2014</option>
              <option value="2000-2009">2000 - 2009</option>
              <option value="pre-2000">Before 2000</option>
            </select>
          </div>

          <div>
            <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-1">
              Make
            </label>
            <select
              id="make"
              name="make"
              value={filters.make}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
            >
              <option value="">Any Make</option>
              {makes.map((make) => (
                <option key={make} value={make.toLowerCase()}>
                  {make}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-1">
              Condition
            </label>
            <select
              id="condition"
              name="condition"
              value={filters.condition}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
            >
              <option value="">Any Condition</option>
              <option value="excellent">Excellent</option>
              <option value="very-good">Very Good</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
            </select>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="text-gearblue-600 hover:text-gearblue-800 font-medium text-sm"
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleFilters;
