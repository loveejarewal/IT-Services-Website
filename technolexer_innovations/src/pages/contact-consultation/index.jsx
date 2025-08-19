import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ConsultationBooking from './components/ConsultationBooking';
import ContactMethods from './components/ContactMethods';
import OfficeLocations from './components/OfficeLocations';
import NeedsAssessment from './components/NeedsAssessment';
import PartnershipInquiry from './components/PartnershipInquiry';

const ContactConsultation = () => {
  const [activeTab, setActiveTab] = useState('consultation');

  const tabs = [
    {
      id: 'consultation',
      label: 'Book Consultation',
      icon: 'Calendar',
      description: 'Schedule a strategic consultation'
    },
    {
      id: 'contact',
      label: 'Contact Methods',
      icon: 'MessageSquare',
      description: 'Multiple ways to reach us'
    },
    {
      id: 'assessment',
      label: 'Needs Assessment',
      icon: 'Target',
      description: 'Evaluate your digital maturity'
    },
    {
      id: 'locations',
      label: 'Our Locations',
      icon: 'MapPin',
      description: 'Global office presence'
    },
    {
      id: 'partnership',
      label: 'Partnerships',
      icon: 'Users',
      description: 'Collaboration opportunities'
    }
  ];

  const trustIndicators = [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'SOC 2 Type II certified with enterprise-grade security protocols'
    },
    {
      icon: 'Award',
      title: 'Industry Recognition',
      description: 'Microsoft Gold Partner, AWS Advanced Consulting Partner'
    },
    {
      icon: 'Clock',
      title: 'Proven Track Record',
      description: '500+ successful projects delivered across 50+ industries'
    },
    {
      icon: 'Users',
      title: 'Expert Team',
      description: '200+ certified professionals with deep domain expertise'
    }
  ];

  const responseCommitments = [
    {
      type: 'Executive Consultation',
      responseTime: '24 hours',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      type: 'Technical Evaluation',
      responseTime: '12 hours',
      icon: 'Code',
      color: 'text-secondary'
    },
    {
      type: 'Procurement Inquiry',
      responseTime: '6 hours',
      icon: 'FileText',
      color: 'text-accent'
    },
    {
      type: 'General Inquiries',
      responseTime: '4 hours',
      icon: 'MessageCircle',
      color: 'text-success'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'consultation':
        return <ConsultationBooking />;
      case 'contact':
        return <ContactMethods />;
      case 'assessment':
        return <NeedsAssessment />;
      case 'locations':
        return <OfficeLocations />;
      case 'partnership':
        return <PartnershipInquiry />;
      default:
        return <ConsultationBooking />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="container-brand">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl mb-8 animate-scale-in">
              <Icon name="MessageSquare" size={40} color="white" />
            </div>
            
            <h1 className="text-brand-headline mb-6 animate-fade-in">
              Let's Transform Your
              <span className="text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text"> Digital Future</span>
            </h1>
            
            <p className="text-brand-body mb-8 animate-slide-up">
              Connect with our technology experts through multiple engagement pathways designed to match your specific needs. From strategic consultations to technical evaluations, we're here to guide your digital transformation journey.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up">
              <Button
                variant="default"
                className="btn-conversion text-lg px-8 py-4"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                onClick={() => setActiveTab('consultation')}
              >
                Schedule Consultation
              </Button>
              
              <Button
                variant="outline"
                className="text-lg px-8 py-4 hover:bg-primary hover:text-primary-foreground"
                iconName="Phone"
                iconPosition="left"
                iconSize={20}
                onClick={() => setActiveTab('contact')}
              >
                Contact Us Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Trust Indicators */}
      <section className="py-16 bg-card">
        <div className="container-brand">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-muted-foreground">
              Enterprise-grade security, proven expertise, and industry recognition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustIndicators?.map((indicator, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-background hover-lift group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon name={indicator?.icon} size={24} className="text-primary group-hover:text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {indicator?.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {indicator?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Response Time Commitments */}
      <section className="py-16 bg-muted/30">
        <div className="container-brand">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Our Response Commitments
            </h2>
            <p className="text-muted-foreground">
              Clear expectations for every type of inquiry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {responseCommitments?.map((commitment, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center hover-lift"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${commitment?.color} bg-current/10`}>
                  <Icon name={commitment?.icon} size={24} className={commitment?.color} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {commitment?.type}
                </h3>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">
                    {commitment?.responseTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Navigation Tabs */}
      <section className="py-8 bg-background border-b border-border sticky top-16 z-40">
        <div className="container-brand">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground shadow-brand'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon 
                  name={tab?.icon} 
                  size={18} 
                  className={activeTab === tab?.id ? 'text-primary-foreground' : ''} 
                />
                <span className="hidden sm:inline">{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* Tab Content */}
      <section className="py-16">
        <div className="container-brand">
          {renderTabContent()}
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-secondary">
        <div className="container-brand text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Join the Digital Transformation Revolution?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join hundreds of organizations that have accelerated their growth through strategic technology partnerships with Technolexer Innovations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                onClick={() => setActiveTab('consultation')}
              >
                Book Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container-brand">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Icon name="Zap" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Technolexer</h3>
                  <p className="text-sm text-background/70">Innovations</p>
                </div>
              </div>
              <p className="text-background/70 mb-4">
                Transforming businesses through strategic technology innovation and expert implementation.
              </p>
              <div className="flex space-x-4">
                {['Linkedin', 'Twitter', 'Github', 'Mail']?.map((social) => (
                  <button
                    key={social}
                    className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300"
                  >
                    <Icon name={social} size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { name: 'Services', href: '/services-overview' },
                  { name: 'About Us', href: '/about-us' },
                  { name: 'Case Studies', href: '#' },
                  { name: 'Insights', href: '#' }
                ]?.map((link) => (
                  <a
                    key={link?.name}
                    href={link?.href}
                    className="block text-background/70 hover:text-background transition-colors duration-300"
                  >
                    {link?.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={16} className="text-primary" />
                  <span className="text-background/70">+91-9478731680</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={16} className="text-primary" />
                  <span className="text-background/70">technolexer@gmail.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="MapPin" size={16} className="text-primary mt-1" />
                  <span className="text-background/70">
                    Jalandhar Punjab<br />
                    India
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-background/70">Hours: 9 AM IST to 6 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center">
            <p className="text-background/70">
              © {new Date()?.getFullYear()} Technolexer Innovations. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactConsultation;