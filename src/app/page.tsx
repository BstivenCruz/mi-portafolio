'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Code, Database, Smartphone, Brain, Shield, Zap, ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { marked } from 'marked';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBlog, setShowBlog] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = async () => {
    try {
      // Leer el archivo markdown
      const markdownResponse = await fetch('/cv-brandon-stiven.md');
      const markdownContent = await markdownResponse.text();
      
      // Convertir markdown a HTML usando marked
      const htmlContent = marked(markdownContent);
      
      // Crear documento HTML completo con estilos
      const fullHtmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>CV - Brandon Stiven Segura Cruz</title>
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              max-width: 800px; 
              margin: 0 auto; 
              padding: 40px 20px;
              line-height: 1.6;
              color: #333;
              background: white;
            }
            h1 { 
              color: #2c3e50; 
              border-bottom: 3px solid #3498db; 
              padding-bottom: 15px; 
              margin-bottom: 30px;
              font-size: 2.2em;
              text-align: center;
            }
            h2 { 
              color: #34495e; 
              margin-top: 35px; 
              margin-bottom: 15px;
              font-size: 1.4em;
              border-left: 4px solid #3498db;
              padding-left: 15px;
            }
            h3 { 
              color: #7f8c8d; 
              margin-top: 25px;
              margin-bottom: 10px;
              font-size: 1.1em;
            }
            strong { 
              color: #2c3e50; 
              font-weight: 600;
            }
            a { 
              color: #3498db; 
              text-decoration: none; 
            }
            a:hover { 
              text-decoration: underline; 
            }
            ul { 
              margin: 15px 0; 
              padding-left: 20px;
            }
            li { 
              margin: 8px 0; 
              line-height: 1.5;
            }
            hr { 
              border: none; 
              border-top: 2px solid #ecf0f1; 
              margin: 30px 0; 
            }
            p {
              margin: 10px 0;
              text-align: justify;
            }
            .contact-info {
              background: #f8f9fa;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
              text-align: center;
            }
            .contact-info p {
              margin: 5px 0;
              text-align: center;
            }
            @media print {
              body { 
                margin: 0; 
                padding: 20px;
                font-size: 12px;
              }
              a { 
                color: #000; 
                text-decoration: none;
              }
              h1 {
                font-size: 1.8em;
              }
              h2 {
                font-size: 1.2em;
              }
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
        </html>
      `;
      
      // Crear blob y descargar
      const blob = new Blob([fullHtmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV-Brandon-Stiven.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error al generar CV:', error);
      // Fallback al PDF estático
      const link = document.createElement('a');
      link.href = '/cv-brandon-stiven.pdf';
      link.download = 'CV-Brandon-Stiven.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const texts = ['Full Stack Developer', 'Freelance Developer', 'Python Enthusiast', 'Cybersecurity Student', 'AI Explorer'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const text = texts[currentIndex];
      if (currentText.length < text.length) {
        setCurrentText(text.slice(0, currentText.length + 1));
      } else {
        setTimeout(() => {
          setCurrentText('');
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }, 2000);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [currentText, currentIndex, texts]);

  const projects = [
    {
      title: "Sistema de Gestión de Clientes",
      description: "Sistema completo de gestión de clientes con funcionalidades avanzadas de registro, seguimiento y administración. Incluye validaciones RUT, gestión de productos y contratos digitales.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      features: ["Gestión de clientes", "Validación RUT", "Sistema de productos", "Contratos digitales"],
      image: "/proyectos/sistema-gestion-cliente.png",
      category: "Fullstack",
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Dashboard Analítico",
      description: "Dashboard interactivo con métricas en tiempo real para diferentes sucursales. Visualización de datos programados, revisados y entregados con sistema de alertas.",
      tech: ["Next.js", "Chart.js", "PostgreSQL", "Tailwind"],
      features: ["Métricas en tiempo real", "Múltiples sucursales", "Sistema de alertas", "Reportes automáticos"],
      image: "/proyectos/dashboard-analitico.png",
      category: "Frontend",
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Organigrama Interactivo",
      description: "Sistema de organigrama dinámico con gestión de empleados y jerarquías. Interfaz intuitiva para visualizar la estructura organizacional con conexiones visuales.",
      tech: ["React", "D3.js", "Node.js", "MySQL"],
      features: ["Estructura jerárquica", "Gestión de empleados", "Vista interactiva", "Exportación PDF"],
      image: "/proyectos/organigrama-interactivo.png",
      category: "Frontend",
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Sistema de Facturación",
      description: "API robusta para generación automática de facturas con integración a sistemas contables. Manejo de diferentes tipos de documentos fiscales y reportes.",
      tech: ["Node.js", "Express", "PDF-Kit", "MongoDB"],
      features: ["Generación automática", "Múltiples formatos", "API RESTful", "Integración contable"],
      image: "/proyectos/sistema-facturacion.png",
      category: "Backend",
      demoUrl: "#",
      githubUrl: "#"
    }
  ];

  const blogPosts = [
    {
      title: "Mi Experiencia Aprendiendo Ciberseguridad",
      excerpt: "Compartiendo mi journey en el mundo de la ciberseguridad, los conceptos que más me han impactado y cómo aplicarlos en el desarrollo web.",
      date: "2024-09-15",
      category: "Ciberseguridad",
      readTime: "5 min"
    },
    {
      title: "Python para Desarrolladores JavaScript",
      excerpt: "Las principales diferencias y similitudes que he encontrado al migrar de JavaScript a Python. Tips prácticos para hacer la transición.",
      date: "2024-09-10",
      category: "Python",
      readTime: "7 min"
    },
    {
      title: "Construyendo APIs con Next.js y Node.js",
      excerpt: "Mi experiencia desarrollando sistemas fullstack para clientes chilenos. Arquitecturas, patrones y lecciones aprendidas.",
      date: "2024-09-05",
      category: "Desarrollo",
      readTime: "6 min"
    }
  ];

  const skills = [
    { name: "React/Next.js", level: 90, icon: <Code className="w-5 h-5" /> },
    { name: "Node.js/Express", level: 85, icon: <Database className="w-5 h-5" /> },
    { name: "React Native", level: 80, icon: <Smartphone className="w-5 h-5" /> },
    { name: "Python", level: 70, icon: <Brain className="w-5 h-5" /> },
    { name: "TypeScript", level: 85, icon: <Code className="w-5 h-5" /> },
    { name: "MongoDB/PostgreSQL", level: 80, icon: <Database className="w-5 h-5" /> }
  ];

  const learning = [
    { name: "Ciberseguridad", progress: 60, icon: <Shield className="w-4 h-4" /> },
    { name: "Desarrollo con AI", progress: 40, icon: <Brain className="w-4 h-4" /> },
    { name: "Python Avanzado", progress: 75, icon: <Zap className="w-4 h-4" /> }
  ];

  if (showBlog) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/90 backdrop-blur-sm' : 'bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <button 
                onClick={() => setShowBlog(false)}
                className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent"
              >
                Brandon Stiven
              </button>
              <div className="flex space-x-6">
                <button 
                  onClick={() => setShowBlog(false)}
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  Volver al Portfolio
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">
                  Blog
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Compartiendo experiencias, aprendizajes y reflexiones sobre desarrollo, ciberseguridad y tecnología.
              </p>
            </div>

            <div className="grid gap-8">
              {blogPosts.map((post, index) => (
                <article key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(post.date).toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                      <span className="ml-4">{post.readTime} de lectura</span>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white mb-3 hover:text-green-400 transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <button className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors font-medium">
                    Leer más
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/90 backdrop-blur-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">
              Brandon Stiven
            </div>
            <div className="hidden md:flex space-x-8">
              {[
                { name: 'Inicio', id: 'home' },
                { name: 'Sobre mí', id: 'about' },
                { name: 'Proyectos', id: 'projects' },
                { name: 'Blog', id: 'blog' },
                { name: 'Contacto', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    if (item.name === 'Blog') setShowBlog(true);
                    else scrollToSection(item.id);
                  }}
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-green-900/20"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Brandon <span className="bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">Stiven</span>
          </h1>
          <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-12">
            {currentText}
            <span className="animate-pulse">|</span>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Desarrollador Full Stack especializado en crear soluciones digitales innovadoras. 
            Actualmente trabajando como freelance con clientes chilenos y expandiendo mis conocimientos 
            en ciberseguridad e inteligencia artificial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-green-600 rounded-lg font-semibold hover:from-purple-700 hover:to-green-700 transition-all transform hover:scale-105"
            >
              Ver Proyectos
            </button>
            <button 
              onClick={downloadCV}
              className="px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:border-green-400 transition-colors"
            >
              Descargar CV
            </button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Sobre <span className="text-green-400">mí</span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400">Mi Historia</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Soy un desarrollador Full Stack apasionado por crear soluciones tecnológicas que realmente impacten. 
                Graduado del bootcamp de MindHub y con múltiples certificaciones de Udemy, he desarrollado expertise 
                en React, Next.js, React Native, Node.js y Python.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Actualmente trabajo como freelance desarrollando sistemas para clientes en Chile, lo que me ha 
                permitido trabajar en proyectos diversos como sistemas de gestión, dashboards analíticos y 
                aplicaciones móviles.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                En mi tiempo libre, estoy expandiendo mis conocimientos en ciberseguridad e inteligencia artificial, 
                áreas que considero fundamentales para el futuro del desarrollo tecnológico.
              </p>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 text-green-400">Actualmente Aprendiendo:</h4>
                <div className="space-y-3">
                  {learning.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        {item.icon}
                        <span className="ml-2 text-gray-300">{item.name}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-700 rounded-full h-2 mr-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-green-500 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-400">{item.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400">Habilidades Técnicas</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      {skill.icon}
                      <span className="ml-3 text-gray-300">{skill.name}</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-700 rounded-full h-3 mr-3">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-green-500 h-3 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-400 w-8">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
                <h4 className="text-lg font-semibold mb-3 text-green-400">Experiencia Actual</h4>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 animate-pulse"></div>
                  <div>
                    <h5 className="font-semibold text-white">Desarrollador Freelance</h5>
                    <p className="text-gray-400 text-sm mb-2">2023 - Presente</p>
                    <p className="text-gray-300 text-sm">
                      Desarrollo de sistemas web y móviles para clientes chilenos. 
                      Especializado en React, Next.js y React Native.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4 bg-gray-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Mis <span className="text-purple-400">Proyectos</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-purple-600/80 text-white text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-green-400 mb-2">Características:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.map((feature, idx) => (
                        <div key={idx} className="text-xs text-gray-400 flex items-center">
                          <div className="w-1 h-1 bg-purple-400 rounded-full mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <a 
                      href={project.demoUrl}
                      className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Demo
          </a>
          <a
                      href={project.githubUrl}
                      className="px-4 py-2 border border-gray-600 hover:border-green-400 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                    >
                      <Github className="w-4 h-4" />
          </a>
        </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            ¿Tienes un <span className="text-green-400">proyecto</span> en mente?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Estoy disponible para proyectos freelance y oportunidades de colaboración.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:stiv3ncruz@gmail.com"
              className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-green-600 rounded-lg font-semibold hover:from-purple-700 hover:to-green-700 transition-all transform hover:scale-105"
            >
              <Mail className="w-5 h-5 mr-2" />
              Enviar Email
        </a>
        <a
              href="https://www.linkedin.com/in/brandon-stiven-segura-cruz-374a64184/"
          target="_blank"
          rel="noopener noreferrer"
              className="flex items-center px-6 py-3 border border-gray-600 rounded-lg font-semibold hover:border-green-400 transition-colors"
            >
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
        </a>
        <a
              href="https://github.com/BstivenCruz"
          target="_blank"
          rel="noopener noreferrer"
              className="flex items-center px-6 py-3 border border-gray-600 rounded-lg font-semibold hover:border-green-400 transition-colors"
            >
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Brandon Stiven Segura Cruz. Desarrollado con Next.js y desplegado en Vercel.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
