
import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Upload, Check } from 'lucide-react';
import { toast } from 'sonner';

const SellVehicle = () => {
  const [vehicleType, setVehicleType] = useState('car');
  const [submitting, setSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false);
      toast.success('Your listing has been submitted for review');
      // Reset form or redirect user
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50 py-10">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-gearblue-800 mb-6">Sell Your Vehicle</h1>
            
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Type*
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          className="form-radio text-gearblue-600 h-5 w-5"
                          name="vehicleType"
                          value="car"
                          checked={vehicleType === 'car'}
                          onChange={() => setVehicleType('car')}
                        />
                        <span className="ml-2">Car</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          className="form-radio text-gearblue-600 h-5 w-5"
                          name="vehicleType"
                          value="tractor"
                          checked={vehicleType === 'tractor'}
                          onChange={() => setVehicleType('tractor')}
                        />
                        <span className="ml-2">Tractor</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-1">
                        Make*
                      </label>
                      <input
                        type="text"
                        id="make"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        placeholder={vehicleType === 'car' ? "e.g. Toyota, Honda, Ford" : "e.g. John Deere, Kubota"}
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">
                        Model*
                      </label>
                      <input
                        type="text"
                        id="model"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        placeholder={vehicleType === 'car' ? "e.g. Camry, Civic, F-150" : "e.g. 5075E, L3901"}
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
                        Year*
                      </label>
                      <input
                        type="number"
                        id="year"
                        min="1900"
                        max={new Date().getFullYear()}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        placeholder="e.g. 2018"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                        Price (USD)*
                      </label>
                      <input
                        type="number"
                        id="price"
                        min="1"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        placeholder="e.g. 15000"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="mileage" className="block text-sm font-medium text-gray-700 mb-1">
                        Mileage*
                      </label>
                      <input
                        type="number"
                        id="mileage"
                        min="0"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        placeholder={vehicleType === 'car' ? "e.g. 45000" : "e.g. 350"}
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-1">
                        Condition*
                      </label>
                      <select
                        id="condition"
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                        required
                      >
                        <option value="">Select Condition</option>
                        <option value="Excellent">Excellent</option>
                        <option value="Very Good">Very Good</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Poor">Poor</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                      Listing Title*
                    </label>
                    <input
                      type="text"
                      id="title"
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                      placeholder="e.g. 2018 Toyota Camry SE - Low Miles, One Owner"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description*
                    </label>
                    <textarea
                      id="description"
                      rows={5}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                      placeholder="Provide detailed information about your vehicle..."
                      required
                    ></textarea>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Features (select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {vehicleType === 'car' ? (
                        <>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Air Conditioning</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Power Windows</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Power Locks</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Backup Camera</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Bluetooth</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Sunroof</span>
                          </label>
                        </>
                      ) : (
                        <>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">4WD</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Front Loader</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Cabin</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">PTO</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">3-Point Hitch</span>
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" className="form-checkbox text-gearblue-600 h-4 w-4" />
                            <span className="ml-2 text-sm">Hydraulics</span>
                          </label>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Upload Images*
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-1 text-sm text-gray-500">
                        Drag and drop images here, or click to select files
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Upload up to 10 images (Max 5MB each, JPG/PNG)
                      </p>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/jpeg, image/png"
                        multiple
                      />
                      <button
                        type="button"
                        className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gearblue-500"
                      >
                        Select Files
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium text-gearblue-800 mb-3">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Name*
                        </label>
                        <input
                          type="text"
                          id="name"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone*
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email*
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                          Location*
                        </label>
                        <input
                          type="text"
                          id="location"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gearblue-500"
                          placeholder="e.g. Seattle, WA"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="terms"
                      className="form-checkbox text-gearblue-600 h-5 w-5 mt-1"
                      required
                    />
                    <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                      I confirm that all information provided is accurate and I agree to the <a href="#" className="text-gearblue-600 hover:underline">Terms of Service</a> and <a href="#" className="text-gearblue-600 hover:underline">Privacy Policy</a>.
                    </label>
                  </div>
                  
                  <div>
                    <button
                      type="submit"
                      className="w-full btn-primary py-3 flex items-center justify-center"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Listing
                        </>
                      )}
                    </button>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Your listing will be reviewed by our team before being published.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SellVehicle;
