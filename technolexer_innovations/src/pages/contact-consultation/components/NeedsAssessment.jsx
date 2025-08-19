import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const NeedsAssessment = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [assessmentData, setAssessmentData] = useState({
    companySize: '',
    industry: '',
    currentChallenges: [],
    technologyGoals: [],
    timeline: '',
    budget: '',
    digitalMaturity: ''
  });

  const companySizeOptions = [
    { value: 'startup', label: 'Startup (1-50 employees)' },
    { value: 'small', label: 'Small Business (51-200 employees)' },
    { value: 'medium', label: 'Medium Enterprise (201-1000 employees)' },
    { value: 'large', label: 'Large Enterprise (1000+ employees)' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology & Software' },
    { value: 'healthcare', label: 'Healthcare & Life Sciences' },
    { value: 'financial', label: 'Financial Services' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'education', label: 'Education' },
    { value: 'government', label: 'Government & Public Sector' },
    { value: 'other', label: 'Other' }
  ];

  const challengeOptions = [
    'Legacy system modernization',
    'Digital transformation strategy',
    'Cloud migration and optimization',
    'Data analytics and insights',
    'Cybersecurity enhancement',
    'Process automation',
    'Customer experience improvement',
    'Scalability and performance',
    'Integration challenges',
    'Compliance and governance'
  ];

  const technologyGoalOptions = [
    'Improve operational efficiency',
    'Enhance customer experience',
    'Reduce operational costs',
    'Increase revenue streams',
    'Strengthen security posture',
    'Enable remote work capabilities',
    'Implement AI/ML solutions',
    'Modernize infrastructure',
    'Improve data-driven decisions',
    'Accelerate innovation'
  ];

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (0-3 months)' },
    { value: 'short', label: 'Short-term (3-6 months)' },
    { value: 'medium', label: 'Medium-term (6-12 months)' },
    { value: 'long', label: 'Long-term (12+ months)' }
  ];

  const budgetOptions = [
    { value: 'under-50k', label: 'Under $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k-500k', label: '$100,000 - $500,000' },
    { value: '500k-1m', label: '$500,000 - $1,000,000' },
    { value: 'over-1m', label: 'Over $1,000,000' }
  ];

  const maturityOptions = [
    { value: 'basic', label: 'Basic - Limited digital processes' },
    { value: 'developing', label: 'Developing - Some digital initiatives' },
    { value: 'defined', label: 'Defined - Structured digital strategy' },
    { value: 'managed', label: 'Managed - Optimized digital operations' },
    { value: 'optimizing', label: 'Optimizing - Continuous innovation' }
  ];

  const handleChallengeChange = (challenge, checked) => {
    setAssessmentData(prev => ({
      ...prev,
      currentChallenges: checked
        ? [...prev?.currentChallenges, challenge]
        : prev?.currentChallenges?.filter(c => c !== challenge)
    }));
  };

  const handleGoalChange = (goal, checked) => {
    setAssessmentData(prev => ({
      ...prev,
      technologyGoals: checked
        ? [...prev?.technologyGoals, goal]
        : prev?.technologyGoals?.filter(g => g !== goal)
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Assessment completed:', assessmentData);
    alert('Thank you for completing the assessment! We will analyze your responses and provide personalized recommendations during your consultation.');
  };

  const getMaturityScore = () => {
    const scores = {
      basic: 1,
      developing: 2,
      defined: 3,
      managed: 4,
      optimizing: 5
    };
    return scores?.[assessmentData?.digitalMaturity] || 0;
  };

  const getRecommendations = () => {
    const score = getMaturityScore();
    if (score <= 2) {
      return [
        'Digital strategy development',
        'Process automation opportunities',
        'Cloud infrastructure assessment',
        'Basic security framework'
      ];
    } else if (score <= 3) {
      return [
        'Advanced analytics implementation',
        'Integration optimization',
        'Security enhancement',
        'Performance optimization'
      ];
    } else {
      return [
        'AI/ML implementation',
        'Innovation lab setup',
        'Advanced automation',
        'Competitive differentiation'
      ];
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Company Profile
              </h3>
              <p className="text-muted-foreground">
                Help us understand your organization's context
              </p>
            </div>
            <Select
              label="Company Size"
              placeholder="Select your company size"
              options={companySizeOptions}
              value={assessmentData?.companySize}
              onChange={(value) => setAssessmentData(prev => ({ ...prev, companySize: value }))}
              required
            />
            <Select
              label="Industry"
              placeholder="Select your industry"
              options={industryOptions}
              value={assessmentData?.industry}
              onChange={(value) => setAssessmentData(prev => ({ ...prev, industry: value }))}
              required
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Current Challenges
              </h3>
              <p className="text-muted-foreground">
                What technology challenges is your organization facing?
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challengeOptions?.map((challenge) => (
                <Checkbox
                  key={challenge}
                  label={challenge}
                  checked={assessmentData?.currentChallenges?.includes(challenge)}
                  onChange={(e) => handleChallengeChange(challenge, e?.target?.checked)}
                />
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Technology Goals
              </h3>
              <p className="text-muted-foreground">
                What outcomes are you hoping to achieve through technology?
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {technologyGoalOptions?.map((goal) => (
                <Checkbox
                  key={goal}
                  label={goal}
                  checked={assessmentData?.technologyGoals?.includes(goal)}
                  onChange={(e) => handleGoalChange(goal, e?.target?.checked)}
                />
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Project Details
              </h3>
              <p className="text-muted-foreground">
                Timeline, budget, and current digital maturity
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Project Timeline"
                placeholder="Select timeline"
                options={timelineOptions}
                value={assessmentData?.timeline}
                onChange={(value) => setAssessmentData(prev => ({ ...prev, timeline: value }))}
                required
              />

              <Select
                label="Budget Range"
                placeholder="Select budget range"
                options={budgetOptions}
                value={assessmentData?.budget}
                onChange={(value) => setAssessmentData(prev => ({ ...prev, budget: value }))}
                required
              />
            </div>
            <Select
              label="Digital Maturity Level"
              placeholder="Select your current digital maturity"
              options={maturityOptions}
              value={assessmentData?.digitalMaturity}
              onChange={(value) => setAssessmentData(prev => ({ ...prev, digitalMaturity: value }))}
              required
            />
            {assessmentData?.digitalMaturity && (
              <div className="bg-muted/30 rounded-xl p-6">
                <h4 className="font-semibold text-foreground mb-4">
                  Preliminary Recommendations
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getRecommendations()?.map((recommendation, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon name="CheckCircle" size={16} className="text-success flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {recommendation}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-2xl shadow-brand p-8 lg:p-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl mb-6">
          <Icon name="Target" size={32} color="white" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Digital Maturity Assessment
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Complete our quick assessment to receive personalized technology recommendations and prepare for a more focused consultation.
        </p>
      </div>
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4]?.map((step) => (
            <div
              key={step}
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors duration-300 ${
                step <= currentStep
                  ? 'bg-primary border-primary text-white' :'border-border text-muted-foreground'
              }`}
            >
              {step < currentStep ? (
                <Icon name="Check" size={20} />
              ) : (
                <span className="font-semibold">{step}</span>
              )}
            </div>
          ))}
        </div>
        <div className="w-full bg-border rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>
      {/* Step Content */}
      <div className="min-h-[400px]">
        {renderStep()}
      </div>
      {/* Navigation */}
      <div className="flex items-center justify-between pt-8 border-t border-border">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Previous
        </Button>

        <div className="text-sm text-muted-foreground">
          Step {currentStep} of 4
        </div>

        {currentStep < 4 ? (
          <Button
            variant="default"
            onClick={handleNext}
            className="btn-brand-primary"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Next
          </Button>
        ) : (
          <Button
            variant="default"
            onClick={handleSubmit}
            className="btn-conversion"
            iconName="CheckCircle"
            iconPosition="left"
          >
            Complete Assessment
          </Button>
        )}
      </div>
    </div>
  );
};

export default NeedsAssessment;