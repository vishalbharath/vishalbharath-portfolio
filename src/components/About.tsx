import React from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Database, Users } from 'lucide-react';

const About = () => {
  const interests = [
    { icon: Brain, title: 'AI & Machine Learning', description: 'Passionate about developing intelligent systems' },
    { icon: Code, title: 'Full Stack Development', description: 'Building end-to-end web applications' },
    { icon: Database, title: 'Data Analysis', description: 'Extracting insights from complex datasets' },
    { icon: Users, title: 'Problem Solving', description: 'Creating solutions for real-world challenges' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-4">
                <img
                  src="/IMG_6976.jpg"
                  alt="Vishal Bharath R"
                  className="w-full h-full rounded-xl object-cover shadow-lg"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Passionate about Technology & Innovation
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm currently pursuing B.Tech in Artificial Intelligence and Machine Learning at Kongu Engineering College 
              with a CGPA of 8.02. My journey in technology is driven by curiosity and a desire to create meaningful 
              solutions that make a difference.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              With experience in full-stack development and AI/ML, I've worked on various projects ranging from 
              web applications to machine learning models. I believe in continuous learning and staying updated 
              with the latest technological advancements.
            </p>

            {/* Areas of Interest */}
            <div className="grid grid-cols-2 gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <interest.icon className="w-8 h-8 text-blue-600 mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-1">{interest.title}</h4>
                  <p className="text-sm text-gray-600">{interest.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;