import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const HeroSection = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');

  const industries = [
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'finance', label: 'Financial Services' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'education', label: 'Education' },
    { value: 'government', label: 'Government & Public Sector' }
  ];

  const transformationGoals = [
    { value: 'digital-transformation', label: 'Complete Digital Transformation' },
    { value: 'cloud-migration', label: 'Cloud Migration & Modernization' },
    { value: 'ai-implementation', label: 'AI/ML Implementation' },
    { value: 'cybersecurity', label: 'Cybersecurity Enhancement' },
    { value: 'custom-development', label: 'Custom Software Development' },
    { value: 'process-automation', label: 'Process Automation' }
  ];

  const handleExploreServices = () => {
    window.location.href = '/services-overview';
  };

  const handleScheduleConsultation = () => {
    window.location.href = '/contact-consultation';
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="container-brand relative z-10 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Icon name="Zap" size={16} />
                <span>Trusted by 500+ Global Enterprises</span>
              </div>
              
              <h1 className="text-brand-headline">
                Technology Transformation That Drives{' '}
                <span className="text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                  Real Business Results
                </span>
              </h1>
              
              <p className="text-brand-body max-w-xl">
                Partner with Technolexer Innovations to reimagine your business possibilities through intelligent technology integration. We don't just implement technology—we transform organizations.
              </p>
            </div>

            {/* Interactive Service Explorer */}
            <div className="bg-card rounded-2xl p-6 shadow-brand border border-border space-y-4">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Discover Your Transformation Path
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Your Industry"
                  placeholder="Select industry"
                  options={industries}
                  value={selectedIndustry}
                  onChange={setSelectedIndustry}
                  searchable
                />
                
                <Select
                  label="Transformation Goal"
                  placeholder="Select goal"
                  options={transformationGoals}
                  value={selectedGoal}
                  onChange={setSelectedGoal}
                  searchable
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  variant="default"
                  onClick={handleExploreServices}
                  className="btn-brand-primary flex-1"
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  Explore Solutions
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleScheduleConsultation}
                  className="flex-1"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  Free Consultation
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Shield" size={16} className="text-success" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Award" size={16} className="text-accent" />
                <span>Industry Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Users" size={16} className="text-primary" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="relative animate-slide-up">
            <div className="relative">
              {/* Main Visual */}
              <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 shadow-brand-lg">
                <div className="bg-background/10 backdrop-blur-sm rounded-2xl p-6 space-y-6">
                  {/* Technology Stack Visualization */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { icon: 'Cloud', label: 'Cloud', color: 'text-blue-400' },
                      { icon: 'Brain', label: 'AI/ML', color: 'text-purple-400' },
                      { icon: 'Shield', label: 'Security', color: 'text-green-400' },
                      { icon: 'Database', label: 'Data', color: 'text-orange-400' },
                      { icon: 'Smartphone', label: 'Mobile', color: 'text-pink-400' },
                      { icon: 'Globe', label: 'Web', color: 'text-cyan-400' }
                    ]?.map((tech, index) => (
                      <div
                        key={tech?.label}
                        className="bg-background/20 backdrop-blur-sm rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <Icon name={tech?.icon} size={24} className={`${tech?.color} mx-auto mb-2`} />
                        <span className="text-xs text-white font-medium">{tech?.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Success Metrics */}
                  <div className="bg-background/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="text-center">
                        <div className="text-2xl font-bold">98%</div>
                        <div className="text-xs opacity-80">Success Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">500+</div>
                        <div className="text-xs opacity-80">Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">24/7</div>
                        <div className="text-xs opacity-80">Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-accent text-white p-3 rounded-xl shadow-lg animate-bounce">
                <Icon name="TrendingUp" size={20} />
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-success text-white p-3 rounded-xl shadow-lg animate-bounce delay-500">
                <Icon name="CheckCircle" size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;