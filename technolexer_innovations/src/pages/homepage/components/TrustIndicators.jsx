import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const technologyPartners = [
    {
      name: 'Microsoft',
      logo: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=120&h=60&fit=crop',
      partnership: 'Gold Partner',
      certifications: ['Azure Expert', 'Security Specialist']
    },
    {
      name: 'Amazon Web Services',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&h=60&fit=crop',
      partnership: 'Advanced Partner',
      certifications: ['Solutions Architect', 'DevOps Engineer']
    },
    {
      name: 'Google Cloud',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&h=60&fit=crop',
      partnership: 'Premier Partner',
      certifications: ['Cloud Architect', 'Data Engineer']
    },
    {
      name: 'Salesforce',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      partnership: 'Platinum Partner',
      certifications: ['Platform Developer', 'Administrator']
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      description: 'Information Security Management',
      icon: 'Shield',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'SOC 2 Type II',
      description: 'Security & Availability Controls',
      icon: 'Lock',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'GDPR Compliant',
      description: 'Data Protection Regulation',
      icon: 'UserCheck',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'HIPAA Certified',
      description: 'Healthcare Data Security',
      icon: 'Heart',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  const awards = [
    {
      title: 'Technology Excellence Award 2024',
      organization: 'Digital Innovation Council',
      category: 'Best Digital Transformation Partner',
      year: '2024',
      icon: 'Award'
    },
    {
      title: 'Customer Choice Award',
      organization: 'TechReview Magazine',
      category: 'Highest Client Satisfaction',
      year: '2024',
      icon: 'Star'
    },
    {
      title: 'Innovation Leader',
      organization: 'Cloud Computing Association',
      category: 'Best Cloud Migration Services',
      year: '2023',
      icon: 'Trophy'
    },
    {
      title: 'Security Excellence',
      organization: 'Cybersecurity Institute',
      category: 'Outstanding Security Implementation',
      year: '2023',
      icon: 'Shield'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-brand">
        <div className="text-center mb-16">
          <h2 className="text-brand-subheadline mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-brand-body max-w-2xl mx-auto">
            Our partnerships, certifications, and industry recognition demonstrate our commitment to excellence and security in every project we deliver.
          </p>
        </div>

        {/* Technology Partners */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">
            Technology Partners
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {technologyPartners?.map((partner, index) => (
              <div
                key={partner?.name}
                className="card-brand p-6 text-center hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4">
                  <img
                    src={partner?.logo}
                    alt={`${partner?.name} logo`}
                    className="w-20 h-10 mx-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">{partner?.name}</h4>
                  <p className="text-sm text-primary font-medium">{partner?.partnership}</p>
                  
                  <div className="space-y-1">
                    {partner?.certifications?.map((cert, certIndex) => (
                      <div key={certIndex} className="flex items-center justify-center space-x-1">
                        <Icon name="CheckCircle" size={12} className="text-success" />
                        <span className="text-xs text-muted-foreground">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">
            Industry Certifications
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div
                key={cert?.name}
                className="card-brand p-6 text-center hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${cert?.bgColor} rounded-2xl mb-4`}>
                  <Icon name={cert?.icon} size={28} className={cert?.color} />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">{cert?.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div>
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">
            Awards & Recognition
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards?.map((award, index) => (
              <div
                key={award?.title}
                className="card-brand p-6 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-xl">
                    <Icon name={award?.icon} size={24} className="text-accent" />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{award?.title}</h4>
                        <p className="text-sm text-muted-foreground">{award?.organization}</p>
                      </div>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {award?.year}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      {award?.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security & Compliance Statement */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-2xl p-8 shadow-brand max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-success/10 p-4 rounded-2xl">
                <Icon name="ShieldCheck" size={32} className="text-success" />
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Enterprise-Grade Security & Compliance
            </h3>
            
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We maintain the highest standards of security and compliance across all our services. Our comprehensive approach ensures your data and systems are protected with industry-leading security measures, regular audits, and continuous monitoring.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Lock" size={16} className="text-success" />
                <span>End-to-End Encryption</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Eye" size={16} className="text-success" />
                <span>24/7 Monitoring</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="FileCheck" size={16} className="text-success" />
                <span>Regular Audits</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Users" size={16} className="text-success" />
                <span>Access Controls</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;