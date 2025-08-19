import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AwardsRecognition = () => {
  const awards = [
    {
      title: "Technology Innovation Excellence Award",
      organization: "Tech Industry Association",
      year: "2024",
      description: "Recognized for outstanding innovation in AI-driven digital transformation solutions.",
      icon: "Trophy",
      color: "bg-accent"
    },
    {
      title: "Best Digital Transformation Partner",
      organization: "Enterprise Technology Awards",
      year: "2023",
      description: "Awarded for exceptional client success and measurable business impact delivery.",
      icon: "Award",
      color: "bg-primary"
    },
    {
      title: "Cloud Excellence Partner of the Year",
      organization: "AWS Partner Network",
      year: "2023",
      description: "Top-tier recognition for cloud migration expertise and client satisfaction scores.",
      icon: "Cloud",
      color: "bg-secondary"
    },
    {
      title: "Cybersecurity Leadership Recognition",
      organization: "Information Security Alliance",
      year: "2022",
      description: "Honored for implementing robust security frameworks and zero-breach track record.",
      icon: "Shield",
      color: "bg-success"
    }
  ];

  const certifications = [
    {
      name: "AWS Advanced Consulting Partner",
      logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Highest tier AWS partnership with proven expertise across all AWS services."
    },
    {
      name: "Microsoft Gold Partner",
      logo: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Gold-level certification in Azure cloud services and enterprise solutions."
    },
    {
      name: "Google Cloud Premier Partner",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Premier partnership status with specialized expertise in AI/ML implementations."
    },
    {
      name: "ISO 27001 Certified",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "International standard certification for information security management systems."
    },
    {
      name: "SOC 2 Type II Compliant",
      logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Comprehensive security and availability controls audit compliance."
    },
    {
      name: "PCI DSS Certified",
      logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Payment card industry data security standard compliance certification."
    }
  ];

  const clientSatisfaction = [
    {
      metric: "Client Satisfaction Score",
      value: "98%",
      description: "Based on post-project surveys and long-term relationship assessments",
      icon: "Heart"
    },
    {
      metric: "Project Success Rate",
      value: "95%",
      description: "On-time, on-budget delivery with full scope completion",
      icon: "CheckCircle"
    },
    {
      metric: "Client Retention Rate",
      value: "92%",
      description: "Clients who engage for multiple projects and ongoing partnerships",
      icon: "Repeat"
    },
    {
      metric: "Net Promoter Score",
      value: "87",
      description: "Industry-leading NPS indicating strong client advocacy and referrals",
      icon: "TrendingUp"
    }
  ];

  return (
    <section className="section-brand bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Star" size={20} className="text-accent" />
            <span className="text-sm font-medium text-accent">Awards & Recognition</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            Industry Recognition & Client Trust
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Our commitment to excellence has been recognized by industry leaders, technology partners, and most importantly, our clients. These accolades reflect our dedication to delivering exceptional results and maintaining the highest standards of service.
          </p>
        </div>

        {/* Awards Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-12">Industry Awards & Honors</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {awards?.map((award, index) => (
              <div key={index} className="card-brand p-8 hover-lift group">
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 ${award?.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={award?.icon} size={28} color="white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {award?.title}
                      </h4>
                      <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full flex-shrink-0 ml-4">
                        {award?.year}
                      </span>
                    </div>
                    
                    <p className="text-sm font-medium text-primary mb-3">{award?.organization}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{award?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-12">Technology Partnerships & Certifications</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="card-brand p-6 text-center hover-lift group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl overflow-hidden bg-muted group-hover:bg-primary/10 transition-colors duration-300">
                  <Image
                    src={cert?.logo}
                    alt={`${cert?.name} certification logo`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                <h4 className="text-sm font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {cert?.name}
                </h4>
                
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {cert?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Client Satisfaction Metrics */}
        <div className="card-brand p-8 lg:p-12 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Client Satisfaction & Success Metrics
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our success is measured by our clients' success. These metrics reflect our commitment to delivering exceptional value and building long-term partnerships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientSatisfaction?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4">
                  <Icon name={metric?.icon} size={24} className="text-primary" />
                </div>
                
                <div className="text-3xl font-bold text-foreground mb-2">{metric?.value}</div>
                <h4 className="text-sm font-semibold text-foreground mb-2">{metric?.metric}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{metric?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Media Mentions */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-8">Featured In</h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-lg font-semibold text-muted-foreground">TechCrunch</div>
            <div className="w-px h-6 bg-border"></div>
            <div className="text-lg font-semibold text-muted-foreground">Forbes Technology</div>
            <div className="w-px h-6 bg-border"></div>
            <div className="text-lg font-semibold text-muted-foreground">CIO Magazine</div>
            <div className="w-px h-6 bg-border"></div>
            <div className="text-lg font-semibold text-muted-foreground">MIT Technology Review</div>
            <div className="w-px h-6 bg-border"></div>
            <div className="text-lg font-semibold text-muted-foreground">Harvard Business Review</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsRecognition;