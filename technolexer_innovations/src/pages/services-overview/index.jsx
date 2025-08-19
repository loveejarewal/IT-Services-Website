import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ServiceCard from './components/ServiceCard';
import ServiceFilter from './components/ServiceFilter';
import ServiceComparison from './components/ServiceComparison';
import ROICalculator from './components/ROICalculator';
import ConsultationWidget from './components/ConsultationWidget';

const ServicesOverview = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [showComparison, setShowComparison] = useState(false);
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [showConsultation, setShowConsultation] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'digital-transformation',
      title: 'Digital Transformation Consulting',
      category: 'consulting',
      description: 'Strategic guidance to modernize your business processes, technology infrastructure, and organizational culture for the digital age.',
      icon: 'Zap',
      iconBg: 'bg-gradient-to-br from-primary to-secondary',
      isPopular: true,
      startingPrice: '$15,000',
      timeline: '3-6 months',
      features: [
        'Digital maturity assessment',
        'Technology roadmap development',
        'Change management strategy',
        'ROI optimization planning',
        'Implementation oversight'
      ],
      technologies: ['Azure', 'AWS', 'Salesforce', 'Microsoft 365', 'Power BI', 'Tableau']
    },
    {
      id: 'custom-development',
      title: 'Custom Software Development',
      category: 'development',
      description: 'Tailored software solutions built from the ground up to meet your specific business requirements and operational needs.',
      icon: 'Code',
      iconBg: 'bg-gradient-to-br from-secondary to-accent',
      isPopular: true,
      startingPrice: '$25,000',
      timeline: '4-8 months',
      features: [
        'Full-stack web applications',
        'Mobile app development',
        'API development & integration',
        'Database design & optimization',
        'Quality assurance & testing'
      ],
      technologies: ['React', 'Node.js', 'Python', 'Java', 'MongoDB', 'PostgreSQL']
    },
    {
      id: 'cloud-migration',
      title: 'Cloud Migration & Infrastructure',
      category: 'infrastructure',
      description: 'Seamless migration of your applications and data to cloud platforms with optimized architecture for scalability and cost-efficiency.',
      icon: 'Cloud',
      iconBg: 'bg-gradient-to-br from-trust-builder to-primary',
      isPopular: false,
      startingPrice: '$20,000',
      timeline: '2-4 months',
      features: [
        'Cloud readiness assessment',
        'Migration strategy & planning',
        'Infrastructure optimization',
        'Security & compliance setup',
        'Performance monitoring'
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform']
    },
    {
      id: 'ai-ml',
      title: 'AI/ML Implementation',
      category: 'ai-ml',
      description: 'Harness the power of artificial intelligence and machine learning to automate processes, gain insights, and drive innovation.',
      icon: 'Brain',
      iconBg: 'bg-gradient-to-br from-conversion-accent to-accent',
      isPopular: true,
      startingPrice: '$30,000',
      timeline: '6-12 months',
      features: [
        'AI strategy development',
        'Machine learning model training',
        'Natural language processing',
        'Computer vision solutions',
        'Predictive analytics'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'MLflow']
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Solutions',
      category: 'security',
      description: 'Comprehensive security solutions to protect your digital assets, ensure compliance, and maintain business continuity.',
      icon: 'Shield',
      iconBg: 'bg-gradient-to-br from-error to-warning',
      isPopular: false,
      startingPrice: '$12,000',
      timeline: '2-3 months',
      features: [
        'Security assessment & audit',
        'Threat detection & response',
        'Compliance management',
        'Employee security training',
        'Incident response planning'
      ],
      technologies: ['Splunk', 'CrowdStrike', 'Okta', 'Palo Alto', 'Microsoft Defender', 'Nessus']
    },
    {
      id: 'strategy',
      title: 'Technology Strategy & Planning',
      category: 'strategy',
      description: 'Strategic technology planning and governance to align IT initiatives with business objectives and maximize technology investments.',
      icon: 'Target',
      iconBg: 'bg-gradient-to-br from-brand-strategic to-brand-navy',
      isPopular: false,
      startingPrice: '$10,000',
      timeline: '1-2 months',
      features: [
        'Technology assessment',
        'Strategic roadmap creation',
        'Vendor evaluation & selection',
        'Budget planning & optimization',
        'Governance framework setup'
      ],
      technologies: ['ITIL', 'COBIT', 'Gartner', 'ServiceNow', 'Jira', 'Confluence']
    }
  ];

  const filteredServices = services?.filter(service => {
    const matchesFilter = activeFilter === 'all' || service?.category === activeFilter;
    const matchesSearch = service?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         service?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedServices = [...filteredServices]?.sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b?.isPopular - a?.isPopular;
      case 'price-low':
        return parseInt(a?.startingPrice?.replace(/[^0-9]/g, '')) - parseInt(b?.startingPrice?.replace(/[^0-9]/g, ''));
      case 'price-high':
        return parseInt(b?.startingPrice?.replace(/[^0-9]/g, '')) - parseInt(a?.startingPrice?.replace(/[^0-9]/g, ''));
      case 'timeline':
        return a?.timeline?.localeCompare(b?.timeline);
      default:
        return 0;
    }
  });

  const handleLearnMore = (service) => {
    setSelectedService(service);
    // In a real app, this would navigate to a detailed service page
    console.log('Learn more about:', service?.title);
  };

  const handleGetQuote = (service) => {
    setSelectedService(service);
    setShowConsultation(true);
  };

  const handleROICalculator = (service) => {
    setSelectedService(service);
    setShowROICalculator(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="container-brand">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-brand-headline mb-6">
              Comprehensive Technology Services
            </h1>
            <p className="text-brand-body mb-8">
              Transform your business with our expert technology consulting, custom development, 
              and strategic implementation services. From digital transformation to AI/ML solutions, 
              we deliver measurable results that drive growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="default"
                onClick={() => setShowConsultation(true)}
                className="btn-conversion"
                iconName="Calendar"
                iconPosition="left"
                iconSize={18}
              >
                Schedule Free Consultation
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowComparison(true)}
                iconName="BarChart3"
                iconPosition="left"
                iconSize={18}
              >
                Compare Services
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="section-brand">
        <div className="container-brand">
          {/* Service Filter */}
          <ServiceFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Services Grid */}
          <div className="grid-brand-3">
            {sortedServices?.map((service) => (
              <ServiceCard
                key={service?.id}
                service={service}
                onLearnMore={handleLearnMore}
                onGetQuote={handleGetQuote}
              />
            ))}
          </div>

          {/* No Results */}
          {sortedServices?.length === 0 && (
            <div className="text-center py-16">
              <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No services found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchTerm('');
                }}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className="section-brand bg-muted/30">
        <div className="container-brand">
          <div className="text-center mb-16">
            <h2 className="text-brand-subheadline mb-4">Why Choose Technolexer</h2>
            <p className="text-brand-body max-w-2xl mx-auto">
              Our proven methodology and expert team ensure successful project delivery 
              with measurable business impact.
            </p>
          </div>

          <div className="grid-brand-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Award" size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Proven Expertise</h3>
              <p className="text-muted-foreground">
                Over 500+ successful projects delivered across various industries and technologies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={32} className="text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Expert Team</h3>
              <p className="text-muted-foreground">
                Certified professionals with deep expertise in cutting-edge technologies and methodologies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="TrendingUp" size={32} className="text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Measurable Results</h3>
              <p className="text-muted-foreground">
                Average 35% efficiency improvement and 25% cost reduction for our clients.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={32} className="text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Reliable Support</h3>
              <p className="text-muted-foreground">
                24/7 support and maintenance with guaranteed SLA compliance and response times.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="section-brand">
        <div className="container-brand">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Get a free consultation and discover how our services can drive your success.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="secondary"
                onClick={() => setShowConsultation(true)}
                className="bg-white text-primary hover:bg-gray-100"
                iconName="MessageSquare"
                iconPosition="left"
                iconSize={18}
              >
                Start Free Consultation
              </Button>
              <Button
                variant="outline"
                onClick={() => handleROICalculator(services?.[0])}
                className="border-white text-white hover:bg-white/10"
                iconName="Calculator"
                iconPosition="left"
                iconSize={18}
              >
                Calculate ROI
              </Button>
            </div>
          </div>
        </div>
      </section>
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
      {/* Modals */}
      {showComparison && (
        <ServiceComparison
          services={services}
          onClose={() => setShowComparison(false)}
        />
      )}
      {showROICalculator && selectedService && (
        <ROICalculator
          service={selectedService}
          onClose={() => {
            setShowROICalculator(false);
            setSelectedService(null);
          }}
        />
      )}
      {showConsultation && (
        <ConsultationWidget
          selectedService={selectedService}
          onClose={() => {
            setShowConsultation(false);
            setSelectedService(null);
          }}
        />
      )}
    </div>
  );
};

export default ServicesOverview;