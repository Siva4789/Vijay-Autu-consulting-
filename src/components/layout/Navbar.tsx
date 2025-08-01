
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, LogIn } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm py-4 sticky top-0 z-50">
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3">
          <img src="/lovable-uploads/a4caab36-779a-4e2f-bf62-a73350a9e931.png" alt="Vijay Auto Consulting" className="h-12 w-12 rounded-full" />
          <span className="text-xl font-bold text-gearblue-800">
            Vijay Auto Consulting
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors">
            Home
          </Link>
          <Link to="/cars" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors">
            Cars
          </Link>
          <Link to="/tractors" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors">
            Tractors
          </Link>
          <Link to="/contact" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors">
            Contact
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Link to="/login" className="flex items-center space-x-1 text-gearblue-700 hover:text-gearorange-500">
            <LogIn size={18} />
            <span>Login</span>
          </Link>
          <Link to="/register" className="btn-primary flex items-center space-x-1">
            <User size={18} />
            <span>Register</span>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-gearblue-700 hover:text-gearorange-500 focus:outline-none"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-6 shadow-md">
          <div className="flex flex-col space-y-4">
            <Link to="/" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Home
            </Link>
            <Link to="/cars" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Cars
            </Link>
            <Link to="/tractors" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Tractors
            </Link>
            <Link to="/contact" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Contact
            </Link>
            <hr className="border-gray-200" />
            <Link to="/login" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Login
            </Link>
            <Link to="/register" className="font-medium text-gearblue-700 hover:text-gearorange-500 transition-colors" onClick={toggleMenu}>
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
