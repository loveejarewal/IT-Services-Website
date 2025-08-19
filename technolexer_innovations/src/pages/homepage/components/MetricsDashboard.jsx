import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsDashboard = () => {
  const metrics = [
    {
      id: 1,
      value: '500+',
      label: 'Digital Transformations Completed',
      description: 'Successfully delivered end-to-end digital transformation projects across industries',
      icon: 'Zap',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 2,
      value: '98%',
      label: 'Client Retention Rate',
      description: 'Long-term partnerships built on trust, expertise, and consistent results',
      icon: 'Heart',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 3,
      value: '$2.3B',
      label: 'Client ROI Generated',
      description: 'Measurable business value created through strategic technology investments',
      icon: 'TrendingUp',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container-brand">
        <div className="text-center mb-12">
          <h2 className="text-brand-subheadline mb-4">
            Proven Impact Across Industries
          </h2>
          <p className="text-brand-body max-w-2xl mx-auto">
            Our track record speaks for itself. We deliver measurable results that drive real business transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics?.map((metric, index) => (
            <div
              key={metric?.id}
              className="card-brand p-8 text-center hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${metric?.bgColor} rounded-2xl mb-6`}>
                <Icon name={metric?.icon} size={28} className={metric?.color} />
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                    {metric?.value}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {metric?.label}
                  </h3>
                </div>
                
                <p className="text-brand-caption leading-relaxed">
                  {metric?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Expert Team</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">25+</div>
              <div className="text-sm text-muted-foreground">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime SLA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsDashboard;