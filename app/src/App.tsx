import { useEffect } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Philosophy from './sections/Philosophy';
import Chef from './sections/Chef';
import Experience from './sections/Experience';
import Menu from './sections/Menu';
import Reservation from './sections/Reservation';
import Testimonials from './sections/Testimonials';
import Footer from './sections/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for Safari
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-ink-black text-rice-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Philosophy Section */}
        <Philosophy />
        
        {/* Chef Section */}
        <Chef />
        
        {/* Experience Section */}
        <Experience />
        
        {/* Menu Section */}
        <Menu />
        
        {/* Reservation Section */}
        <Reservation />
        
        {/* Testimonials Section */}
        <Testimonials />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
