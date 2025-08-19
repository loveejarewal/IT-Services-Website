import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CareersPreview = () => {
  const openPositions = [
    {
      title: "Senior Cloud Solutions Architect",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-time",
      experience: "5+ years",
      skills: ["AWS", "Azure", "Kubernetes", "Terraform"],
      icon: "Cloud"
    },
    {
      title: "AI/ML Engineering Lead",
      department: "Innovation",
      location: "Remote / New York",
      type: "Full-time",
      experience: "7+ years",
      skills: ["Python", "TensorFlow", "PyTorch", "MLOps"],
      icon: "Brain"
    },
    {
      title: "Digital Transformation Consultant",
      department: "Consulting",
      location: "Remote / Chicago",
      type: "Full-time",
      experience: "4+ years",
      skills: ["Strategy", "Process Design", "Change Management"],
      icon: "TrendingUp"
    },
    {
      title: "Cybersecurity Specialist",
      department: "Security",
      location: "Remote / Austin",
      type: "Full-time",
      experience: "3+ years",
      skills: ["CISSP", "Penetration Testing", "Compliance"],
      icon: "Shield"
    }
  ];

  const benefits = [
    {
      title: "Competitive Compensation",
      description: "Industry-leading salaries with performance bonuses and equity options",
      icon: "DollarSign",
      color: "bg-primary"
    },
    {
      title: "Flexible Work Environment",
      description: "Remote-first culture with flexible hours and modern office spaces",
      icon: "Home",
      color: "bg-secondary"
    },
    {
      title: "Learning & Development",
      description: "Annual learning budget, conference attendance, and certification support",
      icon: "BookOpen",
      color: "bg-accent"
    },
    {
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs",
      icon: "Heart",
      color: "bg-success"
    },
    {
      title: "Innovation Time",
      description: "20% time for personal projects and innovation initiatives",
      icon: "Lightbulb",
      color: "bg-trust-builder"
    },
    {
      title: "Global Impact",
      description: "Work on projects that transform businesses and communities worldwide",
      icon: "Globe",
      color: "bg-conversion-accent"
    }
  ];

  const cultureHighlights = [
    {
      title: "Diverse & Inclusive",
      stat: "40%",
      description: "Women in leadership positions"
    },
    {
      title: "Global Team",
      stat: "25+",
      description: "Countries represented"
    },
    {
      title: "Growth Focused",
      stat: "95%",
      description: "Internal promotion rate"
    },
    {
      title: "Innovation Driven",
      stat: "15+",
      description: "Patents filed annually"
    }
  ];

  return (
    <section className="section-brand bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Users" size={20} className="text-success" />
            <span className="text-sm font-medium text-success">Join Our Team</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            Build the Future of Technology with Us
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Join a team of passionate innovators, strategic thinkers, and technology experts who are shaping the future of digital transformation. At Technolexer, your career growth is our priority, and your impact extends far beyond individual projects.
          </p>
        </div>

        {/* Culture & Benefits */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              Why Choose Technolexer?
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits?.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${benefit?.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon name={benefit?.icon} size={20} color="white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{benefit?.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <Image
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Technolexer team members collaborating in modern office environment"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">4.8/5</div>
                <div className="text-xs text-muted-foreground">Employee Rating</div>
                <div className="flex justify-center mt-2 space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={12} className="text-accent fill-current" />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-primary rounded-xl p-4 shadow-2xl">
              <div className="text-white text-center">
                <div className="text-xl font-bold">50+</div>
                <div className="text-xs opacity-90">Open Positions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Culture Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {cultureHighlights?.map((highlight, index) => (
            <div key={index} className="card-brand p-6 text-center hover-lift">
              <div className="text-3xl font-bold text-primary mb-2">{highlight?.stat}</div>
              <h4 className="font-semibold text-foreground mb-1">{highlight?.title}</h4>
              <p className="text-sm text-muted-foreground">{highlight?.description}</p>
            </div>
          ))}
        </div>

        {/* Open Positions */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Current Open Positions
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join our growing team and work on cutting-edge projects that make a real impact. We're always looking for talented individuals who share our passion for innovation and excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {openPositions?.map((position, index) => (
              <div key={index} className="card-brand p-6 hover-lift group">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center transition-all duration-300">
                    <Icon name={position?.icon} size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                      {position?.title}
                    </h4>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center space-x-1">
                        <Icon name="Building" size={14} />
                        <span>{position?.department}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="MapPin" size={14} />
                        <span>{position?.location}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{position?.type}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Award" size={14} />
                      <span>{position?.experience}</span>
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium text-foreground mb-2">Required Skills:</div>
                  <div className="flex flex-wrap gap-2">
                    {position?.skills?.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md font-medium group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full btn-brand-primary text-sm py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="card-brand p-8 lg:p-12 text-center bg-gradient-to-r from-primary/5 to-secondary/5">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Don't See Your Perfect Role?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We're always interested in connecting with talented individuals who share our passion for innovation and excellence. Send us your resume and let's explore how you can contribute to our mission.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-brand-primary">
              <Icon name="Send" size={18} className="mr-2" />
              Submit Your Resume
            </button>
            <button className="btn-brand-secondary">
              <Icon name="Users" size={18} className="mr-2" />
              Learn About Our Culture
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersPreview;