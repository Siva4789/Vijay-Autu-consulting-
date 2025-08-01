import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VehicleCard from '../vehicles/VehicleCard';
import { Vehicle } from '../../data/vehicles';
import { vehicleApi } from '../../services/api';
import { toast } from 'sonner';

const FeaturedVehicles = () => {
  const [featuredVehicles, setFeaturedVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedVehicles = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await vehicleApi.getFeatured();
        setFeaturedVehicles(response.data);
      } catch (error) {
        console.error('Error fetching featured vehicles:', error);
        setError('Failed to load featured vehicles. Please try again later.');
        toast.error('Failed to load featured vehicles');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedVehicles();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gearblue-800">Featured Vehicles</h2>
            <p className="text-gray-600 mt-2">Loading featured vehicles...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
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
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gearblue-800">Featured Vehicles</h2>
            <p className="text-red-500 mt-2">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-gearblue-500 text-white rounded-md hover:bg-gearblue-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (featuredVehicles.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gearblue-800">Featured Vehicles</h2>
            <p className="text-gray-600 mt-2">No featured vehicles available at the moment</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gearblue-800">Featured Vehicles</h2>
          <p className="text-gray-600 mt-2">Check out our top picks, carefully selected just for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to={featuredVehicles[0]?.type === 'car' ? "/cars" : "/tractors"} className="btn-primary">
            View All Listings
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVehicles;
