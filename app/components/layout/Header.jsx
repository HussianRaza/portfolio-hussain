// components/layout/Header.jsx
"use client"
import React from 'react';
import { NAV_ITEMS } from '@/app/data/portfolioData';

/**
 * Fixed top navigation bar.
 */
const Header = () => (
  <header className="fixed top-0 left-0 w-full z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 shadow-lg">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <a href="#home" className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition duration-300 rounded-lg p-1">
          Hussain.dev
        </a>
        <nav className="hidden md:flex space-x-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-cyan-400 px-3 py-2 text-sm font-medium transition duration-200 rounded-md"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Navigation Dropdown */}
        <div className="md:hidden">
          <select
            onChange={(e) => window.location.href = e.target.value}
            className="bg-gray-800 text-gray-300 border border-gray-700 rounded-lg p-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
          >
            {NAV_ITEMS.map((item) => (
              <option key={item.name} value={item.href}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  </header>
);

export default Header;