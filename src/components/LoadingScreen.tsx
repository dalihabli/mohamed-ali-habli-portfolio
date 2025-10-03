import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Animate the progress bar
    tl.to({}, {
      duration: 2.5,
      ease: "power2.out",
      onUpdate: function() {
        const currentProgress = Math.round(this.progress() * 100);
        setProgress(currentProgress);
      }
    });

    // After progress completes, fade out preloader
    tl.to(".preloader", {
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      delay: 0.5,
      ease: "power2.out",
      onComplete: () => {
        onComplete();
      }
    });

    // Animate the logo/text
    gsap.from(".loading-text", {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power2.out"
    });

    gsap.from(".loading-logo", {
      scale: 0.8,
      opacity: 0,
      duration: 1.2,
      ease: "back.out(1.7)"
    });

  }, [onComplete]);

  return (
    <div className="preloader fixed inset-0 z-50 flex items-center justify-center bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/30 rounded-full blur-3xl animate-floating-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-floating"></div>
      </div>

      <div className="text-center z-10">
        {/* Logo/Name */}
        <div className="loading-logo mb-8">
          <h1 className="text-6xl font-bold text-gradient-primary mb-4">
            Mohamed Ali
          </h1>
          <div className="loading-text text-xl text-muted-foreground">
            Software Developer
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="w-80 max-w-md mx-auto">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Loading Portfolio</span>
            <span>{progress}%</span>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-2 bg-muted rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-muted via-border to-muted animate-pulse"></div>
            <div 
              className="h-full bg-gradient-primary rounded-full transition-all duration-300 relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>

          {/* Glow Effect */}
          <div 
            className="h-1 bg-primary/50 rounded-full blur-sm mt-1 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;