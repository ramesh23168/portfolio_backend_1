import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/profile-image.jpg';

const Home = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  const roles = [
    "Full Stack Developer",
    "UI/UX Designer",
    "Web Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 2000); // Change every 2 seconds

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
         <div className="pt-32">
      {/* Hero Section */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {/* Left side - About Me */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xl text-gray-300 mb-4"
              >
                Hello, It's Me
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-white mb-6"
              >
                Ramesh
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-2xl text-gray-300 mb-6"
              >
                And I'm a{' '}
                <span style={{ color: '#D328E5' }}>
                  <motion.span
                    key={currentRoleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                  >
                    {roles[currentRoleIndex]}
                  </motion.span>
                </span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-gray-300 mb-8 leading-relaxed"
              >
                I am a Full Stack Developer with experience in building scalable web applications using technologies like React, Node.js, and MongoDB. I specialize in developing responsive front-end interfaces, creating robust RESTful APIs, integrating databases, and deploying applications to cloud platforms such as AWS and Vercel.
              </motion.p>

                             {/* Social Media Icons */}
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6, delay: 0.6 }}
                 className="flex space-x-4 mb-8"
               >
                                                                       <a
                     href="https://github.com/Chinnu818"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="w-12 h-12 rounded-full bg-white/10 transition-all duration-300 flex items-center justify-center cursor-pointer border border-white/20 hover:scale-110 group"
                     style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = '#D328E5'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                   >
                                          <FaGithub className="text-white text-xl transition-colors duration-300" />
                   </a>
                                     <a
                     href="https://www.linkedin.com/in/rameshchavali818"
                          target="_blank"
                          rel="noopener noreferrer"
                     className="w-12 h-12 rounded-full bg-white/10 transition-all duration-300 flex items-center justify-center cursor-pointer border border-white/20 hover:scale-110 group"
                     style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = '#D328E5'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                        >
                                          <FaLinkedin className="text-white text-xl transition-colors duration-300" />
                        </a>
                        <a
                     href="https://x.com/hRmsh2"
                          target="_blank"
                          rel="noopener noreferrer"
                     className="w-12 h-12 rounded-full bg-white/10 transition-all duration-300 flex items-center justify-center cursor-pointer border border-white/20 hover:scale-110 group"
                     style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                     onMouseEnter={(e) => e.target.style.backgroundColor = '#D328E5'}
                     onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                        >
                                          <FaTwitter className="text-white text-xl transition-colors duration-300" />
                        </a>

                </motion.div>

                             {/* Call to Action Button */}
               <motion.button
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6, delay: 0.7 }}
                 className="relative px-6 py-2 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 overflow-hidden"
                 style={{ backgroundColor: '#D328E5' }}
                 onClick={() => {
                   // Create a temporary link element to download the resume
                   const link = document.createElement('a');
                   link.href = '/Ramesh_Resume_New.pdf'; // Your actual resume file
                   link.download = 'Ramesh_Resume_New.pdf';
                   document.body.appendChild(link);
                   link.click();
                   document.body.removeChild(link);
                 }}
               >
                 {/* Glowing effect around the button */}
                 <div className="absolute -inset-1 bg-gradient-to-r from-[#D328E5] to-[#D328E5] rounded-full blur-lg opacity-75 animate-pulse"></div>
                 
                 {/* Main button background */}
                 <div className="relative bg-[#D328E5] rounded-full px-6 py-2">
                   <span className="relative z-10 text-white font-semibold">Download CV</span>
               </div>
                 </motion.button>
            </div>

            {/* Right side - Profile Image */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                                 className="w-96 h-96 mx-auto relative"
              >
                                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-full bg-[#D328E5] blur-lg opacity-50 animate-pulse"></div>
                

                
                {/* Main profile circle */}
                <div className="relative w-full h-full bg-black rounded-full flex items-center justify-center border-2 border-gray-800 shadow-2xl overflow-hidden">
                   <img 
                     src={profileImage} 
                     alt="Ramesh Chavali" 
                     className="w-full h-full object-cover rounded-full"
                     onError={(e) => {
                       e.target.style.display = 'none';
                       e.target.nextSibling.style.display = 'flex';
                     }}
                   />
                   <div className="text-white text-6xl hidden">👨‍💻</div>
                 </div>

                
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
