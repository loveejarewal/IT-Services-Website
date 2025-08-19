import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InnovationLabPreview = () => {
  const [activeTab, setActiveTab] = useState('insights');

  const emergingTechnologies = [
    {
      id: 1,
      title: 'Quantum Computing Applications',
      description: 'Exploring quantum algorithms for complex optimization problems in logistics and finance',
      status: 'Research Phase',
      impact: 'High',
      timeline: 'Q2 2025',
      icon: 'Atom',
      color: 'text-purple-600'
    },
    {
      id: 2,
      title: 'Edge AI for Manufacturing',
      description: 'Real-time AI processing at the edge for predictive maintenance and quality control',
      status: 'Beta Testing',
      impact: 'Medium',
      timeline: 'Q1 2025',
      icon: 'Cpu',
      color: 'text-blue-600'
    },
    {
      id: 3,
      title: 'Blockchain Supply Chain',
      description: 'Transparent and secure supply chain tracking using distributed ledger technology',
      status: 'Pilot Program',
      impact: 'High',
      timeline: 'Available Now',
      icon: 'Link',
      color: 'text-green-600'
    }
  ];

  const betaPrograms = [
    {
      id: 1,
      title: 'AI-Powered Code Review',
      description: 'Automated code quality assessment and security vulnerability detection',
      participants: 25,
      feedback: 4.8,
      icon: 'Code',
      benefits: ['50% faster code reviews', 'Zero security vulnerabilities', '95% accuracy rate']
    },
    {
      id: 2,
      title: 'Predictive Analytics Platform',
      description: 'No-code platform for building and deploying machine learning models',
      participants: 18,
      feedback: 4.6,
      icon: 'BarChart3',
      benefits: ['80% faster model deployment', 'No ML expertise required', 'Real-time predictions']
    },
    {
      id: 3,
      title: 'Smart Contract Auditor',
      description: 'Automated smart contract security analysis and optimization recommendations',
      participants: 12,
      feedback: 4.9,
      icon: 'Shield',
      benefits: ['100% vulnerability detection', 'Gas optimization', 'Compliance checking']
    }
  ];

  const insights = [
    {
      id: 1,
      title: 'The Future of Enterprise AI: Beyond Automation',
      excerpt: 'How artificial intelligence is evolving from task automation to strategic decision-making partner',
      readTime: '8 min read',
      category: 'AI & Machine Learning',
      publishDate: '2025-01-15',
      author: 'Dr. Alex Thompson',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: 'Quantum-Safe Cryptography: Preparing for Tomorrow',
      excerpt: 'Essential strategies for protecting your data in the quantum computing era',
      readTime: '12 min read',
      category: 'Cybersecurity',
      publishDate: '2025-01-10',
      author: 'Sarah Mitchell',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: 'Sustainable Cloud Architecture: Green Computing Strategies',
      excerpt: 'Building environmentally responsible cloud infrastructure without compromising performance',
      readTime: '10 min read',
      category: 'Cloud Computing',
      publishDate: '2025-01-05',
      author: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop'
    }
  ];

  const tabs = [
    { id: 'insights', label: 'Technology Insights', icon: 'Lightbulb' },
    { id: 'emerging', label: 'Emerging Tech', icon: 'Rocket' },
    { id: 'beta', label: 'Beta Programs', icon: 'Flask' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Research Phase': return 'bg-blue-100 text-blue-800';
      case 'Beta Testing': return 'bg-yellow-100 text-yellow-800';
      case 'Pilot Program': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container-brand">
        <div className="text-center mb-16">
          <h2 className="text-brand-subheadline mb-6">
            Innovation Lab: Shaping Tomorrow's Technology
          </h2>
          <p className="text-brand-body max-w-3xl mx-auto">
            Stay ahead of the curve with our cutting-edge research, emerging technology insights, and exclusive beta programs. Join us in exploring the future of business technology.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12">
          <div className="bg-muted/50 rounded-2xl p-2 inline-flex">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === tab?.id
                    ? 'bg-background text-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {/* Technology Insights */}
          {activeTab === 'insights' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {insights?.map((insight, index) => (
                <article
                  key={insight?.id}
                  className="card-brand overflow-hidden hover-lift animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={insight?.image}
                      alt={insight?.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        {insight?.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                        {insight?.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {insight?.excerpt}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span>{insight?.readTime}</span>
                        <span>{new Date(insight.publishDate)?.toLocaleDateString()}</span>
                      </div>
                      <span>{insight?.author}</span>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between"
                      iconName="ArrowRight"
                      iconPosition="right"
                    >
                      Read Article
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Emerging Technologies */}
          {activeTab === 'emerging' && (
            <div className="space-y-6 animate-fade-in">
              {emergingTechnologies?.map((tech, index) => (
                <div
                  key={tech?.id}
                  className="card-brand p-8 hover-lift animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                    <div className="lg:col-span-2 space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="bg-muted/50 p-3 rounded-xl">
                          <Icon name={tech?.icon} size={24} className={tech?.color} />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">
                            {tech?.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {tech?.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(tech?.status)}`}>
                          {tech?.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="TrendingUp" size={16} className={getImpactColor(tech?.impact)} />
                        <span className="text-sm text-muted-foreground">
                          {tech?.impact} Impact
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Calendar" size={16} className="text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {tech?.timeline}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-center lg:text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ExternalLink"
                        iconPosition="right"
                      >
                        Learn More
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Beta Programs */}
          {activeTab === 'beta' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 animate-fade-in">
              {betaPrograms?.map((program, index) => (
                <div
                  key={program?.id}
                  className="card-brand p-6 hover-lift animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-accent/10 p-3 rounded-xl">
                        <Icon name={program?.icon} size={24} className="text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {program?.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {program?.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Icon name="Users" size={16} className="text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {program?.participants} participants
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={16} className="text-yellow-500 fill-current" />
                        <span className="font-medium">{program?.feedback}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground">Key Benefits:</h4>
                      {program?.benefits?.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-2">
                          <Icon name="Check" size={14} className="text-success" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      variant="default"
                      className="w-full btn-conversion"
                      iconName="UserPlus"
                      iconPosition="left"
                    >
                      Join Beta Program
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InnovationLabPreview;