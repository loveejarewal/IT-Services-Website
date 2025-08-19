import React from 'react';
import Icon from '../../../components/AppIcon';

const CompanyStory = () => {
  const milestones = [
    {
      year: "2016",
      title: "Foundation",
      description: "Started with a vision to bridge the gap between enterprise reliability and innovative technology solutions.",
      icon: "Rocket",
      color: "bg-primary"
    },
    {
      year: "2018",
      title: "First Enterprise Client",
      description: "Successfully delivered our first major digital transformation project for a Fortune 500 company.",
      icon: "Building",
      color: "bg-secondary"
    },
    {
      year: "2020",
      title: "Cloud Specialization",
      description: "Expanded services to include comprehensive cloud migration and infrastructure optimization.",
      icon: "Cloud",
      color: "bg-accent"
    },
    {
      year: "2022",
      title: "AI/ML Integration",
      description: "Launched AI and machine learning implementation services, helping clients leverage intelligent automation.",
      icon: "Brain",
      color: "bg-success"
    },
    {
      year: "2024",
      title: "Strategic Partnerships",
      description: "Formed key partnerships with major technology vendors and expanded to serve global enterprises.",
      icon: "Handshake",
      color: "bg-trust-builder"
    }
  ];

  return (
    <section className="section-brand bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-muted rounded-full px-4 py-2 mb-6">
            <Icon name="BookOpen" size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Our Story</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            From Vision to Industry Leadership
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Founded on the belief that technology should empower businesses rather than complicate them, Technolexer has evolved from a small consulting firm to a trusted strategic partner for enterprises worldwide. Our journey reflects our commitment to innovation, excellence, and client success.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent rounded-full hidden lg:block"></div>

          <div className="space-y-12">
            {milestones?.map((milestone, index) => (
              <div key={milestone?.year} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:space-x-8`}>
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center lg:text-left mb-8 lg:mb-0`}>
                  <div className="card-brand p-8 hover-lift">
                    <div className="text-3xl font-bold text-primary mb-2">{milestone?.year}</div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">{milestone?.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone?.description}</p>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-16 h-16 ${milestone?.color} rounded-full flex items-center justify-center shadow-lg`}>
                    <Icon name={milestone?.icon} size={24} color="white" />
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid-brand-2 mt-20 gap-8">
          <div className="card-brand p-8 hover-lift">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
              <Icon name="Target" size={24} color="white" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower organizations with strategic technology solutions that drive measurable business transformation, combining enterprise-grade reliability with innovative thinking to create sustainable competitive advantages.
            </p>
          </div>

          <div className="card-brand p-8 hover-lift">
            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
              <Icon name="Eye" size={24} color="white" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the global leader in strategic technology consulting, recognized for our ability to transform complex business challenges into innovative solutions that shape the future of enterprise technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;