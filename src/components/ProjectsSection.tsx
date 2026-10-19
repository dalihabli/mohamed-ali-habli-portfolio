import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo } from 'phosphor-react';
import { Button } from './ui/button';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const projects = [
     {
      id: 1,
      title: "GO CRM",
      description: "CRM – Full-Stack Property Management System Built a scalable property management platform with 39 RESTful APIs, role-based access control (13 granular permissions), automated invoicing, payment tracking, maintenance management, and real-time analytics.",
      tech: ["React", "NestJs", "TypeScript", "PostgreSQL", "JWT"],
      image: "/lovable-uploads/smartcrm.png",
      github: "#",
      live: "https://crm.mti-event.com"
    },
    {
      id: 2,
      title: "Tunisie RouteSafe",
      description: "Tunisia RoadSafe - Making Tunisia's roads safer, one report at a time! 🇹🇳🚗💨",
      tech: ["Vite", "NestJs", "SQL", "TailwindCss"],
      image: "/lovable-uploads/tunisieroadsafe.png",
      github: "#",
      live: "https://tunisia-roadsafe-frontend.vercel.app/"
    },
    {
      id: 3,
      title: "Dashtracer Platform",
      description: "Notre application est une plateforme complète dédiée aux créateurs TikTok et aux agences. Elle permet aux streamers de suivre leurs performances (revenus, lives, diamants, objectifs), gérer leur profil, consulter les messages de l’agence, accéder à des ressources utiles, et participer à des événements. L’agence dispose d’un espace d’administration pour gérer les créateurs, suivre les données TikTok, planifier des tournois, lancer des campagnes publicitaires et générer des rapports. L’application propose une interface mobile et web, un système de ticketing, des notifications push, une authentification sécurisée et une gestion avancée des rôles (Admin, Manager, Créateur). Des modules évolutifs enrichissent l’expérience avec des fonctionnalités marketing, événementielles et de communication ciblée.",
      tech: ["React", "Node", "MongoDB", "TailwindCss"],
      image: "/lovable-uploads/dashtracer.png",
      github: "#",
      live: "https://www.dashtracer.com/"
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      description: "Modern e-commerce solution with real-time inventory management .",
      tech: ["React", "Css",],
      image: "/lovable-uploads/26491b50-6b41-4f15-9063-a007c1b9d83a.png",
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Tik Tak Toe Game",
      description: "Tic Tac game that allows the user to play with the computer.",
      tech: ["Html", "Css", "jquery"],
      image: "/lovable-uploads/a088950d-c275-4838-b181-d95b2c4ad5eb.png",
      github: "#",
      live: "#"
    },
    {
      id: 6,
      title: "Streaming App",
      description: "Youtube clone using React, Node, MongoDB and Firebase. MERN stack video app tutorial with Redux Toolkit, JWT Cookies and Firebase Storage.",
      tech: ["ReactJs", "Css", "Expressjs", "MongoDB", "Firebase"],
      image: "/lovable-uploads/gamingTube.png",
      github: "https://github.com/dalihabli/projet-fin-d-tude-gomycode",
      live: "#"
    },
    {
      id: 7,
      title: "Real Estate Portal",
      description: "Comprehensive real estate platform with virtual tours and AI-powered search.",
      tech: ["Next.js", "Nest.js", "AI", "MongoDB", "TailwindCss"],
      image: "/lovable-uploads/project-6.png",
      github: "#",
      live: "https://srv938070.hstgr.cloud/"
    },
    {
      id: 8,
      title: "websiteMovie",
      description: "websiteMovie is a website that allows you to search for movies and watch them online.",
      tech: ["Html", "Css", "Bootstrap"],
      image: "/lovable-uploads/dhzald213.PNG",
      github: "#",
      live: "#"
    },
    {
      id: 9,
      title: "Airbnb",
      description: "Airbnb is a website that lets you find and book unique homes, apartments, and vacation rentals around the world.",
      tech: ["NextJS", "Nodejs", "Expressjs", "MongoDB", "TailwindCss"],
      image: "/lovable-uploads/airbnb.png",
      github: "#",
      live: "#"
    },
    {
      id: 10,
      title: "Ai Email Assistant",
      description: "Productivity meets Automation! I’ve been working on an AI Email Assistant workflow that integrates Gmail, Google Calendar, and Sheets to make email and task management effortless. The workflow can: Automatically manage and label emails Create and track calendar events Summarize and organize important information in Google Sheets This project is a step toward smarter, more efficient email management — reducing manual effort and giving more time for what really matters. 🚀 Always excited to learn, build, and share automation ideas with the community!",
      tech: ["N8N"],
      image: "/lovable-uploads/aiemail.png",
      github: "https://github.com/dalihabli/aiemail-help",
      live: "#"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Section title animation
    gsap.fromTo('.projects-title', {
      opacity: 0,
      y: 50,
      filter: 'blur(10px)'
    }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      }
    });

    // Project cards animation
    gsap.fromTo('.project-card', {
      opacity: 0,
      y: 100,
      scale: 0.8
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.2,
      scrollTrigger: {
        trigger: projectsRef.current,
        start: 'top 70%',
      }
    });

  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="projects-title text-4xl md:text-5xl font-bold text-gradient-primary mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work showcasing various technologies and creative solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div 
          ref={projectsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <div 
              key={project.id}
              className="project-card glass-card rounded-2xl overflow-hidden hover-glow group cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth"></div>
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-smooth">
                  <Button size="sm" variant="secondary" className="glass p-2">
                    <GithubLogo size={16} weight="light" />
                  </Button>
                  <Button size="sm" className="btn-futuristic p-2">
                    <ArrowUpRight size={16} weight="light" />
                  </Button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-gradient-primary transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex space-x-4">
                  <a 
                    href={project.github}
                    className="text-muted-foreground hover:text-primary transition-smooth flex items-center space-x-1 text-sm"
                  >
                    <GithubLogo size={16} weight="light" />
                    <span>Code</span>
                  </a>
                  <a 
                    href={project.live}
                    className="text-muted-foreground hover:text-accent transition-smooth flex items-center space-x-1 text-sm"
                  >
                    <ArrowUpRight size={16} weight="light" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-12">
          <Button className="btn-futuristic">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;