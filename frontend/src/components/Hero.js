import React, { useEffect, useState } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-br from-white via-gray-50 to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-cyan-950">
      <div className="max-w-5xl mx-auto text-center">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-gray-900 dark:text-white mb-6 tracking-tight">
            {personal.name}
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-cyan-600 dark:text-cyan-400 mb-8">
            {personal.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            {personal.tagline}
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center space-x-6 mb-12">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Button
                variant="outline"
                size="icon"
                className="w-12 h-12 border-gray-300 dark:border-gray-700 hover:border-cyan-600 dark:hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <Github className="h-5 w-5 text-gray-700 dark:text-gray-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />
              </Button>
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Button
                variant="outline"
                size="icon"
                className="w-12 h-12 border-gray-300 dark:border-gray-700 hover:border-cyan-600 dark:hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <Linkedin className="h-5 w-5 text-gray-700 dark:text-gray-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />
              </Button>
            </a>
            <a href={`mailto:${personal.email}`} className="group">
              <Button
                variant="outline"
                size="icon"
                className="w-12 h-12 border-gray-300 dark:border-gray-700 hover:border-cyan-600 dark:hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <Mail className="h-5 w-5 text-gray-700 dark:text-gray-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />
              </Button>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              onClick={() => scrollToAbout()}
              className="bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white px-8 py-6 text-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
            >
              View My Work
            </Button>
            {/* <Button
              onClick={() => {
                const link = document.createElement('a');
                link.href = personal.resumeUrl;
                link.download = './portfolieveloper1.pdf.pdf';
                link.click();
              }}
              variant="outline"
              className="border-gray-300 dark:border-gray-700 hover:border-cyan-600 dark:hover:border-cyan-400 px-8 py-6 text-lg hover:scale-105 transition-all duration-300"
            >
              Download Resume
            </Button> */}
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToAbout}
          className="animate-bounce hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300"
          aria-label="Scroll to content"
        >
          <ChevronDown className="h-8 w-8 text-gray-400 dark:text-gray-600" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
