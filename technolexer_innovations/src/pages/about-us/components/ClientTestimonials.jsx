import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ClientTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Jennifer Martinez",
      position: "Chief Technology Officer",
      company: "GlobalTech Solutions",
      industry: "Financial Services",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      testimonial: `Technolexer transformed our entire digital infrastructure in just 8 months. Their strategic approach and technical expertise helped us reduce operational costs by 40% while improving system performance by 300%. The team's dedication to our success was evident throughout the entire engagement.`,
      results: [
        { metric: "Cost Reduction", value: "40%" },
        { metric: "Performance Improvement", value: "300%" },
        { metric: "Implementation Time", value: "8 months" }
      ],
      rating: 5,
      projectType: "Digital Infrastructure Transformation"
    },
    {
      id: 2,
      name: "Robert Chen",
      position: "VP of Operations",
      company: "Manufacturing Excellence Corp",
      industry: "Manufacturing",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      testimonial: `The AI-powered automation solutions implemented by Technolexer revolutionized our production line efficiency. Their team understood our complex manufacturing processes and delivered a solution that exceeded our expectations. We've seen a 60% increase in productivity and significant quality improvements.`,
      results: [
        { metric: "Productivity Increase", value: "60%" },
        { metric: "Quality Improvement", value: "45%" },
        { metric: "ROI Achievement", value: "18 months" }
      ],
      rating: 5,
      projectType: "AI-Powered Manufacturing Automation"
    },
    {
      id: 3,
      name: "Sarah Thompson",
      position: "Chief Executive Officer",
      company: "HealthTech Innovations",
      industry: "Healthcare",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      testimonial: `Technolexer's expertise in healthcare technology compliance and security was invaluable for our digital transformation. They helped us modernize our patient management systems while ensuring HIPAA compliance and implementing robust cybersecurity measures. The result is a more efficient, secure, and patient-friendly healthcare platform.`,
      results: [
        { metric: "Patient Satisfaction", value: "92%" },
        { metric: "System Efficiency", value: "75%" },
        { metric: "Security Compliance", value: "100%" }
      ],
      rating: 5,
      projectType: "Healthcare Digital Platform Modernization"
    },
    {
      id: 4,
      name: "Michael Rodriguez",
      position: "Chief Information Officer",
      company: "RetailMax Enterprise",
      industry: "Retail",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      testimonial: `The cloud migration strategy developed by Technolexer was flawless. They managed the entire transition of our e-commerce platform with zero downtime during peak shopping seasons. Their ongoing support and optimization recommendations have helped us scale efficiently while reducing infrastructure costs by 35%.`,
      results: [
        { metric: "Zero Downtime", value: "100%" },
        { metric: "Cost Savings", value: "35%" },
        { metric: "Scalability Improvement", value: "500%" }
      ],
      rating: 5,
      projectType: "E-commerce Cloud Migration & Optimization"
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const currentTestimonial = testimonials?.[activeTestimonial];

  return (
    <section className="section-brand bg-muted/30">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="MessageSquare" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Client Testimonials</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            What Our Clients Say About Us
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Don't just take our word for it. Hear from the executives and leaders who have experienced the transformative impact of our strategic technology partnerships firsthand.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="card-brand p-8 lg:p-12 mb-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
            <Icon name="Quote" size={128} className="text-primary" />
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-center relative z-10">
            {/* Client Info */}
            <div className="text-center lg:text-left">
              <div className="w-24 h-24 mx-auto lg:mx-0 mb-6 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={currentTestimonial?.image}
                  alt={`${currentTestimonial?.name} - ${currentTestimonial?.position}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {currentTestimonial?.name}
              </h3>
              <p className="text-sm font-medium text-primary mb-1">
                {currentTestimonial?.position}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {currentTestimonial?.company}
              </p>
              
              {/* Rating */}
              <div className="flex justify-center lg:justify-start space-x-1 mb-4">
                {[...Array(currentTestimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="text-accent fill-current" />
                ))}
              </div>

              <div className="inline-flex items-center space-x-2 bg-muted rounded-full px-3 py-1">
                <Icon name="Building" size={14} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{currentTestimonial?.industry}</span>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Icon name="Quote" size={32} className="text-primary/20 mb-4" />
                <blockquote className="text-lg text-foreground leading-relaxed italic">
                  "{currentTestimonial?.testimonial}"
                </blockquote>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Project: {currentTestimonial?.projectType}</h4>
              </div>

              {/* Results */}
              <div className="grid grid-cols-3 gap-6">
                {currentTestimonial?.results?.map((result, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">{result?.value}</div>
                    <div className="text-xs text-muted-foreground">{result?.metric}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center space-x-4 mb-12">
          {testimonials?.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-12 h-12 rounded-full transition-all duration-300 ${
                activeTestimonial === index
                  ? 'bg-primary text-white shadow-lg scale-110'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              aria-label={`View testimonial ${index + 1}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Client Logos */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-foreground mb-8">
            Trusted by Industry Leaders
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">GlobalTech</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">ManufacturingEx</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">HealthTech</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">RetailMax</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">FinanceCore</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-xl mx-auto mb-2"></div>
              <div className="text-sm font-medium text-muted-foreground">EduTech Pro</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card-brand p-8 bg-gradient-to-r from-primary/5 to-secondary/5">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with strategic technology solutions that deliver measurable results.
            </p>
            <button
              onClick={() => window.location.href = '/contact-consultation'}
              className="btn-conversion hover-lift"
            >
              <Icon name="Calendar" size={18} className="mr-2" />
              Schedule Your Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;