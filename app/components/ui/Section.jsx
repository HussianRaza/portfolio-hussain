// components/ui/Section.jsx
import React from 'react';

/**
 * Reusable wrapper component for all page sections.
 * Provides consistent padding, background, and title styling.
 */
const Section = ({ id, title, children }) => (
  <section id={id} className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 bg-gray-900 border-b border-gray-800">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {title && (
        <h2 className="text-4xl font-extrabold text-white mb-12 relative pb-4 text-center">
          {title}
          {/* Cyan accent line under title */}
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 w-20 bg-cyan-400 rounded-full"></span>
        </h2>
      )}
      {children}
    </div>
  </section>
);

export default Section;