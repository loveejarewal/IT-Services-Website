import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import CompanyStory from './components/CompanyStory';
import InnovationMethodology from './components/InnovationMethodology';
import CompanyValues from './components/CompanyValues';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 lg:pt-20">
        <HeroSection />
        <CompanyStory />
        <InnovationMethodology />
        <CompanyValues />
      </main>
      {/* Footer */}
      <footer className="bg-brand-navy text-white py-16">
        <div className="container-brand">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Technolexer Innovations</h3>
                  <p className="text-white/80 text-sm">Strategic Technology Partners</p>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed mb-6 max-w-md">
                Bridging innovation and enterprise trust through strategic technology solutions that drive measurable business transformation.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <span className="text-white text-sm font-semibold">Li</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <span className="text-white text-sm font-semibold">Tw</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <span className="text-white text-sm font-semibold">Fb</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="/about-us" className="hover:text-white transition-colors duration-300">About Us</a></li>
                <li><a href="/services-overview" className="hover:text-white transition-colors duration-300">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">News</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>Jalandhar Punjab</li>
                <li>India</li>
                <li>+91-9478731680</li>
                <li>technolexer@gmail.com</li>
                <li className="text-white/60">Hours: 9 AM IST to 6 PM IST</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              © {new Date()?.getFullYear()} Technolexer Innovations. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;