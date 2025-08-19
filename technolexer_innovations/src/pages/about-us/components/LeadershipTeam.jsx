import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LeadershipTeam = () => {
  const leaders = [
    {
      id: 1,
      name: "Sarah Chen",
      position: "Chief Executive Officer",
      bio: "Strategic technology leader with 15+ years driving digital transformation for Fortune 500 companies. Former VP of Innovation at Microsoft Azure.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      expertise: ["Digital Strategy", "Cloud Architecture", "Enterprise Leadership"],
      certifications: ["AWS Solutions Architect", "Microsoft Azure Expert", "PMP"],
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      position: "Chief Technology Officer",
      bio: "Full-stack technology architect specializing in AI/ML implementation and scalable cloud infrastructure. Published author on enterprise technology trends.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      expertise: ["AI/ML Engineering", "Cloud Infrastructure", "System Architecture"],
      certifications: ["Google Cloud Professional", "Kubernetes Certified", "TensorFlow Developer"],
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 3,
      name: "Emily Johnson",
      position: "Chief Operating Officer",
      bio: "Operations excellence expert with proven track record in scaling technology consulting firms. Former McKinsey consultant specializing in digital operations.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      expertise: ["Operations Strategy", "Process Optimization", "Team Scaling"],
      certifications: ["Six Sigma Black Belt", "Agile Certified", "ITIL Expert"],
      linkedin: "#",
      twitter: "#"
    },
    {
      id: 4,
      name: "David Park",
      position: "Chief Innovation Officer",
      bio: "Innovation catalyst with expertise in emerging technologies and strategic partnerships. Former head of R&D at IBM Watson, driving next-generation solutions.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      expertise: ["Emerging Tech", "R&D Strategy", "Innovation Management"],
      certifications: ["Design Thinking Certified", "Blockchain Expert", "IoT Specialist"],
      linkedin: "#",
      twitter: "#"
    }
  ];

  return (
    <section className="section-brand bg-muted/30">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Users" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Leadership Team</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            Visionary Leaders Driving Innovation
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Our leadership team combines decades of enterprise experience with innovative thinking, bringing together diverse expertise in technology, strategy, and operations to guide our clients' digital transformation journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {leaders?.map((leader) => (
            <div key={leader?.id} className="card-brand p-8 hover-lift group">
              <div className="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-6">
                {/* Profile Image */}
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <Image
                      src={leader?.image}
                      alt={`${leader?.name} - ${leader?.position}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-success rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                        {leader?.name}
                      </h3>
                      <p className="text-sm font-medium text-primary mb-2">{leader?.position}</p>
                    </div>
                    
                    {/* Social Links */}
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={leader?.linkedin}
                        className="w-8 h-8 bg-muted hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-300 group"
                        aria-label={`${leader?.name} LinkedIn profile`}
                      >
                        <Icon name="Linkedin" size={16} className="text-muted-foreground group-hover:text-white" />
                      </a>
                      <a
                        href={leader?.twitter}
                        className="w-8 h-8 bg-muted hover:bg-secondary rounded-lg flex items-center justify-center transition-colors duration-300 group"
                        aria-label={`${leader?.name} Twitter profile`}
                      >
                        <Icon name="Twitter" size={16} className="text-muted-foreground group-hover:text-white" />
                      </a>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {leader?.bio}
                  </p>

                  {/* Expertise Tags */}
                  <div className="mb-4">
                    <div className="text-xs font-medium text-muted-foreground mb-2">Expertise</div>
                    <div className="flex flex-wrap gap-2">
                      {leader?.expertise?.map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <div className="text-xs font-medium text-muted-foreground mb-2">Certifications</div>
                    <div className="flex flex-wrap gap-2">
                      {leader?.certifications?.map((cert, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="GraduationCap" size={24} className="text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">150+</div>
            <div className="text-sm text-muted-foreground">Combined Years Experience</div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="Award" size={24} className="text-secondary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">25+</div>
            <div className="text-sm text-muted-foreground">Industry Certifications</div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="BookOpen" size={24} className="text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">12</div>
            <div className="text-sm text-muted-foreground">Published Articles</div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="Users" size={24} className="text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">500+</div>
            <div className="text-sm text-muted-foreground">Clients Served</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipTeam;