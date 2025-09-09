import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';

const Resume = () => {
  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = '/Vishal_Bharath_Resume_New (1).pdf';
    link.download = 'Vishal_Bharath_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Resume</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Download my complete resume or view it online to learn more about my experience and qualifications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Resume Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </button>
            <a
              href="/Vishal_Bharath_Resume_New (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-200"
            >
              <Eye className="w-5 h-5" />
              View Online
            </a>
          </motion.div>

          {/* Resume Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-xl shadow-lg overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
              <div className="flex items-center justify-center">
                <FileText className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">Vishal Bharath R - Resume</h3>
              </div>
            </div>
            
            <div className="p-8">
              <div className="aspect-[8.5/11] bg-white rounded-lg shadow-inner flex items-center justify-center">
                <iframe
                  src="/Vishal_Bharath_Resume_New (1).pdf"
                  className="w-full h-full rounded-lg"
                  title="Resume Preview"
                />
              </div>
            </div>
          </motion.div>

          {/* Resume Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 grid md:grid-cols-3 gap-6"
          >
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">8.02</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">CGPA</h4>
              <p className="text-gray-600 text-sm">Current academic performance</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">5+</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Projects</h4>
              <p className="text-gray-600 text-sm">Completed technical projects</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Internships</h4>
              <p className="text-gray-600 text-sm">Professional experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;