import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Star 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src="/ITA-logo.png" 
                alt="ITA Air Conditioning & Heating" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Professional HVAC services for your home and business. 
              Trusted by customers for reliable, efficient, and affordable heating and cooling solutions.
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-300">4.9/5 (200+ reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#hero" className="text-gray-300 hover:text-hvac-blue-light transition-colors" onClick={(e) => { e.preventDefault(); document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-hvac-blue-light transition-colors" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}>Services</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-hvac-blue-light transition-colors" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}>About Us</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-hvac-blue-light transition-colors" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">AC Installation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">AC Repair</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">Heating Systems</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">Maintenance</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">Indoor Air Quality</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hvac-blue-light transition-colors">Commercial HVAC</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-hvac-blue-light" />
                <div>
                  <p className="font-medium">514-733-0527</p>
                  <p className="text-sm text-gray-300">24/7 Emergency Service</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-hvac-blue-light" />
                <div>
                  <p className="font-medium">yoavhvac@gmail.com</p>
                  <p className="text-sm text-gray-300">Free estimates</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-hvac-blue-light" />
                <div>
                  <p className="font-medium">3265 Bd Pitfield</p>
                  <p className="text-sm text-gray-300">Saint-Laurent, QC H4S 1H3</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-sm text-gray-300">
                © {new Date().getFullYear()} ITA Air Conditioning & Heating. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;