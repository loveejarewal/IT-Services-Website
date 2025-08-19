import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const OfficeLocations = () => {
  const offices = [
    {
      id: 'headquarters',
      name: 'Global Headquarters',
      address: 'Jalandhar Punjab\nIndia',
      phone: '+91-9478731680',
      email: 'technolexer@gmail.com',
      timezone: 'IST (UTC+5:30)',
      hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      mapUrl: 'https://www.google.com/maps?q=31.3260,75.5762&z=14&output=embed',
      specialties: [
        'Executive Strategy',
        'Digital Transformation',
        'Enterprise Solutions',
        'Partnership Development'
      ],
      teamLead: {
        name: 'Sarah Chen',
        role: 'Regional Director',
        image: 'https://randomuser.me/api/portraits/women/44.jpg'
      }
    },
    {
      id: 'west-coast',
      name: 'West Coast Innovation Hub',
      address: '101 California Street, Suite 2800\nSan Francisco, CA 94111',
      phone: '+1 (555) 987-6543',
      email: 'sf@technolexer.com',
      timezone: 'PST (UTC-8)',
      hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
      mapUrl: 'https://www.google.com/maps?q=37.7749,-122.4194&z=14&output=embed',
      specialties: [
        'AI/ML Solutions',
        'Cloud Architecture',
        'Startup Partnerships',
        'Innovation Labs'
      ],
      teamLead: {
        name: 'Michael Rodriguez',
        role: 'Innovation Director',
        image: 'https://randomuser.me/api/portraits/men/32.jpg'
      }
    },
    {
      id: 'development-center',
      name: 'Development Center',
      address: '200 E Randolph Street, Suite 5100\nChicago, IL 60601',
      phone: '+1 (555) 456-7890',
      email: 'chicago@technolexer.com',
      timezone: 'CST (UTC-6)',
      hours: 'Mon-Fri: 8:00 AM - 7:00 PM',
      image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop',
      mapUrl: 'https://www.google.com/maps?q=41.8781,-87.6298&z=14&output=embed',
      specialties: [
        'Custom Development',
        'Quality Assurance',
        'DevOps Solutions',
        'Technical Support'
      ],
      teamLead: {
        name: 'David Kim',
        role: 'Development Director',
        image: 'https://randomuser.me/api/portraits/men/28.jpg'
      }
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Our Global Presence
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          With strategically located offices across major technology hubs, we provide local expertise with global capabilities to serve clients worldwide.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {offices?.map((office) => (
          <div
            key={office?.id}
            className="card-brand overflow-hidden hover-lift group"
          >
            {/* Office Image */}
            <div className="relative h-48 overflow-hidden">
              <Image
                src={office?.image}
                alt={`${office?.name} office building`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-bold text-white mb-1">
                  {office?.name}
                </h3>
                <div className="flex items-center space-x-2 text-white/90">
                  <Icon name="MapPin" size={16} />
                  <span className="text-sm">{office?.timezone}</span>
                </div>
              </div>
            </div>

            {/* Office Details */}
            <div className="p-6 space-y-6">
              {/* Contact Information */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon name="MapPin" size={18} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-foreground whitespace-pre-line">
                      {office?.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={18} className="text-primary flex-shrink-0" />
                  <a
                    href={`tel:${office?.phone}`}
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    {office?.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={18} className="text-primary flex-shrink-0" />
                  <a
                    href={`mailto:${office?.email}`}
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    {office?.email}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Icon name="Clock" size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    {office?.hours}
                  </span>
                </div>
              </div>

              {/* Specialties */}
              <div>
                <h4 className="font-semibold text-foreground mb-3">
                  Local Expertise
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {office?.specialties?.map((specialty, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2"
                    >
                      <Icon name="Check" size={14} className="text-success flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">
                        {specialty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Team Lead */}
              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Image
                  src={office?.teamLead?.image}
                  alt={office?.teamLead?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {office?.teamLead?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {office?.teamLead?.role}
                  </p>
                </div>
              </div>

              {/* Map Preview */}
              <div className="rounded-lg overflow-hidden border border-border">
                <iframe
                  width="100%"
                  height="150"
                  loading="lazy"
                  title={office?.name}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={office?.mapUrl}
                  className="border-0"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Emergency Support */}
      <div className="bg-error/5 border border-error/20 rounded-2xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-error/10 rounded-2xl mb-6">
          <Icon name="AlertCircle" size={32} className="text-error" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">
          24/7 Emergency Support
        </h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          For existing clients experiencing critical system issues or security incidents, our emergency support team is available around the clock.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
          <div className="flex items-center space-x-3">
            <Icon name="Phone" size={20} className="text-error" />
            <span className="font-semibold text-foreground">+1 (555) 911-TECH</span>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Mail" size={20} className="text-error" />
            <span className="font-semibold text-foreground">emergency@technolexer.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeLocations;