import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ConsultationWidget = ({ selectedService, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    serviceInterest: selectedService?.id || '',
    projectTimeline: '',
    budget: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceOptions = [
    { value: 'digital-transformation', label: 'Digital Transformation Consulting' },
    { value: 'custom-development', label: 'Custom Software Development' },
    { value: 'cloud-migration', label: 'Cloud Migration & Infrastructure' },
    { value: 'ai-ml', label: 'AI/ML Implementation' },
    { value: 'cybersecurity', label: 'Cybersecurity Solutions' },
    { value: 'strategy', label: 'Technology Strategy & Planning' }
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (Within 1 month)' },
    { value: 'short', label: 'Short-term (1-3 months)' },
    { value: 'medium', label: 'Medium-term (3-6 months)' },
    { value: 'long', label: 'Long-term (6+ months)' },
    { value: 'planning', label: 'Planning phase' }
  ];

  const budgetOptions = [
    { value: '10k-50k', label: '$10K - $50K' },
    { value: '50k-100k', label: '$50K - $100K' },
    { value: '100k-250k', label: '$100K - $250K' },
    { value: '250k-500k', label: '$250K - $500K' },
    { value: '500k+', label: '$500K+' },
    { value: 'discuss', label: 'Prefer to discuss' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    // Mock form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-background rounded-xl border border-border max-w-md w-full p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Consultation Scheduled!
            </h3>
            <p className="text-muted-foreground mb-6">
              Thank you for your interest. Our team will contact you within 24 hours to schedule your consultation.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Calendar" size={16} />
                <span>Expect a call within 24 hours</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Mail" size={16} />
                <span>Confirmation sent to {formData?.email}</span>
              </div>
            </div>
            <Button
              variant="default"
              onClick={onClose}
              className="w-full mt-6 btn-conversion"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-xl border border-border max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Schedule Consultation</h2>
            <p className="text-muted-foreground">Get expert guidance tailored to your needs</p>
          </div>
          <Button
            variant="ghost"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          <div className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your name"
                value={formData?.name}
                onChange={(e) => handleInputChange('name', e?.target?.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={formData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Company Name"
                type="text"
                placeholder="Enter company name"
                value={formData?.company}
                onChange={(e) => handleInputChange('company', e?.target?.value)}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter phone number"
                value={formData?.phone}
                onChange={(e) => handleInputChange('phone', e?.target?.value)}
              />
            </div>

            {/* Project Details */}
            <Select
              label="Service of Interest"
              options={serviceOptions}
              value={formData?.serviceInterest}
              onChange={(value) => handleInputChange('serviceInterest', value)}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Project Timeline"
                options={timelineOptions}
                value={formData?.projectTimeline}
                onChange={(value) => handleInputChange('projectTimeline', value)}
                required
              />
              <Select
                label="Budget Range"
                options={budgetOptions}
                value={formData?.budget}
                onChange={(value) => handleInputChange('budget', value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Project Details
              </label>
              <textarea
                placeholder="Tell us about your project requirements, challenges, or goals..."
                value={formData?.message}
                onChange={(e) => handleInputChange('message', e?.target?.value)}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground resize-none"
              />
            </div>

            {/* Benefits */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-3">What to Expect</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span className="text-sm text-muted-foreground">
                    30-minute consultation with our experts
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span className="text-sm text-muted-foreground">
                    Customized solution recommendations
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span className="text-sm text-muted-foreground">
                    Project timeline and budget estimation
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span className="text-sm text-muted-foreground">
                    No obligation - completely free
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="default"
              className="w-full btn-conversion"
              iconName="Calendar"
              iconPosition="left"
              iconSize={16}
              disabled={!formData?.name || !formData?.email || !formData?.company}
            >
              Schedule Free Consultation
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsultationWidget;