import React from 'react';
import { motion } from 'framer-motion';
import { Building, Calendar, MapPin, Briefcase } from 'lucide-react';

const Internships = () => {
  const internships = [
    {
      company: 'Shinelogics',
      role: 'Full Stack Intern',
      period: '2024',
      location: 'Remote',
      description: 'Developed Resume Builder & AI Interview Tool using full-stack technologies.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AI/ML'],
      achievements: [
        'Built comprehensive resume builder with ATS optimization',
        'Implemented AI-powered interview preparation system',
        'Developed responsive user interface with modern design',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      company: 'Generative AI Consortium',
      role: 'AI Engineer Intern',
      period: '2024',
      location: 'Remote',
      description: 'Worked on AI/ML & Generative AI applications for various use cases.',
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'Generative AI'],
      achievements: [
        'Developed generative AI models for content creation',
        'Implemented machine learning algorithms for data analysis',
        'Collaborated on AI research and development projects',
      ],
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="internships" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            My internship experiences have provided me with hands-on exposure to real-world projects and industry best practices.
          </p>
        </motion.div>

        <div className="space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="md:flex">
                {/* Company Info */}
                <div className={`md:w-1/3 bg-gradient-to-br ${internship.color} p-8 text-white`}>
                  <div className="flex items-center mb-4">
                    <Building className="w-8 h-8 mr-3" />
                    <h3 className="text-2xl font-bold">{internship.company}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2 opacity-80" />
                      <span className="font-semibold">{internship.role}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2 opacity-80" />
                      <span>{internship.period}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2 opacity-80" />
                      <span>{internship.location}</span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {internship.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Experience Details */}
                <div className="md:w-2/3 p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {internship.description}
                  </p>

                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Achievements</h4>
                  <ul className="space-y-3">
                    {internship.achievements.map((achievement, achievementIndex) => (
                      <motion.li
                        key={achievementIndex}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: (index * 0.2) + (achievementIndex * 0.1) }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;