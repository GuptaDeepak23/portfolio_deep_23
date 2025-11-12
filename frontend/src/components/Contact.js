import React, { useEffect, useRef, useState } from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { portfolioData } from '../mock';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const sectionRef = useRef(null);
  const { personal } = portfolioData;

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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - in real app, this would send to backend
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: 'text-cyan-600 dark:text-cyan-400'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'Connect with me',
      href: personal.linkedin,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'View my code',
      href: personal.github,
      color: 'text-gray-700 dark:text-gray-300'
    }
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-6 text-center">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-cyan-600 dark:bg-cyan-400 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.title}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block transition-all duration-500 transform hover:translate-x-2 ${
                      isVisible
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-10'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <Card className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 hover:border-cyan-600 dark:hover:border-cyan-400 transition-colors duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <Icon className={`h-6 w-6 ${method.color}`} />
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {method.title}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {method.value}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                );
              })}
            </div>

            {/* Contact Form */}
            <Card className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 dark:text-white">
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:border-cyan-600 dark:focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:border-cyan-600 dark:focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:border-cyan-600 dark:focus:border-cyan-400 resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white hover:scale-105 transition-all duration-300"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
