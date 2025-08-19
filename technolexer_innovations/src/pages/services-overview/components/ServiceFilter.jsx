import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceFilter = ({ 
  activeFilter, 
  onFilterChange, 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange 
}) => {
  const filterOptions = [
    { id: 'all', label: 'All Services', icon: 'Grid3X3' },
    { id: 'consulting', label: 'Consulting', icon: 'Users' },
    { id: 'development', label: 'Development', icon: 'Code' },
    { id: 'infrastructure', label: 'Infrastructure', icon: 'Server' },
    { id: 'ai-ml', label: 'AI/ML', icon: 'Brain' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'strategy', label: 'Strategy', icon: 'Target' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'timeline', label: 'Timeline' }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-8">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder-muted-foreground"
          />
        </div>
      </div>
      {/* Filter Buttons */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Filter by Category</h3>
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map((option) => (
            <Button
              key={option?.id}
              variant={activeFilter === option?.id ? "default" : "outline"}
              onClick={() => onFilterChange(option?.id)}
              className={`${
                activeFilter === option?.id 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted/50"
              }`}
              iconName={option?.icon}
              iconPosition="left"
              iconSize={16}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={18} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Layers" size={16} />
          <span>6 Services Available</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceFilter;