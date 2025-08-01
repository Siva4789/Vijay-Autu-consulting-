
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedVehicles from '../components/home/FeaturedVehicles';
import CategorySection from '../components/home/CategorySection';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ArrowRight, CheckCircle, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        <FeaturedVehicles />
        <CategorySection />
        
        {/* Why Choose Us Section */}
        <section className="py-16 bg-gearblue-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gearblue-800">Why Choose Vijay Auto Consulting</h2>
              <p className="text-gray-600 mt-2">We're more than just a marketplace</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gearblue-100 text-gearblue-600 mb-4">
                  <CheckCircle size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
                <p className="text-gray-600">All listings are verified for accuracy and reliability.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gearblue-100 text-gearblue-600 mb-4">
                  <Shield size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
                <p className="text-gray-600">Our platform ensures safe and secure transactions.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gearblue-100 text-gearblue-600 mb-4">
                  <Clock size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p className="text-gray-600">Our team is always ready to assist you with any questions.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gearorange-100 text-gearorange-600 mb-4">
                  <ArrowRight size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Process</h3>
                <p className="text-gray-600">Simple and straightforward buying and selling process.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gearblue-800 text-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Sell Your Vehicle?</h2>
              <p className="text-xl text-gray-300 mb-8">
                List your car or tractor on Vijay Auto Consulting today and connect with thousands of potential buyers.
              </p>
              <Link to="/sell" className="btn-secondary py-3 px-8 text-lg">
                List Your Vehicle
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
