import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ROICalculator = ({ service, onClose }) => {
  const [formData, setFormData] = useState({
    companySize: '',
    currentCosts: '',
    projectBudget: '',
    timeframe: '',
    industry: ''
  });

  const [results, setResults] = useState(null);

  const companySizeOptions = [
    { value: 'startup', label: 'Startup (1-50 employees)' },
    { value: 'small', label: 'Small Business (51-200 employees)' },
    { value: 'medium', label: 'Medium Business (201-1000 employees)' },
    { value: 'enterprise', label: 'Enterprise (1000+ employees)' }
  ];

  const timeframeOptions = [
    { value: '6', label: '6 months' },
    { value: '12', label: '1 year' },
    { value: '24', label: '2 years' },
    { value: '36', label: '3 years' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Financial Services' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'other', label: 'Other' }
  ];

  const calculateROI = () => {
    const currentCosts = parseFloat(formData?.currentCosts) || 0;
    const projectBudget = parseFloat(formData?.projectBudget) || 0;
    const timeframe = parseInt(formData?.timeframe) || 12;

    // Mock ROI calculation based on service type and inputs
    const efficiencyGain = service?.id === 'ai-ml' ? 0.35 : service?.id === 'cloud' ? 0.25 : 0.20;
    const costSavings = currentCosts * efficiencyGain * (timeframe / 12);
    const totalBenefit = costSavings + (projectBudget * 0.15); // Additional revenue
    const roi = ((totalBenefit - projectBudget) / projectBudget) * 100;
    const paybackPeriod = projectBudget / (costSavings / (timeframe / 12));

    setResults({
      roi: Math.round(roi),
      costSavings: Math.round(costSavings),
      totalBenefit: Math.round(totalBenefit),
      paybackPeriod: Math.round(paybackPeriod * 10) / 10,
      efficiencyGain: Math.round(efficiencyGain * 100)
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-xl border border-border max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">ROI Calculator</h2>
            <p className="text-muted-foreground">Calculate potential returns for {service?.title}</p>
          </div>
          <Button
            variant="ghost"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {!results ? (
            <div className="space-y-6">
              {/* Form Fields */}
              <Select
                label="Company Size"
                options={companySizeOptions}
                value={formData?.companySize}
                onChange={(value) => handleInputChange('companySize', value)}
                required
              />

              <Input
                label="Current Annual IT Costs"
                type="number"
                placeholder="Enter amount in USD"
                value={formData?.currentCosts}
                onChange={(e) => handleInputChange('currentCosts', e?.target?.value)}
                required
              />

              <Input
                label="Estimated Project Budget"
                type="number"
                placeholder="Enter budget in USD"
                value={formData?.projectBudget}
                onChange={(e) => handleInputChange('projectBudget', e?.target?.value)}
                required
              />

              <Select
                label="ROI Timeframe"
                options={timeframeOptions}
                value={formData?.timeframe}
                onChange={(value) => handleInputChange('timeframe', value)}
                required
              />

              <Select
                label="Industry"
                options={industryOptions}
                value={formData?.industry}
                onChange={(value) => handleInputChange('industry', value)}
                required
              />

              <Button
                variant="default"
                onClick={calculateROI}
                className="w-full btn-conversion"
                iconName="Calculator"
                iconPosition="left"
                iconSize={16}
                disabled={!formData?.companySize || !formData?.currentCosts || !formData?.projectBudget}
              >
                Calculate ROI
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Results */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Your ROI Projection</h3>
                <p className="text-muted-foreground">Based on your inputs for {service?.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-success/10 border border-success/20 rounded-lg p-4 text-center">
                  <Icon name="TrendingUp" size={24} className="text-success mx-auto mb-2" />
                  <p className="text-2xl font-bold text-success">{results?.roi}%</p>
                  <p className="text-sm text-muted-foreground">ROI</p>
                </div>

                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                  <Icon name="Clock" size={24} className="text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-primary">{results?.paybackPeriod}</p>
                  <p className="text-sm text-muted-foreground">Months to Payback</p>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 text-center">
                  <Icon name="DollarSign" size={24} className="text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-accent">${results?.costSavings?.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Annual Savings</p>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 text-center">
                  <Icon name="Zap" size={24} className="text-secondary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-secondary">{results?.efficiencyGain}%</p>
                  <p className="text-sm text-muted-foreground">Efficiency Gain</p>
                </div>
              </div>

              {/* Key Benefits */}
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-3">Key Benefits</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">
                      Total benefit of ${results?.totalBenefit?.toLocaleString()} over {formData?.timeframe} months
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">
                      Improved operational efficiency by {results?.efficiencyGain}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-muted-foreground">
                      Break-even achieved in {results?.paybackPeriod} months
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setResults(null)}
                  className="flex-1"
                  iconName="ArrowLeft"
                  iconPosition="left"
                  iconSize={16}
                >
                  Recalculate
                </Button>
                <Button
                  variant="default"
                  className="flex-1 btn-conversion"
                  iconName="MessageSquare"
                  iconPosition="left"
                  iconSize={16}
                >
                  Discuss Results
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;