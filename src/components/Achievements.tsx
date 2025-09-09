import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, AlignCenterVertical as Certificate, Users, Code, Star } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Runner – Hacksphere\'2k25',
      description: 'Secured second position in the prestigious hackathon competition',
      icon: Trophy,
      category: 'Competition',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      title: '3rd Prize – HCS Coding Competition 2024',
      description: 'Achieved third place in the competitive programming contest',
      icon: Code,
      category: 'Competition',
      color: 'from-bronze-400 to-orange-600',
    },
  ];

  const certifications = [
    {
      title: 'NPTEL – Privacy & Security in Online Social Media',
      issuer: 'NPTEL',
      icon: Certificate,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'MongoDB – Associate Developer',
      issuer: 'MongoDB University',
      icon: Certificate,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const roles = [
    {
      title: 'Technical Head – AI Association',
      description: 'Leading technical initiatives and organizing AI-related events',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Placement Coordinator – AIML Dept.',
      description: 'Coordinating placement activities for AIML department students',
      icon: Star,
      color: 'from-indigo-500 to-blue-500',
    },
    {
      title: 'Class Representative – AIML B',
      description: 'Representing class interests and facilitating communication',
      icon: Users,
      color: 'from-teal-500 to-cyan-500',
    },
    {
      title: 'Rotaract Member',
      description: 'Active member contributing to community service initiatives',
      icon: Award,
      color: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Achievements & Recognition</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Recognition of my dedication to excellence in academics, competitions, and leadership roles.
          </p>
        </motion.div>

        {/* Competition Achievements */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-gray-800 mb-8"
          >
            Competition Achievements
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-20 bg-gradient-to-r ${achievement.color} flex items-center justify-center`}>
                  <achievement.icon className="w-10 h-10 text-white" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-bold text-gray-800">{achievement.title}</h4>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                      {achievement.category}
                    </span>
                  </div>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-gray-800 mb-8"
          >
            Certifications
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-20 bg-gradient-to-r ${cert.color} flex items-center justify-center`}>
                  <cert.icon className="w-10 h-10 text-white" />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{cert.title}</h4>
                  <p className="text-gray-600">Issued by {cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership Roles */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-gray-800 mb-8"
          >
            Leadership & Professional Roles
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className={`h-16 bg-gradient-to-r ${role.color} flex items-center justify-center`}>
                  <role.icon className="w-8 h-8 text-white" />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-800 mb-2">{role.title}</h4>
                  <p className="text-xs text-gray-600">{role.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;