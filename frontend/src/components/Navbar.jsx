// Navbar.jsx
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Helper function to check if a path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Navigation items with their paths
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Volunteer', path: '/volunteer' },
    { name: 'Data & Map', path: '/map' },
    { name: 'Blog', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-[#013220] sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - Link to Home */}
          <Link to="/" className="text-2xl font-['Playfair_Display'] font-bold text-white hover:opacity-90 transition">
            CLIMATE <span className="text-[#E2844A]">NEXUS</span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-5 py-2 rounded-full transition ${
                  isActive(item.path)
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Donate Button */}
          <Link
            to="/donate"
            className="hidden md:block bg-[#E2844A] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#c96f3a] transition"
          >
            Donate Now
          </Link>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2 rounded-lg transition ${
                  isActive(item.path)
                    ? 'bg-white/10 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/donate"
              className="block w-full bg-[#E2844A] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#c96f3a] transition text-center mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Donate Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;