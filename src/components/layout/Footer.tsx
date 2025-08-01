
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gearblue-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-gearorange-500">Gear</span>Grind
            </h3>
            <p className="text-gray-300">
              Your trusted marketplace for quality second-hand cars and tractors.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-gray-700 pb-2">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cars" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Cars
                </Link>
              </li>
              <li>
                <Link to="/tractors" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Tractors
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-gray-700 pb-2">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-gearorange-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-gray-700 pb-2">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <MapPin size={18} className="text-gearorange-500" />
                <span className="text-gray-300">123 Gear Street, Auto City</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-gearorange-500" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-gearorange-500" />
                <span className="text-gray-300">info@geargrind.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gearblue-950 py-4">
        <div className="container-custom text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} GearGrind. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
