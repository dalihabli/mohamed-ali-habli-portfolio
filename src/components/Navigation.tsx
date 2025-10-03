import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { List, X } from 'phosphor-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileToggle = () => {
    setIsOpen(!isOpen);
    
    if (!isOpen) {
      // Opening animation
      gsap.fromTo('.mobile-nav', {
        x: '100%',
        opacity: 0
      }, {
        x: '0%',
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out'
      });

      gsap.fromTo('.mobile-nav-item', {
        x: 50,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 0.3,
        stagger: 0.1,
        delay: 0.2,
        ease: 'power2.out'
      });
    } else {
      // Closing animation
      gsap.to('.mobile-nav', {
        x: '100%',
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      });
    }
  };

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'glass-card py-4 shadow-lg backdrop-blur-2xl' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-gradient-primary">
            Mohamed Ali
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            
            <Button 
              className="btn-futuristic px-6 py-2 text-sm"
              onClick={() => handleNavClick('#contact')}
            >
              Hire Me
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={handleMobileToggle}
            className="md:hidden glass p-2 rounded-lg hover-glow"
          >
            {isOpen ? (
              <X size={24} weight="light" className="text-primary" />
            ) : (
              <List size={24} weight="light" className="text-primary" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div 
          className="mobile-nav fixed inset-0 z-50 md:hidden"
          style={{ transform: 'translateX(100%)' }}
        >
          <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl">
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="mobile-nav-item text-2xl font-semibold text-muted-foreground hover:text-primary transition-smooth cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
              
              <Button 
                className="mobile-nav-item btn-futuristic px-8 py-4 text-lg"
                onClick={() => handleNavClick('#contact')}
              >
                Hire Me
              </Button>
            </div>

            {/* Close Button */}
            <button
              onClick={handleMobileToggle}
              className="absolute top-6 right-6 glass p-3 rounded-lg hover-glow"
            >
              <X size={24} weight="light" className="text-primary" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;