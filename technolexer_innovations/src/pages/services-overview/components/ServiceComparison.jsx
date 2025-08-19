import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceComparison = ({ services, onClose }) => {
  const [selectedServices, setSelectedServices] = useState([]);

  const toggleService = (serviceId) => {
    setSelectedServices(prev => 
      prev?.includes(serviceId)
        ? prev?.filter(id => id !== serviceId)
        : prev?.length < 3 
          ? [...prev, serviceId]
          : prev
    );
  };

  const comparisonData = services?.filter(service => 
    selectedServices?.includes(service?.id)
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-xl border border-border max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Service Comparison</h2>
            <p className="text-muted-foreground">Compare up to 3 services side by side</p>
          </div>
          <Button
            variant="ghost"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Service Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Select Services to Compare</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {services?.map((service) => (
                <div
                  key={service?.id}
                  onClick={() => toggleService(service?.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                    selectedServices?.includes(service?.id)
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${service?.iconBg}`}>
                      <Icon name={service?.icon} size={16} color="white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{service?.title}</h4>
                      <p className="text-xs text-muted-foreground">{service?.category}</p>
                    </div>
                  </div>
                  {selectedServices?.includes(service?.id) && (
                    <Icon name="Check" size={16} className="text-primary mt-2" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          {comparisonData?.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-foreground">Feature</th>
                    {comparisonData?.map((service) => (
                      <th key={service?.id} className="text-left p-4 min-w-[200px]">
                        <div className="flex items-center space-x-2">
                          <div className={`w-6 h-6 rounded flex items-center justify-center ${service?.iconBg}`}>
                            <Icon name={service?.icon} size={12} color="white" />
                          </div>
                          <span className="font-semibold text-foreground">{service?.title}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">Starting Price</td>
                    {comparisonData?.map((service) => (
                      <td key={service?.id} className="p-4 text-foreground font-semibold">
                        {service?.startingPrice}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">Timeline</td>
                    {comparisonData?.map((service) => (
                      <td key={service?.id} className="p-4 text-muted-foreground">
                        {service?.timeline}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">Key Features</td>
                    {comparisonData?.map((service) => (
                      <td key={service?.id} className="p-4">
                        <div className="space-y-1">
                          {service?.features?.slice(0, 3)?.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Icon name="Check" size={12} className="text-success" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">Technologies</td>
                    {comparisonData?.map((service) => (
                      <td key={service?.id} className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {service?.technologies?.slice(0, 4)?.map((tech, index) => (
                            <span
                              key={index}
                              className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Action Buttons */}
          {comparisonData?.length > 0 && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="default"
                className="btn-conversion"
                iconName="MessageSquare"
                iconPosition="left"
                iconSize={16}
              >
                Discuss Selected Services
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceComparison;