import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Code, Database, Wrench, Sparkles } from 'lucide-react';
import { Badge } from './ui/badge';
import { portfolioData } from '../mock';

const TechStack = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const { techStack } = portfolioData;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stackCategories = [
    {
      title: 'Frontend',
      icon: Code,
      items: techStack.frontend,
      color: 'text-cyan-600 dark:text-cyan-400'
    },
    {
      title: 'Backend & APIs',
      icon: Database,
      items: techStack.backend,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Tools & DevOps',
      icon: Wrench,
      items: techStack.tools,
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'AI & Automation',
      icon: Sparkles,
      items: techStack.ai,
      color: 'text-pink-600 dark:text-pink-400'
    }
  ];

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="py-24 px-6 bg-white dark:bg-gray-950"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-6 text-center">
            Tech Stack
          </h2>
          <div className="w-24 h-1 bg-cyan-600 dark:bg-cyan-400 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stackCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.title}
                  className={`bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-cyan-600 dark:hover:border-cyan-400 transition-all duration-500 transform hover:scale-105 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <Icon className={`h-6 w-6 ${category.color}`} />
                      <span className="text-xl text-gray-900 dark:text-white">
                        {category.title}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-cyan-600 dark:hover:border-cyan-400 transition-colors duration-300"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
