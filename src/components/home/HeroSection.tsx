
import React from 'react';
import { Search, Car, Tractor } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative bg-gearblue-900 text-white">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=2156')] bg-cover bg-center opacity-20"></div>
      <div className="container-custom relative py-20 lg:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Find Your Perfect <span className="text-gearorange-500">Vehicle</span>
          </h1>
          <p className="text-xl text-gray-300">
            The #1 marketplace for second-hand cars and tractors
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link to="/cars" className="btn-primary flex items-center justify-center space-x-2 py-3 px-6">
              <Car size={20} />
              <span>Browse Cars</span>
            </Link>
            <Link to="/tractors" className="btn-secondary flex items-center justify-center space-x-2 py-3 px-6">
              <Tractor size={20} />
              <span>Browse Tractors</span>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 mt-10">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500">
                  <option value="">Select Vehicle Type</option>
                  <option value="car">Car</option>
                  <option value="tractor">Tractor</option>
                </select>
              </div>
              <div className="flex-1">
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500">
                  <option value="">Select Price Range</option>
                  <option value="0-5000">$0 - $5,000</option>
                  <option value="5000-10000">$5,000 - $10,000</option>
                  <option value="10000-25000">$10,000 - $25,000</option>
                  <option value="25000+">$25,000+</option>
                </select>
              </div>
              <button className="bg-gearblue-600 text-white p-3 rounded-md flex items-center justify-center hover:bg-gearblue-700 transition-colors">
                <Search size={20} className="mr-2" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
