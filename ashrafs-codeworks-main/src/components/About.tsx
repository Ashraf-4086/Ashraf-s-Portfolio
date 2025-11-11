import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Award, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const experiences = [
    {
      icon: GraduationCap,
      title: "Education",
      subtitle: "B.Tech - Computer Science",
      description: "Vignan University, Graduating 2026",
      details: "Comprehensive study in algorithms, data structures, software engineering, and system design."
    },
    {
      icon: Building2,
      title: "Microsoft Azure Internship",
      subtitle: "4 Weeks Program",
      description: "Machine Learning with Edunet Foundation",
      details: "Gained practical experience in cloud computing, ML algorithms, and Azure platform services."
    },
    {
      icon: Award,
      title: "Achievements",
      subtitle: "Academic Excellence",
      description: "Strong Academic Performance",
      details: "Consistent performance in core computer science subjects with focus on practical applications."
    }
  ];


  return (
    <section id="about" className="section-container">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <Card className="card-glass card-hover">
            <CardContent className="p-8">
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Highly motivated final-year Computer Science student with strong skills in 
                  <span className="text-primary font-medium"> Java</span> and 
                  <span className="text-primary font-medium"> full-stack web development</span>. 
                  Seeking a Software Engineer or Full-Stack Developer position to build innovative 
                  applications and contribute to a dynamic team.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  My passion lies in creating efficient, scalable solutions that solve real-world problems. 
                  I thrive in collaborative environments and am always eager to learn new technologies 
                  and methodologies that push the boundaries of what's possible in software development.
                </p>
                <a
                  href="/resume.docx"
                  download
                  className="btn-hero inline-flex items-center justify-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <Card className="card-glass card-hover h-full">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full mb-4"
                    >
                      <Icon className="h-8 w-8 text-primary" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                    <p className="text-primary font-medium mb-2">{exp.subtitle}</p>
                    <p className="text-muted-foreground font-medium mb-3">{exp.description}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.details}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
