import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onLearnMore, onGetQuote }) => {
  return (
    <div className="card-brand p-6 h-full flex flex-col">
      {/* Service Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${service?.iconBg}`}>
            <Icon name={service?.icon} size={24} color="white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">{service?.title}</h3>
            <p className="text-sm text-muted-foreground">{service?.category}</p>
          </div>
        </div>
        {service?.isPopular && (
          <span className="bg-conversion-accent text-white text-xs px-2 py-1 rounded-full font-medium">
            Popular
          </span>
        )}
      </div>
      {/* Service Description */}
      <p className="text-muted-foreground mb-4 flex-grow">{service?.description}</p>
      {/* Key Features */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Key Capabilities</h4>
        <div className="space-y-2">
          {service?.features?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Technology Stack */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Technology Stack</h4>
        <div className="flex flex-wrap gap-2">
          {service?.technologies?.map((tech, index) => (
            <span
              key={index}
              className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      {/* Pricing & Timeline */}
      <div className="flex items-center justify-between mb-6 p-3 bg-muted/30 rounded-lg">
        <div>
          <p className="text-xs text-muted-foreground">Starting from</p>
          <p className="text-lg font-semibold text-foreground">{service?.startingPrice}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Timeline</p>
          <p className="text-sm font-medium text-foreground">{service?.timeline}</p>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-3 mt-auto">
        <Button
          variant="outline"
          onClick={() => onLearnMore(service)}
          className="flex-1"
          iconName="Info"
          iconPosition="left"
          iconSize={16}
        >
          Learn More
        </Button>
        <Button
          variant="default"
          onClick={() => onGetQuote(service)}
          className="flex-1 btn-conversion"
          iconName="Calculator"
          iconPosition="left"
          iconSize={16}
        >
          Get Quote
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;