import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ConsultationBooking = () => {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const serviceOptions = [
    { value: 'digital-transformation', label: 'Digital Transformation Consulting' },
    { value: 'custom-software', label: 'Custom Software Development' },
    { value: 'cloud-migration', label: 'Cloud Migration & Infrastructure' },
    { value: 'ai-ml', label: 'AI/ML Implementation' },
    { value: 'cybersecurity', label: 'Cybersecurity Solutions' },
    { value: 'tech-strategy', label: 'Technology Strategy & Planning' }
  ];

  const timeSlots = [
    { value: '09:00', label: '9:00 AM EST' },
    { value: '10:00', label: '10:00 AM EST' },
    { value: '11:00', label: '11:00 AM EST' },
    { value: '14:00', label: '2:00 PM EST' },
    { value: '15:00', label: '3:00 PM EST' },
    { value: '16:00', label: '4:00 PM EST' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    console.log('Consultation booking:', {
      ...formData,
      service: selectedService,
      date: selectedDate,
      time: selectedTime
    });
    alert('Thank you! Your consultation has been scheduled. We will send you a confirmation email shortly.');
  };

  return (
    <div className="bg-card rounded-2xl shadow-brand p-8 lg:p-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-6">
          <Icon name="Calendar" size={32} color="white" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Schedule Your Strategic Consultation
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Book a personalized consultation with our technology experts to discuss your digital transformation goals and explore tailored solutions.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData?.name}
            onChange={handleInputChange}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="your.email@company.com"
            value={formData?.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company Name"
            type="text"
            name="company"
            placeholder="Your company name"
            value={formData?.company}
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

        <Select
          label="Service of Interest"
          placeholder="Select a service area"
          options={serviceOptions}
          value={selectedService}
          onChange={setSelectedService}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Preferred Date"
            type="date"
            name="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e?.target?.value)}
            min={new Date()?.toISOString()?.split('T')?.[0]}
            required
          />
          
          <Select
            label="Preferred Time"
            placeholder="Select time slot"
            options={timeSlots}
            value={selectedTime}
            onChange={setSelectedTime}
            required
          />
        </div>

        <Input
          label="Message"
          type="text"
          name="message"
          placeholder="Tell us about your project goals and challenges..."
          value={formData?.message}
          onChange={handleInputChange}
          description="Optional: Share details about your project to help us prepare for the consultation"
        />

        <div className="pt-6 border-t border-border">
          <Button
            type="submit"
            variant="default"
            className="w-full btn-conversion text-lg py-4"
            iconName="Calendar"
            iconPosition="left"
            iconSize={20}
          >
            Schedule Consultation
          </Button>
          
          <p className="text-sm text-muted-foreground text-center mt-4">
            <Icon name="Shield" size={16} className="inline mr-2" />
            Your information is secure and will only be used to schedule your consultation
          </p>
        </div>
      </form>
    </div>
  );
};

export default ConsultationBooking;