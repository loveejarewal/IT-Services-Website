import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const contactMethods = [
    {
      id: 'executive',
      title: 'Executive Consultation',
      description: 'Strategic discussions with C-suite executives about digital transformation initiatives and technology roadmaps.',
      icon: 'Users',
      color: 'from-primary to-secondary',
      features: [
        'Strategic technology planning',
        'Digital transformation roadmaps',
        'Executive-level presentations',
        'ROI analysis and business cases'
      ],
      cta: 'Schedule Executive Meeting',
      responseTime: '24 hours'
    },
    {
      id: 'technical',
      title: 'Technical Evaluation',
      description: 'In-depth technical discussions with our engineering team about implementation details and architecture.',
      icon: 'Code',
      color: 'from-secondary to-accent',
      features: [
        'Technical architecture review',
        'Implementation feasibility',
        'Integration assessments',
        'Security and compliance'
      ],
      cta: 'Book Technical Review',
      responseTime: '12 hours'
    },
    {
      id: 'procurement',
      title: 'Procurement Inquiry',
      description: 'Streamlined process for procurement teams to evaluate services, pricing, and vendor qualifications.',
      icon: 'FileText',
      color: 'from-accent to-conversion-accent',
      features: [
        'Service specifications',
        'Pricing frameworks',
        'Vendor qualifications',
        'Proposal development'
      ],
      cta: 'Request Proposal',
      responseTime: '6 hours'
    }
  ];

  const quickContact = [
    {
      method: 'Phone',
      value: '+91-9478731680',
      icon: 'Phone',
      description: 'Direct line for urgent inquiries',
      available: '9 AM - 6 PM EST'
    },
    {
      method: 'Email',
      value: 'technolexer@gmail.com',
      icon: 'Mail',
      description: 'General inquiries and information',
      available: '24/7 monitoring'
    },
    {
      method: 'Live Chat',
      value: 'Start Chat',
      icon: 'MessageCircle',
      description: 'Instant support during business hours',
      available: '9 AM - 6 PM EST'
    },
    {
      method: 'Video Call',
      value: 'Schedule Call',
      icon: 'Video',
      description: 'Face-to-face consultations',
      available: 'By appointment'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Contact Pathways */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Choose Your Engagement Path
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We've designed specialized consultation pathways to match your role and requirements, ensuring you connect with the right expertise from the start.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {contactMethods?.map((method) => (
            <div
              key={method?.id}
              className="card-brand p-8 hover-lift group"
            >
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${method?.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={method?.icon} size={32} color="white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {method?.title}
                </h3>
                <p className="text-muted-foreground">
                  {method?.description}
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {method?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  {method?.cta}
                </Button>
                
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Clock" size={14} />
                  <span>Response within {method?.responseTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Contact Options */}
      <div className="bg-muted/30 rounded-2xl p-8 lg:p-10">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Quick Contact Options
          </h3>
          <p className="text-muted-foreground">
            Need immediate assistance? Choose from our direct contact methods
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickContact?.map((contact, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 text-center hover-lift group cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Icon name={contact?.icon} size={24} className="text-primary group-hover:text-white" />
              </div>
              
              <h4 className="font-semibold text-foreground mb-2">
                {contact?.method}
              </h4>
              
              <p className="text-primary font-medium mb-2">
                {contact?.value}
              </p>
              
              <p className="text-sm text-muted-foreground mb-2">
                {contact?.description}
              </p>
              
              <div className="flex items-center justify-center space-x-1 text-xs text-muted-foreground">
                <Icon name="Clock" size={12} />
                <span>{contact?.available}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactMethods;