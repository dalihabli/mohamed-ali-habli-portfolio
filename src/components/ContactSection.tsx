import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GithubLogo, LinkedinLogo, TwitterLogo, PaperPlaneTilt, IdentificationCard } from 'phosphor-react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';
import emailjs from 'emailjs-com';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Section animation
    gsap.fromTo('.contact-title', {
      opacity: 0,
      y: 50
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      }
    });

    // Form inputs animation
    gsap.fromTo('.form-field', {
      opacity: 0,
      x: -50
    }, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: formRef.current,
        start: 'top 70%',
      }
    });

    // Social icons animation
    gsap.fromTo('.social-icon', {
      opacity: 0,
      scale: 0,
      rotation: -180
    }, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.social-links',
        start: 'top 80%',
      }
    });

  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Animate submit button
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });

    try {
      // Replace these with your actual EmailJS service ID, template ID, and user ID
      const serviceId = 'service_zulw6n6';
      const templateId = 'template_brx9omg';
      const userId = 'qCnktrRdVEF_1TYbr';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        userId
      );

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      toast({
        title: "Error",
        description: "Failed to send your message. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      icon: GithubLogo,
      href: "https://github.com/dalihabli",
      label: "GitHub",
      color: "hover:text-neon-blue"
    },
    {
      icon: LinkedinLogo,
      href: "https://www.linkedin.com/in/dalihabli/",
      label: "LinkedIn",
      color: "hover:text-neon-cyan"
    },
    {
      icon: IdentificationCard,
      href: "/Mohamed Ali Cv.pdf",
      label: "CV",
      color: "hover:text-neon-purple"
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="contact-title text-4xl md:text-5xl font-bold text-gradient-secondary mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can bring your ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="form-field">
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="input-futuristic w-full"
                  placeholder="Your full name"
                />
              </div>

              <div className="form-field">
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="input-futuristic w-full"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-field">
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="input-futuristic w-full resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn btn-futuristic w-full hover-glow"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <PaperPlaneTilt size={18} weight="light" className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="order-1 lg:order-2 lg:pl-8">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gradient-primary mb-6">
                Get In Touch
              </h3>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-muted-foreground mb-2">Email</p>
                  <a
                    href="mailto:mohamed.ali@email.com"
                    className="text-foreground hover:text-primary transition-smooth"
                  >
                    hablimohamedali19@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-muted-foreground mb-2">Location</p>
                  <p className="text-foreground">Tunis , Tunisie</p>
                </div>

                <div>
                  <p className="text-muted-foreground mb-2">Response Time</p>
                  <p className="text-foreground">Usually within 24 hours</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="social-links">
                <p className="text-muted-foreground mb-4">Connect with me</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-icon glass p-3 rounded-xl ${social.color} transition-smooth hover-glow group`}
                      aria-label={social.label}
                    >
                      <social.icon
                        size={24}
                        weight="light"
                        className="group-hover:scale-110 transition-smooth"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;