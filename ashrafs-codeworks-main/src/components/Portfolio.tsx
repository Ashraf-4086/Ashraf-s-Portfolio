import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Car, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Portfolio = () => {
  const mainProject = {
    title: "Ignite Development - ADAS",
    subtitle: "Advanced Driver Assistive System",
    description: "A comprehensive ADAS solution built with the MERN stack, integrating machine learning algorithms for real-time driver assistance and safety features.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Machine Learning", "Computer Vision"],
    features: [
      "Real-time object detection and collision warning",
      "Lane departure warning system",
      "Driver drowsiness detection",
      "Adaptive cruise control simulation",
      "Comprehensive dashboard with analytics",
      "RESTful API for data management"
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    status: "Completed",
    category: "Full-Stack Development"
  };

  const futureProjects = [
    {
      title: "E-Commerce Platform",
      description: "Modern e-commerce solution with payment integration",
      technologies: ["React", "Node.js", "Stripe", "PostgreSQL"],
      status: "Planning"
    },
    {
      title: "Task Management System",
      description: "Collaborative project management tool",
      technologies: ["React", "Express", "Socket.io", "MongoDB"],
      status: "In Progress"
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat with AI integration",
      technologies: ["React", "WebSocket", "OpenAI API", "Redis"],
      status: "Concept"
    }
  ];

  return (
    <section id="portfolio" className="section-container bg-muted/30">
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
            My <span className="text-gradient">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing my featured project and upcoming developments in full-stack development
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Card className="card-glass overflow-hidden">
            <div className="md:flex">
              {/* Project Image */}
              <div className="md:w-1/2">
                <div className="relative h-64 md:h-full bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <motion.div
                    initial={{ scale: 1.1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    <img
                      src={mainProject.image}
                      alt={mainProject.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent flex items-end p-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="flex items-center space-x-2"
                    >
                      <Car className="h-6 w-6 text-white" />
                      <span className="text-white font-medium">{mainProject.category}</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="md:w-1/2 p-8">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-success/20 text-success text-sm font-medium rounded-full mb-3">
                      {mainProject.status}
                    </span>
                    <h3 className="text-2xl font-bold mb-2">{mainProject.title}</h3>
                    <p className="text-primary font-medium mb-4">{mainProject.subtitle}</p>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {mainProject.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {mainProject.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {mainProject.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-start text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <Button className="btn-hero">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Project
                    </Button>
                    <Button variant="outline">
                      <Github className="mr-2 h-4 w-4" />
                      Source Code
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Future Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Upcoming Projects</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {futureProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -5 }}
              >
                <Card className="card-glass card-hover h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg"
                      >
                        <Plus className="h-6 w-6 text-primary" />
                      </motion.div>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        project.status === 'Planning' ? 'bg-yellow-500/20 text-yellow-600' :
                        project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-600' :
                        'bg-gray-500/20 text-gray-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold mb-2">{project.title}</h4>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;