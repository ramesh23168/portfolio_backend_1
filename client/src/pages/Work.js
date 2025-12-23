import React from 'react';
import { motion } from 'framer-motion';
import { HiBriefcase, HiLocationMarker, HiStar } from 'react-icons/hi';
import { SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTailwindcss, SiAmazonaws, SiMaterialdesign, SiPostgresql, SiPhp } from "react-icons/si";

import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

const Work = () => {
  const workExperience = [
    {
      title: "MERN Stack Developer Intern",
      company: "Navikshaa Technologies",
      period: "May 2025 – Dec 2025",
      location: "On site - Bangalore",
      description: "Collaborating with cross-functional teams to design and develop dynamic, user-focused web applications using the MERN stack. Built reusable React components and implemented RESTful APIs with Node.js and Express.js for efficient data handling. Integrated MongoDB for scalable and reliable data management, while leveraging Tailwind CSS to deliver responsive and consistent UI designs.",
      achievements: [
        "Collaborating with cross-functional teams to design and develop dynamic web applications",
        "Built reusable React components for improved development efficiency",
        "Implemented RESTful APIs with Node.js and Express.js for efficient data handling",
        "Integrated MongoDB for scalable and reliable data management",
        "Leveraged Tailwind CSS to deliver responsive and consistent UI designs"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      type: "Internship"
    },
    {
      title: "Cloud Computing Intern",
      company: "APSSDC",
      period: "Jun 2023 – Aug 2023",
      location: "Remote",
      description: "Deployed and optimized scalable cloud infrastructure on AWS (EC2, RDS, S3), enhancing system availability and performance. Configured VPCs, IAM roles, and security groups to implement secure, role-based access control. Automated routine tasks with AWS Lambda and used CloudWatch for proactive monitoring to reduce downtime.",
      achievements: [
        "Deployed and optimized scalable cloud infrastructure on AWS (EC2, RDS, S3)",
        "Enhanced system availability and performance through cloud optimization",
        "Configured VPCs, IAM roles, and security groups for secure access control",
        "Automated routine tasks with AWS Lambda for improved efficiency",
        "Implemented CloudWatch monitoring to reduce system downtime"
      ],
      technologies: ["AWS", "EC2", "RDS", "S3", "Lambda", "VPC", "IAM", "CloudWatch"],
      type: "Internship"
    }
  ];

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
              Work Experience
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              My professional journey, achievements, and the impact I've made 
              in various organizations through technology and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Work Timeline */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <VerticalTimeline
            lineColor="#D328E5"
            className="custom-timeline"
          >
            {workExperience.map((job, index) => (
              <VerticalTimelineElement
                key={index}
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
                date={job.period}
                dateClassName="text-white font-bold"
                iconStyle={{
                  background: '#D328E5',
                  color: '#fff',
                  border: '3px solid #D328E5',
                  boxShadow: '0 0 20px rgba(211, 40, 229, 0.5)'
                }}
                icon={
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2, type: "spring", stiffness: 100 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-2xl"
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
                    {job.title}
                  </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
                    className="flex items-center text-white font-medium mb-2"
                  >
                    <HiBriefcase className="mr-2 h-5 w-5" />
                    {job.company}
          </motion.div>

              <motion.div
                    initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.25 }}
                viewport={{ once: true }}
                    className="flex items-center text-gray-400 text-sm mb-2"
                  >
                      <HiLocationMarker className="mr-2 h-4 w-4" />
                      {job.location}
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.3 }}
                    viewport={{ once: true }}
                    className="text-gray-300 mb-4 leading-relaxed"
                  >
                    {job.description}
                  </motion.p>

                  {/* Key Achievements */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.35 }}
                    viewport={{ once: true }}
                    className="mb-6"
                  >
                    <h4 className="font-semibold text-white mb-3 flex items-center">
                      <HiStar className="mr-2 h-5 w-5 text-yellow-500" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {job.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 + idx * 0.05 }}
                          viewport={{ once: true }}
                          className="text-gray-300 text-sm flex items-start"
                        >
                           <span className="text-white mr-2">•</span>
                           {achievement}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Technologies */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.4 }}
                    viewport={{ once: true }}
                  >
                                      <h4 className="font-semibold text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, idx) => (
                        <motion.span
                           key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.1 + idx * 0.05,
                            type: "spring",
                            stiffness: 200
                          }}
                          viewport={{ once: true }}
                          className="px-3 py-1 bg-black text-white text-sm rounded-full border border-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
                         >
                           {tech}
                        </motion.span>
                    ))}
                  </div>
                  </motion.div>

                  {/* Job Type Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.45 }}
                    viewport={{ once: true }}
                    className="mt-4"
                  >
                    <span className="inline-block bg-black text-white px-4 py-2 rounded-full text-sm font-medium border border-white">
                      {job.type}
                    </span>
                  </motion.div>
              </motion.div>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </section>

      {/* Tech Stack Icons */}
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
              Tech Stack
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Technologies and tools I've worked with in my professional experience.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8">
                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.1 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiReact className="text-6xl text-[#61DAFB] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">React.js</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.2 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiNodedotjs className="text-6xl text-[#339933] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">Node.js</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.3 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiExpress className="text-6xl text-white mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">Express.js</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.4 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiMongodb className="text-6xl text-[#47A248] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">MongoDB</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.5 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiTailwindcss className="text-6xl text-[#06B6D4] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">Tailwind CSS</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.6 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiAmazonaws className="text-6xl text-[#FF9900] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">AWS</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.7 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiJavascript className="text-6xl text-[#F7DF1E] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">JavaScript</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.8 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiMaterialdesign className="text-6xl text-[#0081CB] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">Material UI</span>
             </motion.div>

              <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 0.9 }}
                viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiPostgresql className="text-6xl text-[#336791] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">PostgreSQL</span>
             </motion.div>

                         <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: 1.0 }}
               viewport={{ once: true }}
               className="flex flex-col items-center p-6 bg-black rounded-xl border border-white hover:border-[#D328E5] transition-all duration-300 group"
             >
               <SiPhp className="text-6xl text-[#777BB4] mb-3 group-hover:scale-110 transition-transform duration-300" />
               <span className="text-white text-lg font-medium">PHP</span>
              </motion.div>


          </div>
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

export default Work;
