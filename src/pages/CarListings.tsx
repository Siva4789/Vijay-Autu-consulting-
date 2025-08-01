
import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import VehicleCard from '../components/vehicles/VehicleCard';
import VehicleFilters from '../components/vehicles/VehicleFilters';
import { Vehicle } from '../data/vehicles';
import { ChevronDown, Car } from 'lucide-react';
import { vehicleApi } from '../services/api';
import { toast } from 'sonner';

const CarListings = () => {
  const [cars, setCars] = useState<Vehicle[]>([]);
  const [filteredCars, setFilteredCars] = useState<Vehicle[]>([]);
  const [sortOption, setSortOption] = useState('featured');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await vehicleApi.getByType('car');
        const carData = response.data;
        setCars(carData);
        setFilteredCars(carData);
      } catch (error) {
        console.error('Error fetching cars:', error);
        toast.error('Failed to load car listings');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const handleFilterChange = (filters: any) => {
    let filtered = [...cars];
    
    // Apply filters
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (max) {
        filtered = filtered.filter(car => car.price >= min && car.price <= max);
      } else {
        // For "50000+" price range
        filtered = filtered.filter(car => car.price >= min);
      }
    }

    if (filters.year) {
      if (filters.year === '2022+') {
        filtered = filtered.filter(car => car.year >= 2022);
      } else if (filters.year === 'pre-2000') {
        filtered = filtered.filter(car => car.year < 2000);
      } else {
        const [minYear, maxYear] = filters.year.split('-').map(Number);
        filtered = filtered.filter(car => car.year >= minYear && car.year <= maxYear);
      }
    }

    if (filters.make) {
      filtered = filtered.filter(car => 
        car.make.toLowerCase().includes(filters.make.toLowerCase())
      );
    }

    if (filters.condition) {
      filtered = filtered.filter(car => 
        car.condition.toLowerCase() === filters.condition.replace('-', ' ').toLowerCase()
      );
    }

    setFilteredCars(filtered);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = e.target.value;
    setSortOption(option);
    
    let sorted = [...filteredCars];
    
    switch (option) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.year - a.year);
        break;
      case 'oldest':
        sorted.sort((a, b) => a.year - b.year);
        break;
      default:
        // Featured or any other option
        sorted = [...filteredCars];
    }
    
    setFilteredCars(sorted);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50 py-10">
        <div className="container-custom">
          <div className="flex items-center space-x-2 mb-6">
            <Car size={24} className="text-gearblue-600" />
            <h1 className="text-3xl font-bold text-gearblue-800">Cars</h1>
          </div>
          
          <VehicleFilters vehicleType="car" onFilterChange={handleFilterChange} />
          
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {loading ? 'Loading cars...' : `Showing ${filteredCars.length} ${filteredCars.length === 1 ? 'car' : 'cars'}`}
            </p>
            
            <div className="flex items-center space-x-2">
              <label htmlFor="sort" className="text-sm text-gray-600">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="sort"
                  value={sortOption}
                  onChange={handleSortChange}
                  className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              </div>
            </div>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2 mb-3"></div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                      <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCars.map((car) => (
                <VehicleCard key={car.id} vehicle={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No cars found</h3>
              <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CarListings;
