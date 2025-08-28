'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Home, Layout, Sofa, Cuboid as Cube } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Interior Design',
    description: 'Complete interior design solutions that reflect your personal style and enhance your living experience.',
  },
  {
    icon: Layout,
    title: 'Space Planning',
    description: 'Optimize your space with strategic planning that maximizes functionality and flow.',
  },
  {
    icon: Sofa,
    title: 'Custom Furniture',
    description: 'Bespoke furniture pieces designed and crafted specifically for your unique space and needs.',
  },
  {
    icon: Cube,
    title: '3D Visualization',
    description: 'Photorealistic 3D renderings to help you visualize your space before implementation.',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="bg-walden-gradient bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive interior design services tailored to bring your vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-walden-soft-pink/30 hover:bg-gradient-to-br hover:from-white hover:to-walden-soft-pink/5">
                <div className="absolute inset-0 bg-walden-gradient opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-walden-gradient rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 group-hover:text-walden-purple transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}