import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const handleScheduleConsultation = () => {
    window.location.href = '/contact-consultation';
  };

  const handleExploreServices = () => {
    window.location.href = '/services-overview';
  };

  const handleLearnMore = () => {
    window.location.href = '/about-us';
  };

  const benefits = [
    {
      icon: 'Clock',
      title: 'Free 30-Minute Consultation',
      description: 'No commitment, just expert insights tailored to your business needs'
    },
    {
      icon: 'Target',
      title: 'Custom Strategy Roadmap',
      description: 'Receive a personalized digital transformation plan during your consultation'
    },
    {
      icon: 'Users',
      title: 'Expert Team Access',
      description: 'Connect directly with our senior technology consultants and solution architects'
    },
    {
      icon: 'TrendingUp',
      title: 'ROI Assessment',
      description: 'Get preliminary estimates on potential returns from your technology investments'
    }
  ];

  const stats = [
    { value: '48hrs', label: 'Average Response Time' },
    { value: '100%', label: 'Consultation Satisfaction' },
    { value: '85%', label: 'Convert to Projects' },
    { value: '24/7', label: 'Support Available' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
      <div className="container-brand relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div className="space-y-8 text-white">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                <Icon name="Sparkles" size={16} />
                <span>Ready to Transform Your Business?</span>
              </div>
              
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
                Start Your Digital Transformation Journey Today
              </h2>
              
              <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
                Join 500+ successful organizations that have transformed their operations with Technolexer. 
                Schedule your free consultation and discover how we can accelerate your business growth.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits?.map((benefit, index) => (
                <div
                  key={benefit?.title}
                  className="flex items-start space-x-3 animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg">
                    <Icon name={benefit?.icon} size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{benefit?.title}</h3>
                    <p className="text-sm text-white/80">{benefit?.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="default"
                size="lg"
                onClick={handleScheduleConsultation}
                className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
              >
                Schedule Free Consultation
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={handleExploreServices}
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={18}
              >
                Explore Our Services
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/20">
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <Icon name="Shield" size={16} />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <Icon name="Award" size={16} />
                <span>Industry Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <Icon name="Clock" size={16} />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Stats & Contact Card */}
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats?.map((stat, index) => (
                <div
                  key={stat?.label}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center text-white animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-2xl lg:text-3xl font-bold mb-2">{stat?.value}</div>
                  <div className="text-sm text-white/80">{stat?.label}</div>
                </div>
              ))}
            </div>

            {/* Contact Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4">
                  <Icon name="MessageSquare" size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Get Started in 3 Simple Steps
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  { step: '1', title: 'Schedule Consultation', desc: 'Book your free 30-minute strategy session' },
                  { step: '2', title: 'Receive Custom Plan', desc: 'Get your personalized transformation roadmap' },
                  { step: '3', title: 'Begin Transformation', desc: 'Start your journey with our expert team' }
                ]?.map((item, index) => (
                  <div key={item?.step} className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {item?.step}
                    </div>
                    <div>
                      <div className="font-medium text-white">{item?.title}</div>
                      <div className="text-sm text-white/80">{item?.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/20">
                <Button
                  variant="default"
                  onClick={handleLearnMore}
                  className="w-full bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                  iconName="Info"
                  iconPosition="left"
                >
                  Learn More About Us
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-12 border-t border-white/20">
          <div className="text-center text-white/80">
            <p className="text-lg mb-4">
              Ready to join the digital transformation revolution?
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Phone" size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Mail" size={16} />
                <span>hello@technolexer.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} />
                <span>Available Globally</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;