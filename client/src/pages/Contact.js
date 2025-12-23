import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
// backend removed — simulate submit locally

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000/contacts';

    try {
      const resp = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!resp.ok) {
        // fallback to local saving
        throw new Error('Backend returned non-OK');
      }

      await resp.json();
      setSuccess(true);
      setFormData({ name: '', subject: '', message: '' });
    } catch (err) {
      // if backend fails, save locally so user doesn't lose data
      try {
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push({ ...formData, createdAt: new Date().toISOString(), _savedLocally: true });
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        setSuccess(true);
        setFormData({ name: '', subject: '', message: '' });
      } catch (lsErr) {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: HiMail,
      title: 'Email',
      value: 'chinnuramesh836@gmail.com',
      link: 'mailto:chinnuramesh836@gmail.com'
    },
    {
      icon: HiPhone,
      title: 'Phone',
      value: '+91 7601069704',
      link: 'tel:+917601069704'
    },
    {
      icon: HiLocationMarker,
      title: 'Location',
      value: 'Guntur, Andhra Pradesh',
      link: null
    }
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Chinnu818', icon: <FaGithub /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rameshchavali818', icon: <FaLinkedin /> },
    { name: 'Twitter', url: 'https://x.com/hRmsh2', icon: <FaTwitter /> },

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
              Get In Touch
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              I'm always open to discussing new opportunities, interesting projects, 
              or just having a chat about technology and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-black">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Send a Message</h2>
              
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-black border border-white rounded-lg p-6 text-center"
                >
                  <HiCheckCircle className="h-12 w-12 text-white mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Message Sent Successfully!</h3>
                  <p className="text-gray-300 mb-4">Thank you for reaching out. I'll get back to you soon!</p>
                  <button
                    onClick={() => setSuccess(false)}
                                         className="px-6 py-2 bg-black border border-white text-white rounded-lg hover:bg-white hover:text-black transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-white focus:border-white transition-colors duration-200 bg-black text-white placeholder-gray-400"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                                          <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-white focus:border-white transition-colors duration-200 bg-black  text-white placeholder-gray-400"
                        placeholder="What's this about?"
                      />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                                              required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-white focus:border-white transition-colors duration-200 resize-none bg-black  text-white placeholder-gray-400"
                        placeholder="Tell me more about your project or inquiry..."
                    />
                  </div>

                  {error && (
                                         <div className="bg-black border border-white rounded-lg p-4">
                       <p className="text-white text-sm">{error}</p>
                     </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                                         className="w-full px-6 py-3 bg-black border border-white text-white rounded-lg hover:bg-white hover:text-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-black rounded-lg flex items-center justify-center border border-white">
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-400">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                                                     className="text-lg font-medium text-white hover:text-gray-300 transition-colors duration-200"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-lg font-medium text-white">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-2xl hover:scale-110 transition-all duration-200 border border-white group"
                      style={{ color: 'white' }}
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
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
