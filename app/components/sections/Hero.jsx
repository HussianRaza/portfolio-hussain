// components/sections/Hero.jsx
import React from 'react';
import Section from '../ui/Section';

/**
 * The main Hero/Introduction section of the portfolio.
 */
const HeroSection = () => (
  <Section id="home" title={null}>
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] text-center">
      <p className="text-xl text-cyan-400 font-semibold mb-4 animate-fadeInUp delay-100">
        Hi, my name is
      </p>
      <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-4 leading-tight">
        Hussain.
      </h1>
      <h2 className="text-3xl sm:text-4xl text-gray-400 font-medium mb-8">
        I build things for the web.
      </h2>
      <p className="max-w-xl text-lg text-gray-400 mb-12">
        I'm a full-stack developer specializing in creating responsive,
        high-performance web applications using modern JavaScript frameworks like React and Next.js.
      </p>
      <a
        href="#projects"
        className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50"
      >
        View My Work
      </a>
    </div>
  </Section>
);

export default HeroSection;