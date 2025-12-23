import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Education', id: 'education' },
    { name: 'Projects', id: 'projects' },
    { name: 'Work', id: 'work' },
    { name: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Chinnu818', icon: <FaGithub /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rameshchavali818', icon: <FaLinkedin /> },
    { name: 'Twitter', url: 'https://x.com/hRmsh2', icon: <FaTwitter /> },

  ];

  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="container-max">
        {/* Main Footer Content */}
        <div className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-xl font-bold">Portfolio</span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Full-stack developer passionate about creating innovative web solutions 
                and turning ideas into reality through clean, efficient code.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-lg transition-all duration-200 border border-white group"
                    style={{ color: 'white' }}
                    title={social.name}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#D328E5';
                      e.currentTarget.style.borderColor = '#D328E5';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'black';
                      e.currentTarget.style.borderColor = 'white';
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-200 cursor-pointer"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-300">
                <p>chinnuramesh836@gmail.com</p>
                <p>+91 7601069704</p>
                <p>Guntur, Andhra Pradesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Ramesh Portfolio. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 cursor-pointer">
                Privacy Policy
              </a>
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 cursor-pointer">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
