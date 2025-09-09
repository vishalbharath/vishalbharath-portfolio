import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Brain, Shield, FileText, Printer, Sparkles } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Text Data Analysis (ML)',
      description: 'Offensive language detection system for content moderation using machine learning algorithms.',
      icon: Brain,
      technologies: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn'],
      github: 'https://github.com/vishalbharath/Text-data-analysis',
      live: null,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Skin Cancer Prediction (DL)',
      description: 'Deep learning model for classifying skin lesions to assist in early cancer detection.',
      icon: Shield,
      technologies: ['Python', 'TensorFlow', 'Deep Learning', 'Computer Vision'],
      github: 'https://github.com/vishalbharath/Skin-Cancer-Prediction',
      live: null,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'AI Interview Preparation Tool',
      description: 'Full-stack application with ATS-ready resume builder and mock interview functionality.',
      icon: FileText,
      technologies: ['React', 'Node.js', 'MongoDB', 'AI/ML'],
      github: 'https://github.com/jeyachandranj/AI-Interview-Preparation-Tool',
      live: null,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'CosuAI – Resume & Cover Letter Generator',
      description: 'AI-powered platform for generating professional resumes and cover letters.',
      icon: Sparkles,
      technologies: ['React', 'AI/ML', 'Node.js', 'MongoDB'],
      github: 'https://github.com/vishalbharath/CosuAi',
      live: null,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'ACR Prints Website',
      description: 'Responsive full-stack website for printing services built with Tailwind CSS.',
      icon: Printer,
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      github: 'https://github.com/pradeepan02/ACR_prints',
      live: null,
      color: 'from-indigo-500 to-blue-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in AI/ML, full-stack development, and problem-solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Project Header */}
              <div className={`h-32 bg-gradient-to-r ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <project.icon className="w-16 h-16 text-white opacity-80" />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/vishalbharath"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Github className="w-5 h-5" />
            View More Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;