import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from './ui/button';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate headline
    tl.fromTo(headlineRef.current, {
      opacity: 0,
      y: 50,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      ease: 'power3.out'
    });

    // Animate subtitle
    tl.fromTo(subtitleRef.current, {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.5');

    // Animate CTA
    tl.fromTo(ctaRef.current, {
      opacity: 0,
      scale: 0.8
    }, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'back.out(1.7)'
    }, '-=0.3');

    // Floating orbs animation
    gsap.to('.floating-orb', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.5
    });

  }, []);

  const handleHireMeClick = () => {
    // Smooth scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <iframe 
          src="https://my.spline.design/orb-S34xwfhT0VUnQbHqFdRCzeee/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="w-full h-full"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="floating-orb absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-xl"></div>
        <div className="floating-orb absolute top-3/4 right-1/4 w-24 h-24 bg-secondary/30 rounded-full blur-xl" style={{ animationDelay: '1s' }}></div>
        <div className="floating-orb absolute top-1/2 left-3/4 w-20 h-20 bg-accent/25 rounded-full blur-xl" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <h1 
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-gradient-primary mb-6 leading-tight"
        >
          Hi, I'm Mohamed Ali
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Software Developer crafting digital experiences with cutting-edge technology
        </p>

        <div ref={ctaRef} className="space-y-4">
          <Button 
            size="lg" 
            className="btn-futuristic text-lg px-8 py-6 hover-glow"
            onClick={handleHireMeClick}
          >
            Hire Me
          </Button>
          
          <div className="flex justify-center space-x-6 mt-8">
            <a 
              href="#about" 
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110"
            >
              About
            </a>
            <a 
              href="#projects" 
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110"
            >
              Projects
            </a>
            <a 
              href="#contact" 
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full relative">
          <div className="w-1 h-3 bg-primary rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;