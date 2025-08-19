import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PartnershipInquiry = () => {
  const [partnershipType, setPartnershipType] = useState('');
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    companySize: '',
    description: ''
  });
  const [selectedCapabilities, setSelectedCapabilities] = useState([]);

  const partnershipTypes = [
    { value: 'technology', label: 'Technology Partnership' },
    { value: 'reseller', label: 'Reseller Partnership' },
    { value: 'integration', label: 'Integration Partnership' },
    { value: 'strategic', label: 'Strategic Alliance' },
    { value: 'referral', label: 'Referral Partnership' },
    { value: 'joint-venture', label: 'Joint Venture' }
  ];

  const companySizeOptions = [
    { value: 'startup', label: 'Startup (1-50 employees)' },
    { value: 'small', label: 'Small Business (51-200 employees)' },
    { value: 'medium', label: 'Medium Enterprise (201-1000 employees)' },
    { value: 'large', label: 'Large Enterprise (1000+ employees)' }
  ];

  const capabilityOptions = [
    'Cloud Infrastructure',
    'Software Development',
    'Data Analytics',
    'Cybersecurity',
    'AI/Machine Learning',
    'DevOps & Automation',
    'Mobile Development',
    'Web Development',
    'System Integration',
    'Consulting Services',
    'Training & Support',
    'Industry Expertise'
  ];

  const partnershipBenefits = [
    {
      icon: 'Handshake',
      title: 'Mutual Growth',
      description: 'Expand market reach and capabilities through strategic collaboration'
    },
    {
      icon: 'Target',
      title: 'Shared Expertise',
      description: 'Combine complementary skills to deliver comprehensive solutions'
    },
    {
      icon: 'TrendingUp',
      title: 'Revenue Opportunities',
      description: 'Access new revenue streams through joint offerings and referrals'
    },
    {
      icon: 'Shield',
      title: 'Risk Mitigation',
      description: 'Share project risks and leverage combined resources for success'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCapabilityChange = (capability, checked) => {
    setSelectedCapabilities(prev =>
      checked
        ? [...prev, capability]
        : prev?.filter(c => c !== capability)
    );
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    console.log('Partnership inquiry:', {
      ...formData,
      partnershipType,
      capabilities: selectedCapabilities
    });
    alert('Thank you for your partnership inquiry! Our business development team will review your submission and contact you within 48 hours.');
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-accent to-conversion-accent rounded-3xl mb-6">
          <Icon name="Users" size={40} color="white" />
        </div>
        <h2 className="text-4xl font-bold text-foreground mb-4">
          Partnership Opportunities
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Join our ecosystem of technology partners and create innovative solutions that drive mutual success and client value.
        </p>
      </div>
      {/* Partnership Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {partnershipBenefits?.map((benefit, index) => (
          <div
            key={index}
            className="card-brand p-6 text-center hover-lift group"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Icon name={benefit?.icon} size={28} className="text-primary group-hover:text-white" />
            </div>
            <h3 className="font-bold text-foreground mb-2">
              {benefit?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {benefit?.description}
            </p>
          </div>
        ))}
      </div>
      {/* Partnership Form */}
      <div className="bg-card rounded-2xl shadow-brand p-8 lg:p-10">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Partnership Application
          </h3>
          <p className="text-muted-foreground">
            Tell us about your organization and how we can collaborate
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Partnership Type */}
          <Select
            label="Partnership Type"
            placeholder="Select partnership type"
            options={partnershipTypes}
            value={partnershipType}
            onChange={setPartnershipType}
            required
          />

          {/* Company Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Company Name"
              type="text"
              name="companyName"
              placeholder="Your company name"
              value={formData?.companyName}
              onChange={handleInputChange}
              required
            />
            
            <Input
              label="Contact Name"
              type="text"
              name="contactName"
              placeholder="Your full name"
              value={formData?.contactName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="contact@company.com"
              value={formData?.email}
              onChange={handleInputChange}
              required
            />
            
            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              placeholder="+1 (555) 123-4567"
              value={formData?.phone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Company Website"
              type="url"
              name="website"
              placeholder="https://www.company.com"
              value={formData?.website}
              onChange={handleInputChange}
            />
            
            <Select
              label="Company Size"
              placeholder="Select company size"
              options={companySizeOptions}
              value={formData?.companySize}
              onChange={(value) => setFormData(prev => ({ ...prev, companySize: value }))}
              required
            />
          </div>

          {/* Capabilities */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-4">
              Core Capabilities
              <span className="text-error ml-1">*</span>
            </label>
            <p className="text-sm text-muted-foreground mb-4">
              Select your organization's key technology capabilities
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {capabilityOptions?.map((capability) => (
                <Checkbox
                  key={capability}
                  label={capability}
                  checked={selectedCapabilities?.includes(capability)}
                  onChange={(e) => handleCapabilityChange(capability, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <Input
            label="Partnership Description"
            type="text"
            name="description"
            placeholder="Describe your partnership goals, what you bring to the table, and how you envision our collaboration..."
            value={formData?.description}
            onChange={handleInputChange}
            description="Share details about your partnership vision and expected outcomes"
            required
          />

          {/* Submit Button */}
          <div className="pt-6 border-t border-border">
            <Button
              type="submit"
              variant="default"
              className="w-full btn-conversion text-lg py-4"
              iconName="Send"
              iconPosition="left"
              iconSize={20}
            >
              Submit Partnership Inquiry
            </Button>
            
            <p className="text-sm text-muted-foreground text-center mt-4">
              <Icon name="Clock" size={16} className="inline mr-2" />
              We'll review your application and respond within 48 hours
            </p>
          </div>
        </form>
      </div>
      {/* Partnership Process */}
      <div className="bg-muted/30 rounded-2xl p-8 lg:p-10">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Partnership Process
          </h3>
          <p className="text-muted-foreground">
            Our structured approach to building successful partnerships
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Initial Review',
              description: 'We evaluate your application and assess partnership fit',
              icon: 'FileSearch'
            },
            {
              step: '02',
              title: 'Discovery Call',
              description: 'Detailed discussion about goals, capabilities, and opportunities',
              icon: 'Phone'
            },
            {
              step: '03',
              title: 'Partnership Design',
              description: 'Collaborative development of partnership structure and terms',
              icon: 'Settings'
            },
            {
              step: '04',
              title: 'Launch & Growth',
              description: 'Formalize partnership and begin collaborative initiatives',
              icon: 'Rocket'
            }
          ]?.map((process, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4">
                  <Icon name={process.icon} size={28} color="white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{process.step}</span>
                </div>
              </div>
              <h4 className="font-bold text-foreground mb-2">
                {process.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {process.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnershipInquiry;