import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Target, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <main className="pt-24">
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="section-padding relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">About HIND IT</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Your trusted partner in technology solutions and security services in Una, Himachal Pradesh.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">Our Story</h2>
            <h3 className="text-4xl font-bold text-primary mb-6">Leading the Way in IT Excellence</h3>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                HIND IT was founded with a simple mission: to provide high-quality, reliable, and affordable technology services to the people and businesses of Una. Over the years, we have grown from a small repair shop into a comprehensive IT solutions provider.
              </p>
              <p>
                Our team of certified professionals brings decades of combined experience in hardware diagnostics, network architecture, and security systems. We pride ourselves on our 5-star reputation, built on the foundation of trust and technical excellence.
              </p>
              <p>
                Whether it's a student needing their laptop fixed for exams or a large corporation requiring a complex CCTV network, we approach every task with the same level of dedication and precision.
              </p>
            </div>
          </motion.div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" 
              alt="Team working" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <div className="text-4xl font-bold text-accent mb-1">10+</div>
              <div className="text-slate-500 font-bold uppercase tracking-wider text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding grid md:grid-cols-3 gap-12">
          {[
            { icon: Target, title: 'Our Mission', desc: 'To empower our community with seamless technology solutions that enhance productivity and security.' },
            { icon: Users, title: 'Our Vision', desc: 'To be the most trusted and innovative IT service provider in Himachal Pradesh, setting benchmarks for quality.' },
            { icon: Award, title: 'Our Values', desc: 'Integrity, technical excellence, and customer-first approach are the core pillars of everything we do.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-6">
                <item.icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Happy Clients', value: '500+' },
              { label: 'Repairs Done', value: '2500+' },
              { label: 'CCTV Installed', value: '150+' },
              { label: 'Google Rating', value: '5.0' }
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-slate-500 font-bold uppercase tracking-wider text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
