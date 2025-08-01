
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Car } from 'lucide-react';
import { Vehicle } from '../../data/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const { id, title, make, model, year, price, mileage, location, images } = vehicle;
  
  return (
    <Link to={`/vehicle/${id}`} className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden card-hover">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={images[0]} 
            alt={`${make} ${model}`} 
            className="w-full h-full object-cover" 
          />
          {vehicle.isFeatured && (
            <div className="absolute top-0 right-0 bg-gearorange-500 text-white text-xs font-semibold px-2 py-1">
              Featured
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gearblue-800 line-clamp-2">{title}</h3>
          </div>
          
          <p className="text-2xl font-bold text-gearblue-700 mt-2">${price.toLocaleString()}</p>
          
          <div className="flex flex-wrap gap-2 mt-3">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar size={16} className="mr-1 text-gearblue-500" />
              <span>{year}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Car size={16} className="mr-1 text-gearblue-500" />
              <span>{mileage.toLocaleString()} miles</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin size={16} className="mr-1 text-gearblue-500" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VehicleCard;
