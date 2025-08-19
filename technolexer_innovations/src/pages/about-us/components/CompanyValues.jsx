import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CompanyValues = () => {
  const values = [
    {
      title: "Client Success First",
      description: "Every decision we make is guided by our commitment to delivering exceptional value and measurable results for our clients.",
      icon: "Heart",
      color: "bg-primary",
      examples: [
        "24/7 dedicated support and consultation",
        "Success-based pricing models available",
        "Long-term partnership approach beyond project completion"
      ]
    },
    {
      title: "Technological Excellence",
      description: "We maintain the highest standards of technical expertise, continuously evolving with emerging technologies and industry best practices.",
      icon: "Award",
      color: "bg-secondary",
      examples: [
        "Continuous learning and certification programs",
        "Investment in cutting-edge development tools",
        "Rigorous code review and quality assurance processes"
      ]
    },
    {
      title: "Ethical Innovation",
      description: "Innovation must be responsible, sustainable, and beneficial to society while respecting privacy, security, and ethical considerations.",
      icon: "Shield",
      color: "bg-accent",
      examples: [
        "Privacy-by-design approach in all solutions",
        "Sustainable technology practices and green computing",
        "Transparent communication and honest recommendations"
      ]
    },
    {
      title: "Collaborative Partnership",
      description: "We believe in true partnership, working alongside our clients as an extension of their team to achieve shared success.",
      icon: "Users",
      color: "bg-success",
      examples: [
        "Cross-functional team integration",
        "Knowledge transfer and capability building",
        "Collaborative decision-making processes"
      ]
    },
    {
      title: "Continuous Learning",
      description: "The technology landscape evolves rapidly, and we're committed to staying ahead through continuous learning and adaptation.",
      icon: "BookOpen",
      color: "bg-trust-builder",
      examples: [
        "Regular training and skill development programs",
        "Industry conference participation and speaking",
        "Internal innovation labs and experimentation"
      ]
    },
    {
      title: "Results-Driven Approach",
      description: "We focus on delivering tangible, measurable outcomes that drive real business value and competitive advantage.",
      icon: "Target",
      color: "bg-conversion-accent",
      examples: [
        "Clear KPIs and success metrics for every project",
        "Regular progress reviews and optimization",
        "Post-implementation success measurement and reporting"
      ]
    }
  ];

  return (
    <section className="section-brand bg-muted/30">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Compass" size={20} className="text-success" />
            <span className="text-sm font-medium text-success">Our Values</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            Principles That Guide Everything We Do
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Our core values aren't just words on a wall—they're the foundation of every client interaction, every technical decision, and every innovation we pursue. These principles ensure we deliver not just technology solutions, but transformative business partnerships.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {values?.map((value, index) => (
            <div key={index} className="card-brand p-8 hover-lift group">
              <div className="flex items-start space-x-4 mb-6">
                <div className={`w-12 h-12 ${value?.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={value?.icon} size={24} color="white" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {value?.title}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {value?.description}
              </p>

              {/* Examples */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">How We Live This Value:</h4>
                <ul className="space-y-2">
                  {value?.examples?.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Culture Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Building a Culture of Excellence
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Users" size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Diverse & Inclusive Team</h4>
                  <p className="text-muted-foreground text-sm">
                    We foster an environment where diverse perspectives drive innovation and every team member can thrive and contribute their unique expertise.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Lightbulb" size={20} className="text-secondary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Innovation-First Mindset</h4>
                  <p className="text-muted-foreground text-sm">
                    Every team member is encouraged to explore new ideas, challenge conventional thinking, and contribute to our innovation initiatives.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="TrendingUp" size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Growth & Development</h4>
                  <p className="text-muted-foreground text-sm">
                    We invest in our team's professional growth through training, mentorship, and opportunities to work on cutting-edge projects.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Globe" size={20} className="text-success" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Global Impact</h4>
                  <p className="text-muted-foreground text-sm">
                    Our work extends beyond individual projects to create positive impact in communities and industries worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <Image
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Technolexer team collaboration and culture in modern office environment"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            
            {/* Floating Culture Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">4.9</div>
                  <div className="text-xs text-muted-foreground">Employee Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">95%</div>
                  <div className="text-xs text-muted-foreground">Retention Rate</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-primary rounded-xl p-4 shadow-2xl">
              <div className="flex items-center space-x-3 text-white">
                <Icon name="Award" size={20} />
                <div>
                  <div className="text-sm font-semibold">Best Workplace</div>
                  <div className="text-xs opacity-90">Tech Industry 2024</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyValues;