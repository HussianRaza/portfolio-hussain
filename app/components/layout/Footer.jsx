// components/layout/Footer.jsx
import React from 'react';
import MockIcon from '../ui/MockIcon';

/**
 * Global site footer with social links and copyright.
 */
const Footer = () => (
  <footer className="bg-gray-900 border-t border-gray-800 py-8">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="flex justify-center space-x-6 mb-4">
        {/* Replace with actual social links */}
        <a href="https://github.com/HussianRaza" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition duration-200 p-2 rounded-full border border-gray-700 hover:border-cyan-400">
          <MockIcon name="Github" className="w-6 h-6" />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition duration-200 p-2 rounded-full border border-gray-700 hover:border-cyan-400">
          <MockIcon name="Linkedin" className="w-6 h-6" />
        </a>
        <a href="mailto:razahussain876@gmail.com" className="text-gray-400 hover:text-cyan-400 transition duration-200 p-2 rounded-full border border-gray-700 hover:border-cyan-400">
          <MockIcon name="Mail" className="w-6 h-6" />
        </a>
      </div>
      <p className="text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Hussain. Built with Next.js and Tailwind CSS.
      </p>
    </div>
  </footer>
);

export default Footer;