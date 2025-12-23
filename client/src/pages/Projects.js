import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Static project for KYC Authentication
    const staticProjects = [
      {
        _id: 'kyc-auth-project',
        title: '3-Phase Authentication for KYC',
        description: 'Developed a secure 3-phase authentication system for Know Your Customer (KYC) processes, enhancing the verification of user identities through multi-layered security. Designed and implemented the Register and Login pages, ensuring a seamless user experience and secure authentication flow. Engineered the backend with Node.js and MongoDB, reducing user verification time and improving system reliability.',
        technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
        githubUrl: 'https://github.com/Chinnu818/3-phase-Authentication',
        liveUrl: '#',
      },
      {
        _id: 'agri-food-blockchain-project',
        title: 'AGRI-FOOD SUPPLY CHAIN TRACEABILITY USING BLOCKCHAIN',
        description: 'A blockchain-powered agri-food supply chain traceability system that ensures transparent tracking of food products from farm to table, enhancing accountability and trust through immutable records and decentralized verification mechanisms.',
        technologies: ['Blockchain', 'Smart Contracts', 'Web3', 'Solidity', 'React', 'Node.js'],
        githubUrl: 'https://github.com/Chinnu818/Agri-food-supply-chain-',
        liveUrl: '#',

      },
      {
        _id: 'ecommerce-frontend-project',
        title: 'E-Commerce Website (Frontend)',
        description: 'Built a responsive and modern e-commerce frontend interface using React.js and Tailwind CSS, with features like product listing, filtering, and cart functionality. Designed reusable UI components to streamline development and maintain consistent styling across the application. Focused on user experience and performance optimization, ensuring fast load times and intuitive navigation.',
        technologies: ['React.js', 'Tailwind CSS', 'JavaScript'],
        githubUrl: '#',
        liveUrl: '#',

      },
      {
        _id: 'deep-learning-reid-project',
        title: 'Lightweight Deep Learning Model for Object Re-Identification',
        description: 'Designed and implemented a lightweight deep learning model optimized for object re-identification tasks, focusing on efficient feature extraction and low-latency performance. The model enables accurate recognition of objects across non-overlapping camera views, making it suitable for real-time surveillance and smart city applications.',
        technologies: ['Python', 'TensorFlow', 'PyTorch', 'Computer Vision', 'Deep Learning', 'OpenCV'],
        githubUrl: 'https://github.com/Chinnu818/Job-seeker',
        liveUrl: '#',

      }
    ];

    // Display static projects
    setProjects(staticProjects);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="pt-16 section-padding">
        <div className="container-max text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          <p className="mt-4 text-white">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="section-padding bg-black">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              My Projects
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              A collection of my work showcasing various technologies,
              problem-solving approaches, and creative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Timeline */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <VerticalTimeline
            lineColor="#D328E5"
            className="custom-timeline"
          >
            {projects.map((project, index) => (
              <VerticalTimelineElement
                key={project._id}
                className="vertical-timeline-element--work"
                contentStyle={{
                  background: 'rgba(0, 0, 0, 0.9)',
                  color: '#fff',
                  border: '2px solid #D328E5',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(211, 40, 229, 0.3)'
                }}
                contentArrowStyle={{
                  borderRight: '7px solid #D328E5',
                  borderLeft: '7px solid transparent'
                }}
                date={index === 0 ? "2023" : index === 1 ? "2024" : "2025"}
                dateClassName="text-white font-bold"
                iconStyle={{
                  background: '#D328E5',
                  color: '#fff',
                  border: '3px solid #D328E5',
                  boxShadow: '0 0 20px rgba(211, 40, 229, 0.5)'
                }}
                icon={
                  <motion.div
                    initial={{ scale: 0.8, rotate: 0 }}
                    whileInView={{ scale: 1, rotate: 360 }}
                    transition={{
                      duration: 1.5,
                      delay: index * 0.2,
                      type: "spring",
                      stiffness: 100
                    }}
                    viewport={{ once: true }}
                    className="text-2xl flex items-center justify-center w-full h-full"
                  >

                  </motion.div>
                }
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 80
                  }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="w-full"
                >
                  <motion.h3
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    viewport={{ once: true }}
                    className="text-xl font-bold text-white mb-3 border-b border-gray-700 pb-2"
                  >
                    {project.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-300 mb-4 leading-relaxed"
                  >
                    {project.description}
                  </motion.p>

                  {/* Technologies */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.25 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-2 mb-4"
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.1 + techIndex * 0.05,
                          type: "spring",
                          stiffness: 200
                        }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-black text-white text-sm rounded-full hover:bg-white hover:text-black transition-all duration-300 border border-white hover:scale-105"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Project Links */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.3 }}
                    viewport={{ once: true }}
                    className="flex gap-3"
                  >
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg border border-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaGithub className="mr-2 h-4 w-4" />
                        Code
                      </motion.a>
                    )}
                  </motion.div>
                </motion.div>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </section>

      <style jsx>{`
        .custom-timeline .vertical-timeline-element-content {
          background: rgba(0, 0, 0, 0.9) !important;
          border: 2px solid #D328E5 !important;
          border-radius: 16px !important;
          box-shadow: 0 8px 32px rgba(211, 40, 229, 0.3) !important;
        }
        
        .custom-timeline .vertical-timeline-element-icon {
          background: #D328E5 !important;
          border: 3px solid #D328E5 !important;
          box-shadow: 0 0 20px rgba(211, 40, 229, 0.5) !important;
        }
        
        .custom-timeline .vertical-timeline-element-content-arrow {
          border-right: 7px solid #D328E5 !important;
        }
        
        .custom-timeline .vertical-timeline-element-date {
          color: white !important;
          font-weight: bold !important;
        }
      `}</style>
    </div>
  );
};

export default Projects;
