// app/page.jsx
import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/Hero';
import AboutSection from './components/sections/About';
import ProjectsSection from './components/sections/Projects';
import ContactSection from './components/sections/Contacts';


const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans antialiased">
   

      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>

  );
};

export default Home;