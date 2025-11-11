import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Cloud, Layers } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "Java", level: 90 },
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      icon: Layers,
      title: "Web Development",
      color: "from-green-500 to-green-600",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 80 },
        { name: "Responsive Design", level: 92 }
      ]
    },
    {
      icon: Database,
      title: "Databases",
      color: "from-purple-500 to-purple-600",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 82 },
        { name: "Database Design", level: 78 },
        { name: "Query Optimization", level: 75 }
      ]
    },
    {
      icon: Cloud,
      title: "Cloud & ML",
      color: "from-orange-500 to-orange-600",
      skills: [
        { name: "Microsoft Azure", level: 70 },
        { name: "Machine Learning Basics", level: 65 },
        { name: "Cloud Architecture", level: 68 },
        { name: "Algorithm Training", level: 72 }
      ]
    }
  ];

  return (
    <section id="skills" className="section-container bg-muted/30">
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
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels across different domains
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <Card className="card-glass card-hover h-full">
                  <CardContent className="p-6">
                    {/* Category Header */}
                    <div className="flex items-center mb-6">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg mr-4`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </motion.div>
                      <h3 className="text-xl font-semibold">{category.title}</h3>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 0.5, 
                            delay: categoryIndex * 0.1 + skillIndex * 0.1 
                          }}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="relative">
                            <Progress 
                              value={0} 
                              className="h-2 bg-secondary"
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ 
                                duration: 1.5, 
                                delay: categoryIndex * 0.2 + skillIndex * 0.1,
                                ease: "easeOut"
                              }}
                              className={`absolute top-0 left-0 h-2 bg-gradient-to-r ${category.color} rounded-full`}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <h3 className="text-xl font-semibold mb-4">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Git & GitHub', 'REST APIs', 'JSON', 'Postman', 'VS Code', 'Agile Methodology', 'Problem Solving', 'Team Collaboration'].map((tech, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;