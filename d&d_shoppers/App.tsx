import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoresSection from './components/StoresSection';
import HowItWorks from './components/HowItWorks';
import RequestForm from './components/RequestForm';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Initialize theme on mount
  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <div className="min-h-screen bg-aura-white dark:bg-aura-black font-sans text-aura-navy dark:text-aura-white transition-colors duration-500">
      <Navbar />
      <main>
        <Hero />
        <StoresSection />
        <HowItWorks />
        <RequestForm />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
};

export default App;