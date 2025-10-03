
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code, 
  Database, 
  Globe, 
  DeviceMobile, 
  Cloud, 
  Cpu,
  GitBranch,
  PaintBrush 
} from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const skills = [
    { icon: Code, label: 'Frontend Development', color: 'text-neon-blue' },
    { icon: Database, label: 'Backend Development', color: 'text-neon-purple' },
    { icon: Globe, label: 'Full Stack', color: 'text-neon-cyan' },
    { icon: DeviceMobile, label: 'Mobile Development', color: 'text-neon-pink' },

  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Section fade in
    gsap.fromTo(section, {
      opacity: 0,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    // Image animation
    gsap.fromTo(imageRef.current, {
      x: -100,
      opacity: 0,
      rotation: -5
    }, {
      x: 0,
      opacity: 1,
      rotation: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
      }
    });

    // Content animation
    gsap.fromTo(contentRef.current?.children, {
      y: 50,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
      }
    });

    // Skills icons animation
    gsap.fromTo('.skill-icon', {
      scale: 0,
      rotation: -180,
      opacity: 0
    }, {
      scale: 1,
      rotation: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 80%',
      }
    });

  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto lg:mx-0 group">
              {/* Glow Background */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-smooth animate-pulse-glow"></div>
              
              {/* Image Container */}
              <div className="relative w-full h-full glass-card rounded-full p-2 hover-glow">
                <img 
                  src="/lovable-uploads/8132b199-bdd0-4c23-b402-d443c0b5eeff.png" 
                  alt="Mohamed Ali"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full blur-sm animate-floating"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full blur-sm animate-floating-slow"></div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gradient-secondary mb-4">
                About Me
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I am a full-stack developer, graduated from GoMyCode in 2023, specializing in JavaScript, 
              ReactJS, NodeJS, NestJS, and Tailwind CSS. 
              With hands-on experience and a passion for innovation, 
              I have created various personal projects 
              that showcase my ability to design and implement complete web solutions. 
              My versatility allows me to efficiently handle all aspects of development, 
              from initial design to ongoing maintenance, always focusing on user experience. 
              Constantly striving for excellence, I am always exploring new technologies and best practices 
              to stay at the forefront of web development.
              </p>
             
            </div>

            {/* Skills Grid */}
            <div className="skills-grid grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {skills.map((skill, index) => (
                <div 
                  key={skill.label}
                  className="skill-icon glass-card p-4 rounded-xl hover-glow text-center group cursor-pointer"
                >
                  <skill.icon 
                    size={32} 
                    className={`${skill.color} mx-auto mb-2 group-hover:scale-110 transition-smooth`}
                    weight="light"
                  />
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-smooth">
                    {skill.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
