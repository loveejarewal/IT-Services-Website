import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServicesPreview = () => {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      id: 'digital-transformation',
      title: 'Digital Transformation Consulting',
      description: 'Strategic roadmaps for complete organizational digital evolution',
      icon: 'Zap',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      capabilities: [
        'Digital Strategy Development',
        'Technology Assessment & Planning',
        'Change Management',
        'ROI Optimization'
      ],
      demo: 'Interactive transformation roadmap builder with milestone tracking and impact visualization'
    },
    {
      id: 'custom-development',
      title: 'Custom Software Development',
      description: 'Tailored applications that perfectly align with your business processes',
      icon: 'Code',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      capabilities: [
        'Full-Stack Development',
        'API Integration',
        'Database Design',
        'Performance Optimization'
      ],
      demo: 'Live code editor with real-time collaboration and deployment pipeline visualization'
    },
    {
      id: 'cloud-migration',
      title: 'Cloud Migration & Infrastructure',
      description: 'Seamless transition to scalable, secure cloud environments',
      icon: 'Cloud',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      capabilities: [
        'Multi-Cloud Strategy',
        'Infrastructure as Code',
        'Cost Optimization',
        'Security Compliance'
      ],
      demo: 'Interactive cloud architecture designer with cost calculator and security assessment'
    },
    {
      id: 'ai-implementation',
      title: 'AI/ML Implementation',
      description: 'Intelligent automation and data-driven decision making systems',
      icon: 'Brain',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      capabilities: [
        'Machine Learning Models',
        'Natural Language Processing',
        'Computer Vision',
        'Predictive Analytics'
      ],
      demo: 'AI model playground with real-time training visualization and performance metrics'
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Solutions',
      description: 'Comprehensive protection for your digital assets and operations',
      icon: 'Shield',
      color: 'text-success',
      bgColor: 'bg-success/10',
      capabilities: [
        'Security Assessment',
        'Threat Detection',
        'Compliance Management',
        'Incident Response'
      ],
      demo: 'Security dashboard with real-time threat monitoring and vulnerability assessment'
    }
  ];

  const handleServiceExpand = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const handleExploreAllServices = () => {
    window.location.href = '/services-overview';
  };

  return (
    <section className="py-20 bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <h2 className="text-brand-subheadline mb-6">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-brand-body max-w-3xl mx-auto mb-8">
            From strategic consulting to implementation, we provide end-to-end technology services that transform your business operations and drive sustainable growth.
          </p>
          
          <Button
            variant="outline"
            onClick={handleExploreAllServices}
            iconName="ArrowRight"
            iconPosition="right"
            className="hover-lift"
          >
            View All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services?.map((service, index) => (
            <div
              key={service?.id}
              className={`card-brand-interactive p-6 transition-all duration-500 animate-fade-in ${
                expandedService === service?.id ? 'lg:col-span-2 xl:col-span-2' : ''
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => handleServiceExpand(service?.id)}
            >
              <div className="space-y-4">
                {/* Service Header */}
                <div className="flex items-start justify-between">
                  <div className={`inline-flex items-center justify-center w-12 h-12 ${service?.bgColor} rounded-xl`}>
                    <Icon name={service?.icon} size={24} className={service?.color} />
                  </div>
                  
                  <Icon 
                    name={expandedService === service?.id ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-muted-foreground transition-transform duration-300" 
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service?.title}
                  </h3>
                  <p className="text-brand-caption">
                    {service?.description}
                  </p>
                </div>

                {/* Expanded Content */}
                <div className={`transition-all duration-500 overflow-hidden ${
                  expandedService === service?.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="pt-4 border-t border-border space-y-4">
                    {/* Capabilities */}
                    <div>
                      <h4 className="font-medium text-foreground mb-3">Key Capabilities:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service?.capabilities?.map((capability, capIndex) => (
                          <div key={capIndex} className="flex items-center space-x-2">
                            <Icon name="Check" size={16} className="text-success" />
                            <span className="text-sm text-muted-foreground">{capability}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Demo Description */}
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-medium text-foreground mb-2 flex items-center">
                        <Icon name="Play" size={16} className="mr-2 text-primary" />
                        Interactive Demo:
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {service?.demo}
                      </p>
                    </div>

                    {/* CTA */}
                    <Button
                      variant="default"
                      size="sm"
                      className="w-full btn-brand-primary"
                      iconName="ExternalLink"
                      iconPosition="right"
                      onClick={(e) => {
                        e?.stopPropagation();
                        handleExploreAllServices();
                      }}
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;