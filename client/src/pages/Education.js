import React from 'react';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiCalendar } from 'react-icons/hi';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Computer Science and Engineering",
      school: "SRM University AP - AMARAVATI",
      period: "2021 - 2025",
      description: "Focused on Computer Science fundamentals with emphasis on programming.",
      CGPA: "7.08/10",
      courses: ["Software Engineering", "Computer Networks", "Operating Systems"],
      specialization: ["Artificial Intelligence and Machine Learning" , "Data Structures and Algorithms"]
    },
    {
      degree: "Board of Intermediate Education",
      school: "Sri Chaitanya College - Guntur",
      period: "2019 - 2021",
      description: "Completed intermediate education with focus on Mathematics and Science.",
      CGPA: "8.26/10",
      courses: ["Mathematics", "Physics", "Chemistry"],
      specialization: ["Science Stream"]
    },
    {
      degree: "Secondary School Education",
      school: "City Public School - Guntur",
      period: "2019",
      description: "Completed secondary education with excellent academic performance.",
      CGPA: "9.7/10",
      courses: ["English", "Mathematics", "Science", "Social Studies"],
      specialization: ["General Studies"]
    }
  ];

  return (
    <div className="pt-16">
      {/* Education Timeline */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              <HiAcademicCap className="inline-block mr-3 text-white" />
              Educational Background
            </h2>
          </motion.div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-black rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 border border-white"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                    <p className="text-xl text-primary-400 mb-2">{edu.school}</p>
                    <p className="text-gray-300 mb-4">{edu.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-white mb-2">Key Courses:</h4>
                        <ul className="space-y-1">
                          {edu.courses.map((course, idx) => (
                            <li key={idx} className="text-gray-300 text-sm">• {course}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-2">Specialization:</h4>
                        <ul className="space-y-1">
                          {edu.specialization.map((spec, idx) => (
                            <li key={idx} className="text-gray-300 text-sm">• {spec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center md:text-right">
                    <div className="bg-black rounded-lg p-4 mb-4 border border-white">
                      <p className="text-2xl font-bold text-white">{edu.CGPA}</p>
                      <p className="text-sm text-white">CGPA</p>
                    </div>
                    <div className="flex items-center justify-center md:justify-end text-white">
                      <HiCalendar className="mr-2 h-5 w-5" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;
