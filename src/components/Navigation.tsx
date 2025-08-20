import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import logoWhite from '/ITA-logo-white.png';
import logo from '/ITA-logo.png';
import ScrollToTop from './ScrollToTop';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '#hero' },
    { name: 'Services', path: '#services' },
    { name: 'About', path: '#about' },
    { name: 'Contact', path: '#contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              onClick={() => document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center z-10"
            >
              <img 
                src={isScrolled ? logo : logoWhite} 
                alt="ITA Air Conditioning & Heating" 
                className="h-14 w-auto transition-all duration-300"
              />
            </button>

            {/* Desktop Navigation - Absolutely centered */}
            <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="flex items-center space-x-8 lg:space-x-12">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.path}
                    className={`nav-link text-lg transition-colors duration-300 whitespace-nowrap ${
                      isScrolled
                        ? 'text-foreground hover:text-hvac-blue'
                        : 'text-white/90 hover:text-white'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(item.path)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info & CTA */}
            <div className="hidden lg:flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className={`w-5 h-5 ${isScrolled ? 'text-hvac-blue' : 'text-white'}`} />
                <span className={`text-lg font-medium ${isScrolled ? 'text-foreground' : 'text-white'}`}>
                  514-733-0527
                </span>
              </div>
              <button 
                className="gradient-button"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Free Quote</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-foreground' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-foreground' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border animate-slide-in-bottom">
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className="block py-2 font-medium transition-colors text-foreground hover:text-hvac-blue"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    document.querySelector(item.path)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-border">
                <div className="flex items-center space-x-2 mb-3">
                  <Phone className="w-4 h-4 text-hvac-blue" />
                  <span className="text-sm font-medium">514-733-0527</span>
                </div>
                <button 
                  className="gradient-button w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Free Quote</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <ScrollToTop />
    </>
  );
};

export default Navigation;