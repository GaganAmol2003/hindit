import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <main className="pt-24">
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent" />
        </div>
        <div className="section-padding relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Professional IT and security solutions tailored to your specific requirements.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding space-y-32">
          {SERVICES.map((service, index) => {
            const IconComponent = (Icons as any)[service.icon];
            const isEven = index % 2 === 0;
            
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
              >
                <div className="flex-1 space-y-8">
                  <div className="inline-flex p-4 bg-accent/10 rounded-2xl text-accent">
                    {IconComponent && <IconComponent className="w-10 h-10" />}
                  </div>
                  <h2 className="text-4xl font-bold text-primary">{service.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                        <Icons.CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-primary inline-flex">
                    Book This Service
                  </Link>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-100">
                    <img 
                      src={`https://picsum.photos/seed/${service.id}/800/600`} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-8">Need a Custom Solution?</h2>
          <p className="text-slate-600 text-xl mb-12 max-w-2xl mx-auto">
            We handle complex IT projects and specialized security requirements. Contact us for a personalized quote.
          </p>
          <Link to="/contact" className="btn-secondary">
            Get a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
