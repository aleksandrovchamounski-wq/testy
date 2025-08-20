import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  Shield, 
  Zap, 
  Users,
  Award,
  CheckCircle,
  Snowflake,
  Flame,
  Settings,
  ThermometerSun,
  Wind,
  Wrench
} from 'lucide-react';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import heroImage from '@/assets/hero-hvac.jpg';
import serviceACInstall from '@/assets/service-ac-install.jpg';
import serviceACRepair from '@/assets/service-ac-repair.jpg';
import serviceHeatingSystems from '@/assets/service-heating-systems.jpg';
import serviceMaintenancePro from '@/assets/service-maintenance-pro.jpg';
import serviceIndoorAir from '@/assets/service-indoor-air.jpg';
import serviceCommercial from '@/assets/service-commercial.jpg';

import itaImage1 from '@/assets/ita-image1.png';

const Home = () => {
  const [animateElements, setAnimateElements] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimateElements(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: "Sarah Larrisson",
      role: "Homeowner",
      content: "Exceptional service! They fixed our AC unit quickly and professionally. Highly recommend ITA for any HVAC needs.",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      role: "Business Owner",
      content: "ITA installed our new heating system with minimal disruption to our business. Professional team and great results!",
      rating: 5
    },
    {
      name: "Emily Chen",
      role: "Property Manager",
      content: "We've been using ITA for all our properties. Their maintenance service is reliable and cost-effective.",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Homeowner",
      content: "Quick response time and fair pricing. The technician was knowledgeable and explained everything clearly.",
      rating: 5
    },
    {
      name: "Lisa Martinez",
      role: "Restaurant Owner",
      content: "ITA keeps our restaurant comfortable year-round. Their commercial HVAC expertise is unmatched.",
      rating: 5
    },
    {
      name: "John Wilson",
      role: "Facility Manager",
      content: "Outstanding emergency service! They had our office heating back up in no time during the coldest day.",
      rating: 5
    },
    {
      name: "Maria Gonzalez",
      role: "Homeowner",
      content: "Professional installation of our new heat pump. The team was clean, efficient, and very knowledgeable.",
      rating: 5
    },
    {
      name: "Robert Kim",
      role: "Office Manager",
      content: "Their preventive maintenance program has saved us thousands. No unexpected breakdowns in 2 years!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <motion.h1 
            className="text-3xl md:text-5xl lg:text-7xl xl:text-8xl font-bold mb-6 text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Air Conditioning<br />& Heating
          </motion.h1>
          <motion.p 
            className="text-2xl md:text-3xl lg:text-4xl mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Professional heating, cooling, and ventilation solutions for your comfort
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <a 
              href="tel:514-733-0527"
              className="animated-button bg-white"
            >
              <svg className="arr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
              </svg>
              <span className="text">Call 514-733-0527</span>
              <span className="circle"></span>
              <svg className="arr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
              </svg>
            </a>
            <button 
              className="animated-button-hovered"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <svg className="arr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
              </svg>
              <span className="text">Get Free Estimate</span>
              <span className="circle"></span>
              <svg className="arr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div 
            id="services-header" 
            data-animate 
            className={`text-center mb-16 transition-all duration-700 ${
              animateElements.has('services-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive HVAC solutions for residential and commercial properties
            </p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {[
                {
                  title: "AC Installation",
                  image: serviceACInstall,
                  icon: <Snowflake className="w-8 h-8" />,
                  description: "Professional installation services for residential and commercial properties.",
                  features: ["New System Installation", "System Sizing", "Energy Efficiency"]
                },
                {
                  title: "AC Repair",
                  image: serviceACRepair,
                  icon: <Wrench className="w-8 h-8" />,
                  description: "Fast and reliable air conditioning repair services to restore your comfort quickly.",
                  features: ["Emergency Repairs", "Diagnostic Service", "Parts Replacement", "24/7 Availability"]
                },
                {
                  title: "Heating Systems",
                  image: serviceHeatingSystems,
                  icon: <Flame className="w-8 h-8" />,
                  description: "Complete heating solutions including furnaces, heat pumps, and boiler services.",
                  features: ["Furnace Service", "Heat Pumps", "Boiler Repair"]
                },
                {
                  title: "Maintenance",
                  image: serviceMaintenancePro,
                  icon: <Settings className="w-8 h-8" />,
                  description: "Regular maintenance services to keep your HVAC system running at peak performance.",
                  features: ["Preventive Care", "System Tune-ups", "Filter Replacement", "Performance Optimization"]
                },
                {
                  title: "Indoor Air Quality",
                  image: serviceIndoorAir,
                  icon: <Wind className="w-8 h-8" />,
                  description: "Improve your home's air quality with our comprehensive indoor air solutions.",
                  features: ["Air Purification", "Humidity Control", "Duct Cleaning"]
                },
                {
                  title: "Commercial HVAC",
                  image: serviceCommercial,
                  icon: <ThermometerSun className="w-8 h-8" />,
                  description: "Specialized commercial HVAC services for businesses and large-scale properties.",
                  features: ["Commercial Installation", "Building Automation", "Energy Management", "Maintenance Plans"]
                }
              ].map((service, index) => (
                <CarouselItem key={service.title} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card 
                    className={`group hover:shadow-xl transition-all duration-700 hover-scale h-[420px] ${
                      index % 2 === 1 ? 'transform translate-y-4' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden h-48">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4 bg-blue-600 text-white p-3 rounded-full">
                        {service.icon}
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-4 flex-1">{service.description}</p>
                      <div className="space-y-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-white border-gray-200 hover:bg-gray-50" />
            <CarouselNext className="hidden md:flex -right-12 bg-white border-gray-200 hover:bg-gray-50" />
          </Carousel>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div 
              id="about-content" 
              data-animate 
              className={`transition-all duration-700 ${
                animateElements.has('about-content') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose ITA HVAC?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                With over 40 years of experience, we're Montreal's trusted HVAC experts, 
                committed to providing reliable, energy-efficient solutions for your comfort.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {[
                  { icon: <Shield className="w-6 h-6" />, title: "Licensed & Insured", desc: "Fully certified professionals" },
                  { icon: <Clock className="w-6 h-6" />, title: "24/7 Emergency", desc: "Available when you need us" },
                  { icon: <Award className="w-6 h-6" />, title: "Quality Guarantee", desc: "100% satisfaction promise" },
                  { icon: <Users className="w-6 h-6" />, title: "Expert Technicians", desc: "Skilled and experienced team" }
                ].map((feature, index) => (
                  <div key={feature.title} className="flex items-start space-x-3">
                    <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                className="animated-button"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <svg className="arr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
                </svg>
                <span className="text">Get Your Free Quote</span>
                <span className="circle"></span>
                <svg className="arr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"/>
                </svg>
              </button>
            </div>

            <div 
              id="about-stats" 
              data-animate 
              className={`transition-all duration-700 ${
                animateElements.has('about-stats') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              <div className="grid grid-cols-2 gap-6">
              {[
                { number: "1000+", label: "Happy Customers", img: "/customers.jpg" },
                { number: "40+", label: "Years Experience", img: "/experience.jpg" },
                { number: "24/7", label: "Emergency Service", img: "/emergency.jpg" },
                { number: "100%", label: "Satisfaction Rate", img: "/satisfaction.jpg" }
              ].map((stat) => (
                <Card 
                  key={stat.label} 
                  className="relative text-center p-6 hover:shadow-lg transition-shadow overflow-hidden"
                >
                  {/* Background image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center" 
                    style={{ backgroundImage: `url(${stat.img})` }}
                  ></div>
              
                  {/* White overlay (keeps text visible) */}
                  <div className="absolute inset-0 bg-white/80"></div>
              
                  {/* Content */}
                  <div className="relative">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                    <div className="text-gray-700">{stat.label}</div>
                  </div>
                </Card>
              ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 overflow-hidden relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/ita-image1.png)' }}
        >
          <div className="absolute inset-0 bg-blue-900/90"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div 
            id="testimonials-header" 
            data-animate 
            className={`text-center mb-16 transition-all duration-700 ${
              animateElements.has('testimonials-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Customers Say</h2>
            <p className="text-xl text-gray-200">Real reviews from satisfied customers</p>
          </div>

          <div className="relative">
            <div className="flex animate-scroll-right space-x-6">
              {/* Duplicate testimonials for continuous scroll */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <Card key={index} className="flex-shrink-0 w-80 bg-white shadow-lg relative">
                  <CardContent className="p-6">
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="text-xs">
                        Google Review
                      </Badge>
                    </div>
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic pr-8">"{testimonial.content}"</p>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
          <div 
            id="contact-header" 
            data-animate 
            className={`text-center mb-16 transition-all duration-700 ${
              animateElements.has('contact-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Get In Touch</h2>
            <p className="text-xl text-black max-w-3xl mx-auto">
              Ready to improve your indoor comfort? Contact us for a free consultation and estimate.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div 
              id="contact-info" 
              data-animate 
              className={`transition-all duration-700 ${
                animateElements.has('contact-info') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              
              
              <div className="space-y-6 max-w-sm mx-auto">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-4 rounded-full shadow-lg">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-black">Phone</div>
                    <a href="tel:+15147330527" className="text-black hover:text-blue-600 transition-colors text-lg">
                      514-733-0527
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-4 rounded-full shadow-lg">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-black">Email</div>
                    <a href="mailto:yoavhvac@gmail.com" className="text-black hover:text-blue-600 transition-colors text-lg">
                      yoavhvac@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-4 rounded-full shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-black">Service Area</div>
                    <div className="text-black text-lg">Greater Montreal Area</div>
                  </div>
                </div>

              </div>
            </div>

            <div 
              id="contact-actions" 
              data-animate 
              className={`transition-all duration-700 ${
                animateElements.has('contact-actions') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
                <div className="space-y-6 text-center">
                
                
                <div className="space-y-4 flex flex-col items-center max-w-md mx-auto">
                  <Button 
                    asChild
                    variant="secondary"
                    size="lg"
                    className="w-full bg-white text-blue-900 hover:bg-gray-100 flex items-center gap-2 text-lg font-semibold"
                  >
                    <a href="tel:514-733-0527">
                      <Phone className="w-5 h-5" />
                      Call Now: 514-733-0527
                    </a>
                  </Button>
                  
                  <Button 
                    asChild
                    size="lg"
                    className="w-full bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 text-lg font-semibold"
                  >
                    <a href="mailto:yoavhvac@gmail.com">
                      <Mail className="w-5 h-5" />
                      Send Email
                    </a>
                  </Button>
                </div>
                
                <div className="flex items-center space-x-4 justify-start">
                  <div className="bg-blue-600 p-4 rounded-full shadow-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-lg text-black">Hours</div>
                    <div className="text-black text-lg">24/7 Emergency Service - Mon-Fri: 8AM-6PM</div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
