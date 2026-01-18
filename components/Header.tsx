
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#packages' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col">
          <a href="#home" className="text-2xl font-bold tracking-wider serif gold-gradient">
            Imran Mughal Weddings
          </a>
          <span className="text-[10px] tracking-[0.2em] text-amber-200/60 uppercase -mt-1">
            Capture. Emotion. Forever.
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-sm font-medium hover:text-amber-500 transition-colors duration-200 tracking-wide"
            >
              {item.label}
            </a>
          ))}
          <button 
            onClick={onContactClick}
            className="text-sm font-medium hover:text-amber-500 transition-colors duration-200 tracking-wide"
          >
            Contact Us
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a 
            href="https://wa.me/923117013491"
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-900/20"
          >
            <Phone size={16} />
            WhatsApp Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-black/95 border-t border-white/10 py-6 px-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          {menuItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-lg font-medium border-b border-white/5 pb-2"
            >
              {item.label}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              onContactClick();
            }}
            className="block text-lg font-medium border-b border-white/5 pb-2 w-full text-left"
          >
            Contact Us
          </button>
          <a 
            href="https://wa.me/923117013491"
            className="w-full bg-amber-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold"
          >
            <Phone size={20} />
            WhatsApp Us
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
