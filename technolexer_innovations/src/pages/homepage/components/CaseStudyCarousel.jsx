import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CaseStudyCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const caseStudies = [
    {
      id: 1,
      company: 'Global Healthcare Network',
      industry: 'Healthcare',
      challenge: 'Legacy systems hindering patient care coordination across 50+ facilities',
      solution: 'Comprehensive digital transformation with AI-powered patient management system',
      results: {
        efficiency: '40% faster patient processing',
        cost: '$2.3M annual cost savings',
        satisfaction: '95% patient satisfaction score'
      },
      testimonial: `Technolexer transformed our entire healthcare delivery model. The new system has revolutionized how we serve our patients and manage our operations.`,
      clientName: 'Dr. Sarah Mitchell',
      clientRole: 'Chief Medical Officer',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      tags: ['Digital Transformation', 'Healthcare', 'AI Implementation']
    },
    {
      id: 2,
      company: 'Fortune 500 Manufacturing',
      industry: 'Manufacturing',
      challenge: 'Outdated production systems causing 25% efficiency loss and quality issues',
      solution: 'IoT-enabled smart factory with predictive maintenance and quality control',
      results: {
        efficiency: '35% production efficiency increase',
        cost: '$5.1M in prevented downtime',
        satisfaction: '99.2% quality score achievement'
      },
      testimonial: `The smart factory implementation exceeded all our expectations. We've achieved unprecedented levels of efficiency and quality control.`,clientName: 'Michael Rodriguez',clientRole: 'VP of Operations',image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&h=600&fit=crop',
      tags: ['IoT', 'Manufacturing', 'Predictive Analytics']
    },
    {
      id: 3,
      company: 'Regional Financial Services',industry: 'Financial Services',challenge: 'Manual processes and security vulnerabilities in customer onboarding',solution: 'Automated KYC system with blockchain-based identity verification',
      results: {
        efficiency: '80% faster customer onboarding',cost: '$1.8M compliance cost reduction',satisfaction: '98% customer approval rating'
      },
      testimonial: `Technolexer's solution transformed our customer experience while ensuring the highest security standards. Remarkable results.`,
      clientName: 'Jennifer Chen',
      clientRole: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
      tags: ['Blockchain', 'Financial Services', 'Automation']
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % caseStudies?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, caseStudies?.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handlePrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + caseStudies?.length) % caseStudies?.length);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % caseStudies?.length);
    setIsAutoPlaying(false);
  };

  const currentCase = caseStudies?.[currentSlide];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container-brand">
        <div className="text-center mb-16">
          <h2 className="text-brand-subheadline mb-6">
            Transformation Success Stories
          </h2>
          <p className="text-brand-body max-w-2xl mx-auto">
            Real results from real clients. Discover how we've helped organizations achieve measurable business transformation.
          </p>
        </div>

        <div className="relative">
          {/* Main Carousel */}
          <div className="bg-card rounded-3xl shadow-brand-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Content Side */}
              <div className="p-8 lg:p-12 space-y-8">
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {currentCase?.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                      {currentCase?.company}
                    </h3>
                    <p className="text-muted-foreground">{currentCase?.industry}</p>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="AlertCircle" size={18} className="mr-2 text-warning" />
                      Challenge
                    </h4>
                    <p className="text-muted-foreground">{currentCase?.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="Lightbulb" size={18} className="mr-2 text-accent" />
                      Solution
                    </h4>
                    <p className="text-muted-foreground">{currentCase?.solution}</p>
                  </div>
                </div>

                {/* Results */}
                <div className="bg-muted/50 rounded-2xl p-6">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center">
                    <Icon name="TrendingUp" size={18} className="mr-2 text-success" />
                    Key Results
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-success">{currentCase?.results?.efficiency}</div>
                      <div className="text-xs text-muted-foreground">Efficiency Gain</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{currentCase?.results?.cost}</div>
                      <div className="text-xs text-muted-foreground">Cost Impact</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-accent">{currentCase?.results?.satisfaction}</div>
                      <div className="text-xs text-muted-foreground">Satisfaction</div>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="space-y-4">
                  <blockquote className="text-lg text-foreground italic leading-relaxed">
                    "{currentCase?.testimonial}"
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{currentCase?.clientName}</div>
                      <div className="text-sm text-muted-foreground">{currentCase?.clientRole}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div className="relative h-64 lg:h-auto">
                <img
                  src={currentCase?.image}
                  alt={`${currentCase?.company} transformation`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevious}
                className="w-12 h-12 rounded-full"
              >
                <Icon name="ChevronLeft" size={20} />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                className="w-12 h-12 rounded-full"
              >
                <Icon name="ChevronRight" size={20} />
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center space-x-2">
              {caseStudies?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-primary scale-125' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            {/* Auto-play Indicator */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon 
                name={isAutoPlaying ? "Play" : "Pause"} 
                size={16} 
                className={isAutoPlaying ? "text-success" : "text-warning"} 
              />
              <span>{isAutoPlaying ? "Auto-playing" : "Paused"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyCarousel;