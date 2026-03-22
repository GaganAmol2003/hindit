import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ServicesOverview from '../components/ServicesOverview';
import Testimonials from '../components/Testimonials';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS } from '../constants';

export default function Home() {
  return (
    <main>
      <Hero />
      
      {/* Why Choose Us Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full" />
        </div>

        <div className="section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">Why HIND IT?</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8">Expert Solutions with a Personal Touch</h3>
              <p className="text-slate-400 text-lg mb-10">
                We don't just fix computers; we build lasting relationships with our clients through transparency, expertise, and unmatched service quality.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: 'Trusted Expertise', desc: 'Certified technicians with years of experience in IT.' },
                  { icon: Clock, title: 'Quick Turnaround', desc: 'We value your time. Most repairs are completed within 24 hours.' },
                  { icon: Award, title: 'Quality Guaranteed', desc: 'We only use genuine parts and provide warranty on our services.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=400" 
                  alt="Networking" 
                  className="rounded-2xl h-64 w-full object-cover mt-12"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400" 
                  alt="Security" 
                  className="rounded-2xl h-64 w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent p-8 rounded-3xl shadow-2xl text-center min-w-[200px]">
                <span className="block text-5xl font-bold mb-2">5.0</span>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => <CheckCircle2 key={i} className="w-4 h-4 fill-white text-accent" />)}
                </div>
                <span className="text-sm font-bold uppercase tracking-wider">Google Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesOverview />

      {/* CTA Section */}
      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="section-padding text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 max-w-4xl mx-auto">
            Ready to solve your technology challenges?
          </h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            Get a free consultation today. Our experts are ready to assist you with any IT or security needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="px-8 py-4 bg-white text-accent rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl">
              Book a Service
            </Link>
            <a href="tel:09318504216" className="px-8 py-4 border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" />
              Call 09318504216
            </a>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">FAQ</h2>
            <h3 className="text-4xl font-bold text-primary">Common Questions</h3>
          </div>
          <div className="max-w-3xl mx-auto grid gap-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="text-lg font-bold text-primary mb-3">{faq.question}</h4>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
