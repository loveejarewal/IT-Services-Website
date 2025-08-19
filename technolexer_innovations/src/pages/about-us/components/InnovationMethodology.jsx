import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InnovationMethodology = () => {
  const [activePhase, setActivePhase] = useState(0);

  const methodology = [
    {
      phase: "Discovery & Assessment",
      title: "Strategic Analysis",
      description: "Comprehensive evaluation of current technology landscape, business objectives, and transformation opportunities.",
      icon: "Search",
      color: "bg-primary",
      steps: [
        "Business process mapping and analysis",
        "Technology stack assessment and audit",
        "Stakeholder interviews and requirements gathering",
        "Market research and competitive analysis",
        "Risk assessment and mitigation planning"
      ],
      deliverables: ["Technology Assessment Report", "Strategic Roadmap", "Risk Analysis"]
    },
    {
      phase: "Strategy & Planning",
      title: "Solution Architecture",
      description: "Design comprehensive technology solutions aligned with business goals and industry best practices.",
      icon: "Layout",
      color: "bg-secondary",
      steps: [
        "Solution architecture design and validation",
        "Technology selection and vendor evaluation",
        "Implementation timeline and milestone planning",
        "Resource allocation and team structure",
        "Success metrics and KPI definition"
      ],
      deliverables: ["Architecture Blueprint", "Implementation Plan", "Success Framework"]
    },
    {
      phase: "Implementation",
      title: "Agile Execution",
      description: "Iterative development and deployment using proven agile methodologies with continuous stakeholder engagement.",
      icon: "Code",
      color: "bg-accent",
      steps: [
        "Agile development sprints with regular reviews",
        "Continuous integration and deployment setup",
        "Quality assurance and testing protocols",
        "User training and change management",
        "Performance monitoring and optimization"
      ],
      deliverables: ["Working Solutions", "Training Materials", "Performance Reports"]
    },
    {
      phase: "Optimization",
      title: "Continuous Improvement",
      description: "Ongoing monitoring, optimization, and enhancement to ensure sustained value and competitive advantage.",
      icon: "TrendingUp",
      color: "bg-success",
      steps: [
        "Performance analytics and insights generation",
        "User feedback collection and analysis",
        "System optimization and enhancement",
        "Scalability planning and implementation",
        "Innovation opportunity identification"
      ],
      deliverables: ["Analytics Dashboard", "Optimization Report", "Future Roadmap"]
    }
  ];

  const frameworks = [
    {
      name: "Agile Development",
      description: "Iterative development with continuous stakeholder feedback",
      icon: "Zap",
      color: "text-primary"
    },
    {
      name: "Design Thinking",
      description: "Human-centered approach to innovation and problem-solving",
      icon: "Lightbulb",
      color: "text-secondary"
    },
    {
      name: "DevOps Integration",
      description: "Seamless development and operations collaboration",
      icon: "GitBranch",
      color: "text-accent"
    },
    {
      name: "Lean Methodology",
      description: "Waste elimination and value maximization focus",
      icon: "Target",
      color: "text-success"
    }
  ];

  return (
    <section className="section-brand bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Cog" size={20} className="text-accent" />
            <span className="text-sm font-medium text-accent">Innovation Methodology</span>
          </div>
          
          <h2 className="text-brand-subheadline mb-6">
            Proven Framework for Digital Transformation
          </h2>
          
          <p className="text-brand-body max-w-3xl mx-auto">
            Our systematic approach combines industry best practices with innovative thinking to deliver measurable results. Each phase is designed to minimize risk while maximizing value creation and sustainable competitive advantage.
          </p>
        </div>

        {/* Methodology Phases */}
        <div className="mb-16">
          {/* Phase Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {methodology?.map((phase, index) => (
              <button
                key={index}
                onClick={() => setActivePhase(index)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activePhase === index
                    ? `${phase?.color} text-white shadow-lg scale-105`
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <Icon name={phase?.icon} size={20} />
                <span className="hidden sm:inline">{phase?.phase}</span>
                <span className="sm:hidden">{index + 1}</span>
              </button>
            ))}
          </div>

          {/* Active Phase Content */}
          <div className="card-brand p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Phase Details */}
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-16 h-16 ${methodology?.[activePhase]?.color} rounded-2xl flex items-center justify-center`}>
                    <Icon name={methodology?.[activePhase]?.icon} size={28} color="white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-1">
                      {methodology?.[activePhase]?.title}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      Phase {activePhase + 1}: {methodology?.[activePhase]?.phase}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {methodology?.[activePhase]?.description}
                </p>

                {/* Deliverables */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-foreground mb-4">Key Deliverables</h4>
                  <div className="flex flex-wrap gap-3">
                    {methodology?.[activePhase]?.deliverables?.map((deliverable, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium"
                      >
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Process Steps */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-6">Process Steps</h4>
                <div className="space-y-4">
                  {methodology?.[activePhase]?.steps?.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-8 h-8 ${methodology?.[activePhase]?.color} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <span className="text-white text-sm font-semibold">{index + 1}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frameworks */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Supporting Frameworks & Methodologies
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We integrate proven industry frameworks to ensure consistent quality and optimal outcomes across all transformation initiatives.
            </p>
          </div>

          <div className="grid-brand-4">
            {frameworks?.map((framework, index) => (
              <div key={index} className="card-brand p-6 text-center hover-lift group">
                <div className="w-16 h-16 bg-muted group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                  <Icon name={framework?.icon} size={24} className={`${framework?.color} group-hover:text-primary transition-colors duration-300`} />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {framework?.name}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {framework?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Success Metrics */}
        <div className="mt-16 card-brand p-8 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Proven Results & Success Metrics
            </h3>
            <p className="text-muted-foreground">
              Our methodology consistently delivers measurable business value across all client engagements.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">On-Time Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">200%</div>
              <div className="text-sm text-muted-foreground">Average ROI</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">40%</div>
              <div className="text-sm text-muted-foreground">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationMethodology;