
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { getVehicleById, Vehicle } from '../data/vehicles';
import { Calendar, Car, MapPin, Phone, Mail, ChevronLeft, ChevronRight, Check } from 'lucide-react';

const VehicleDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundVehicle = getVehicleById(id);
      setVehicle(foundVehicle || null);
      setLoading(false);
    }
  }, [id]);

  const nextImage = () => {
    if (vehicle) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === vehicle.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (vehicle) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? vehicle.images.length - 1 : prevIndex - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-pulse">Loading...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-16">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-bold text-gearblue-800 mb-4">Vehicle Not Found</h1>
            <p className="text-gray-600 mb-8">The vehicle you're looking for doesn't exist or has been removed.</p>
            <Link to="/" className="btn-primary">
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50 py-10">
        <div className="container-custom">
          <div className="mb-6">
            <Link to={vehicle.type === 'car' ? '/cars' : '/tractors'} className="text-gearblue-600 hover:text-gearblue-800 flex items-center font-medium">
              <ChevronLeft size={20} className="mr-1" />
              Back to {vehicle.type === 'car' ? 'Cars' : 'Tractors'}
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="relative h-96">
              <img 
                src={vehicle.images[currentImageIndex]} 
                alt={`${vehicle.make} ${vehicle.model} - Image ${currentImageIndex + 1}`} 
                className="w-full h-full object-cover"
              />
              
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
              >
                <ChevronRight size={24} />
              </button>
              
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {vehicle.images.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-2 w-2 rounded-full ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gearblue-800">{vehicle.title}</h1>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar size={18} className="mr-1 text-gearblue-500" />
                      <span>{vehicle.year}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Car size={18} className="mr-1 text-gearblue-500" />
                      <span>{vehicle.mileage.toLocaleString()} miles</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin size={18} className="mr-1 text-gearblue-500" />
                      <span>{vehicle.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-3xl font-bold text-gearblue-700">
                  ${vehicle.price.toLocaleString()}
                </div>
              </div>
              
              <hr className="my-6 border-gray-200" />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="text-xl font-semibold text-gearblue-800 mb-4">Description</h2>
                  <p className="text-gray-700 mb-6 whitespace-pre-line">
                    {vehicle.description}
                  </p>
                  
                  <h2 className="text-xl font-semibold text-gearblue-800 mb-4">Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {vehicle.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-700">
                        <Check size={18} className="mr-2 text-gearblue-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <h2 className="text-xl font-semibold text-gearblue-800 mt-6 mb-4">Specifications</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Make</h3>
                      <p className="font-medium">{vehicle.make}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Model</h3>
                      <p className="font-medium">{vehicle.model}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Year</h3>
                      <p className="font-medium">{vehicle.year}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Mileage</h3>
                      <p className="font-medium">{vehicle.mileage.toLocaleString()} miles</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Condition</h3>
                      <p className="font-medium">{vehicle.condition}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h3 className="text-sm text-gray-500">Listing Date</h3>
                      <p className="font-medium">{vehicle.listingDate}</p>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-1">
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                    <h2 className="text-xl font-semibold text-gearblue-800 mb-4">Seller Information</h2>
                    <div className="space-y-4">
                      <div>
                        <p className="font-medium">{vehicle.sellerInfo.name}</p>
                      </div>
                      <div className="flex items-center">
                        <Phone size={18} className="mr-2 text-gearblue-500" />
                        <p>{vehicle.sellerInfo.phone}</p>
                      </div>
                      <div className="flex items-center">
                        <Mail size={18} className="mr-2 text-gearblue-500" />
                        <p>{vehicle.sellerInfo.email}</p>
                      </div>
                    </div>
                    
                    <div className="mt-6 space-y-3">
                      <button className="btn-primary w-full justify-center">
                        Contact Seller
                      </button>
                      <button className="btn-outline w-full justify-center">
                        Save to Favorites
                      </button>
                    </div>
                    
                    <div className="mt-6 p-4 bg-gearblue-50 rounded-md">
                      <p className="text-sm text-gearblue-800">
                        <strong className="block mb-1">Safety Tips:</strong>
                        Meet in a safe public place. Inspect the vehicle thoroughly. Never wire money or provide payment before seeing the vehicle.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VehicleDetails;
