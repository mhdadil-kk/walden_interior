'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6758773/pexels-photo-6758773.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern Interior Design"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-walden-gradient rounded-2xl opacity-20"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="bg-walden-gradient bg-clip-text text-transparent">
                  About Us
                </span>
              </h2>
              <div className="w-20 h-1 bg-walden-gradient rounded-full"></div>
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                At Walden Interior, we believe that every space has the potential to inspire and transform lives. 
                Founded in 2023, our passion lies in creating environments that seamlessly blend functionality 
                with aesthetic beauty.
              </p>
              <p className="text-lg">
                Our approach is deeply personal and collaborative. We take the time to understand your unique 
                lifestyle, preferences, and aspirations, translating them into spaces that truly reflect who you are. 
                From concept to completion, we ensure every detail contributes to a harmonious and inspiring environment.
              </p>
              <p className="text-lg">
                Whether it's a cozy residential space or a dynamic commercial environment, we bring fresh perspectives, 
                innovative solutions, and unwavering attention to detail to every project we undertake.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {['Creative Excellence', 'Personal Approach', 'Quality Craftsmanship'].map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="px-4 py-2 bg-gradient-to-r from-walden-purple/10 to-walden-pink/10 rounded-full text-walden-purple font-medium"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}