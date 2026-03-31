import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">
              Neighbour<span className="text-primary-500">Net</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
              Home
            </Link>
            <Link to="/rent-tools" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
              Tools
            </Link>
            <Link to="/workers" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
              Workers
            </Link>
            <Link to="/login" className="ml-2 btn-secondary text-sm px-5 py-2">
              Login
            </Link>
            <Link to="/dashboard" className="btn-primary text-sm px-5 py-2">
              Get Started
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-2">
          <Link to="/" className="block px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/rent-tools" className="block px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>Tools</Link>
          <Link to="/workers" className="block px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>Workers</Link>
          <Link to="/login" className="block px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/dashboard" className="block btn-primary text-center text-sm" onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}
