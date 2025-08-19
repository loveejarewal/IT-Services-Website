import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MetricsDashboard from './components/MetricsDashboard';
import ServicesPreview from './components/ServicesPreview';
import CaseStudyCarousel from './components/CaseStudyCarousel';
import InnovationLabPreview from './components/InnovationLabPreview';
import TrustIndicators from './components/TrustIndicators';
import CTASection from './components/CTASection';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <MetricsDashboard />
        <ServicesPreview />
        <CaseStudyCarousel />
        <InnovationLabPreview />
        <TrustIndicators />
        <CTASection />
      </main>
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container-brand">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Technolexer</h3>
                  <p className="text-sm text-background/70">Innovations</p>
                </div>
              </div>
              <p className="text-background/80 text-sm leading-relaxed">
                Transforming businesses through intelligent technology integration and strategic innovation.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li><a href="/services-overview" className="hover:text-background transition-colors">Digital Transformation</a></li>
                <li><a href="/services-overview" className="hover:text-background transition-colors">Custom Development</a></li>
                <li><a href="/services-overview" className="hover:text-background transition-colors">Cloud Migration</a></li>
                <li><a href="/services-overview" className="hover:text-background transition-colors">AI/ML Implementation</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-background/80">
                <li><a href="/about-us" className="hover:text-background transition-colors">About Us</a></li>
                <li><a href="/about-us" className="hover:text-background transition-colors">Our Team</a></li>
                <li><a href="/contact-consultation" className="hover:text-background transition-colors">Careers</a></li>
                <li><a href="/contact-consultation" className="hover:text-background transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Get in Touch</h4>
              <div className="space-y-2 text-sm text-background/80">
                <p>+91-9478731680</p>
                <p>technolexer@gmail.com</p>
                <p>Jalandhar Punjab, India</p>
                <p className="text-background/60">Hours: 9 AM IST to 6 PM IST</p>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/60">
            <p>&copy; {new Date()?.getFullYear()} Technolexer Innovations. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;