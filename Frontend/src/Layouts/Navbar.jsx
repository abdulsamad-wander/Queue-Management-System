import React, { useState } from 'react';
import { Users, Menu, X, LayoutDashboard, Monitor, Info, Mail, LogIn } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', path: '/about', icon: <Info size={18} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Monitor', path: '/monitor', icon: <Monitor size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <nav className="bg-green-800 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-2 text-blue-400 hover:text-blue-200 font-bold text-xl">
              <span className="tracking-tight text-2xl">Q-System</span>
            </a>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="text-gray-100 hover:text-blue-600 font-medium flex items-center gap-1.5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/login"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center gap-2"
            >
              Login
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600 transition"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="block px-3 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium"
              >
                <div className="flex items-center gap-3">
                  {link.icon}
                  {link.name}
                </div>
              </a>
            ))}
            <a
              href="/login"
              className="block w-full text-center mt-4 bg-blue-600 text-white px-3 py-3 rounded-md font-bold"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;