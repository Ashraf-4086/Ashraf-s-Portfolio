import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Code, Brain, Smartphone, Database, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Design & Development",
      description: "Modern, responsive websites using MERN stack",
      features: [
        "Responsive Design",
        "Modern UI/UX",
        "SEO Optimized",
        "Fast Loading"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Code,
      title: "Full-Stack Solutions",
      description: "End-to-end web applications with clean UI/UX",
      features: [
        "Frontend Development",
        "Backend APIs",
        "Database Design",
        "User Authentication"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Brain,
      title: "Machine Learning Applications",
      description: "Algorithm training & experimentation",
      features: [
        "Data Analysis",
        "Model Training",
        "Algorithm Implementation",
        "Performance Optimization"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Development",
      description: "Progressive web apps that work on all devices",
      features: [
        "Cross-Platform",
        "Offline Support",
        "Push Notifications",
        "App-like Experience"
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Efficient data storage and management systems",
      features: [
        "Database Design",
        "Query Optimization",
        "Data Migration",
        "Backup Solutions"
      ],
      color: "from-red-500 to-red-600"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed and efficiency improvements for applications",
      features: [
        "Code Optimization",
        "Load Time Reduction",
        "Memory Management",
        "Scalability Planning"
      ],
      color: "from-yellow-500 to-yellow-600"
    }
  ];

  return (
    <section id="services" className="section-container">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What I Can <span className="text-gradient">Do</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive development services tailored to bring your ideas to life with modern technologies and best practices
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="card-glass card-hover h-full group">
                  <CardContent className="p-6">
                    {/* Service Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl mb-4 group-hover:shadow-lg transition-shadow duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </motion.div>

                    {/* Service Title */}
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Service Features */}
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1 + featureIndex * 0.05 
                          }}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3 flex-shrink-0`}></div>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to bring your ideas to life? Let's work together to create something amazing.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-hero"
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;