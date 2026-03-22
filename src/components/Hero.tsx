import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100/50 skew-x-[-12deg] translate-x-1/4" />
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="section-padding grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-bold mb-6">
            <Star className="w-4 h-4 fill-accent" />
            <span>5.0 Rated IT Service in Una</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary leading-[1.1] mb-6 tracking-tight">
            Empowering Your <span className="text-accent">Digital World</span> with Expert Care.
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
            From high-end laptop repairs to advanced CCTV security, HIND IT provides reliable, fast, and professional technology solutions for your home and business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="btn-primary flex items-center justify-center gap-2 group">
              Get Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/services" className="px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all flex items-center justify-center">
              Explore Services
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary">100%</span>
              <span className="text-sm text-slate-500">Satisfaction</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary">37+</span>
              <span className="text-sm text-slate-500">5-Star Reviews</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary">24/7</span>
              <span className="text-sm text-slate-500">Tech Support</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1581092921461-39b9d08a9b21?auto=format&fit=crop&q=80&w=800" 
              alt="IT Professional at work" 
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
          >
            <div className="bg-emerald-100 p-3 rounded-xl">
              <Shield className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Security First</p>
              <p className="text-lg font-bold text-primary">CCTV Solutions</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
          >
            <div className="bg-blue-100 p-3 rounded-xl">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fast Repair</p>
              <p className="text-lg font-bold text-primary">Express Service</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
