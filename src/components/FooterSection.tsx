import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const FooterSection = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    // Footer animation
    gsap.fromTo(footer, {
      opacity: 0,
      y: 60,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top 90%',
      }
    });

    // Floating particles animation
    gsap.to('.particle', {
      y: -20,
      opacity: 0.7,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: {
        each: 0.5,
        from: 'random'
      }
    });

  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <footer ref={footerRef} className="relative py-12 px-4 border-t border-border/20">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="particle absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full blur-sm"></div>
        <div className="particle absolute top-3/4 right-1/4 w-3 h-3 bg-secondary/20 rounded-full blur-sm"></div>
        <div className="particle absolute top-1/2 left-3/4 w-2 h-2 bg-accent/40 rounded-full blur-sm"></div>
        <div className="particle absolute bottom-1/4 left-1/2 w-2 h-2 bg-neon-cyan/30 rounded-full blur-sm"></div>
        <div className="particle absolute top-1/3 right-1/3 w-3 h-3 bg-neon-purple/20 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo/Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gradient-primary mb-2">
              Mohamed Ali
            </h3>
            <p className="text-muted-foreground text-sm">
              Software Developer
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex justify-center">
            <ul className="flex space-x-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-smooth text-sm hover:scale-110"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm flex items-center justify-center md:justify-end space-x-2">
              <span>© 2025 Made with</span>
              <Heart 
                size={16} 
                weight="fill" 
                className="text-red-500 animate-pulse" 
              />
              <span>by Mohamed Ali</span>
            </p>
          </div>
        </div>

        {/* Bottom Glow */}
        <div className="mt-8 pt-8 border-t border-border/10">
          <div className="text-center">
            <p className="text-xs text-muted-foreground/70">
              Built with React, TypeScript, GSAP, and lots of ☕
            </p>
          </div>
        </div>
      </div>

      {/* Gradient Glow Effect */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
    </footer>
  );
};

export default FooterSection;