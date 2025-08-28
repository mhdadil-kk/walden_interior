'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden" ref={ref}>
      {/* Gradient line at the top */}
      <div className="h-1 bg-walden-gradient"></div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h3 className="text-3xl font-bold mb-4">
              <span className="bg-walden-gradient bg-clip-text text-transparent">
                Walden Interior
              </span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Creating beautiful, functional spaces that inspire and reflect your unique style. 
              Transform your environment with our expert interior design services.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-walden-gradient transition-all duration-300 hover:scale-110 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-semibold mb-6 relative">
              Services
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-walden-gradient"></div>
            </h4>
            <ul className="space-y-3 text-gray-300">
              {['Interior Design', 'Space Planning', 'Custom Furniture', '3D Visualization', 'Consultation'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-walden-soft-pink transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-semibold mb-6 relative">
              Contact
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-walden-gradient"></div>
            </h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-walden-soft-pink" />
                <a href="mailto:hello@waldeninterior.com" className="hover:text-walden-soft-pink transition-colors duration-300">
                  hello@waldeninterior.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-walden-soft-pink" />
                <a href="tel:+1234567890" className="hover:text-walden-soft-pink transition-colors duration-300">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-walden-soft-pink mt-0.5" />
                <span>
                  123 Design Street<br />
                  Creative City, CC 12345
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-gray-400 text-sm">
            © 2023 Walden Interior. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-walden-soft-pink transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-walden-soft-pink transition-colors duration-300">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}