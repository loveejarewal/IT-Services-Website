import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', href: '/homepage', icon: 'Home' },
    { name: 'Services', href: '/services-overview', icon: 'Briefcase' },
    { name: 'About', href: '/about-us', icon: 'Users' },
    { name: 'Contact', href: '/contact-consultation', icon: 'MessageSquare' },
  ];

  const handleNavigation = (href) => {
    window.location.href = href;
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-brand border-b border-border' 
          : 'bg-background/80 backdrop-blur-sm'
      } ${className}`}
    >
      <div className="container-brand">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/homepage')}
              className="flex items-center space-x-3 focus-brand group"
              aria-label="Technolexer Innovations Home"
            >
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-brand group-hover:shadow-brand-lg transition-all duration-300 group-hover:scale-105">
                  <Icon 
                    name="Zap" 
                    size={24} 
                    color="white" 
                    className="group-hover:rotate-12 transition-transform duration-300" 
                  />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-conversion-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  Technolexer
                </h1>
                <p className="text-xs lg:text-sm text-muted-foreground -mt-1 group-hover:text-secondary transition-colors duration-300">
                  Innovations
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.name}
                onClick={() => handleNavigation(item?.href)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 focus-brand transition-all duration-300 group"
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  className="group-hover:text-primary transition-colors duration-300" 
                />
                <span className="group-hover:translate-x-0.5 transition-transform duration-300">
                  {item?.name}
                </span>
              </button>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button
                variant="default"
                onClick={() => handleNavigation('/contact-consultation')}
                className="btn-conversion hover-lift"
                iconName="Calendar"
                iconPosition="left"
                iconSize={18}
              >
                Schedule Consultation
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 focus-brand transition-all duration-300"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <Icon 
                name={isMenuOpen ? "X" : "Menu"} 
                size={24} 
                className="transition-transform duration-300" 
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`lg:hidden transition-all duration-300 ease-out ${
            isMenuOpen 
              ? 'max-h-96 opacity-100 visible' :'max-h-0 opacity-0 invisible'
          } overflow-hidden`}
        >
          <nav className="py-4 border-t border-border bg-background/95 backdrop-blur-md">
            <div className="space-y-2">
              {navigationItems?.map((item, index) => (
                <button
                  key={item?.name}
                  onClick={() => handleNavigation(item?.href)}
                  className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-left text-muted-foreground hover:text-foreground hover:bg-muted/50 focus-brand transition-all duration-300 group animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className="group-hover:text-primary transition-colors duration-300" 
                  />
                  <span className="font-medium group-hover:translate-x-1 transition-transform duration-300">
                    {item?.name}
                  </span>
                </button>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 border-t border-border mt-4">
                <Button
                  variant="default"
                  onClick={() => handleNavigation('/contact-consultation')}
                  className="w-full btn-conversion justify-center animate-slide-up"
                  style={{ animationDelay: '200ms' }}
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={18}
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;