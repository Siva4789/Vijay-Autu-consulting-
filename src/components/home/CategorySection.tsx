
import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Tractor } from 'lucide-react';

const CategorySection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gearblue-800">Browse By Category</h2>
          <p className="text-gray-600 mt-2">Find exactly what you're looking for</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative group overflow-hidden rounded-lg shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-gearblue-900 to-transparent opacity-70 group-hover:opacity-80 transition-opacity z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2070" 
              alt="Cars" 
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white p-6">
              <Car size={40} className="mb-4" />
              <h3 className="text-2xl font-bold mb-2">Cars</h3>
              <p className="text-center mb-4 max-w-xs">Find your perfect ride from our selection of quality second-hand cars</p>
              <Link to="/cars" className="btn-secondary">
                Browse Cars
              </Link>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-lg shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-gearblue-900 to-transparent opacity-70 group-hover:opacity-80 transition-opacity z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1570327867905-4e8e69e955e3?q=80&w=2069" 
              alt="Tractors" 
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white p-6">
              <Tractor size={40} className="mb-4" />
              <h3 className="text-2xl font-bold mb-2">Tractors</h3>
              <p className="text-center mb-4 max-w-xs">Explore our collection of reliable tractors for your farming and construction needs</p>
              <Link to="/tractors" className="btn-secondary">
                Browse Tractors
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
