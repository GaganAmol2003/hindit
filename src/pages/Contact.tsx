import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  const [formStatus, setFormStatus] = React.useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <main className="pt-24">
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="section-padding relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Have a question or need a service? Reach out to us and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">Our Location</h4>
                    <p className="text-slate-600">{CONTACT_INFO.address}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">Phone Number</h4>
                    <p className="text-slate-600">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">Email Address</h4>
                    <p className="text-slate-600">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-1">Working Hours</h4>
                    <p className="text-slate-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-slate-600">Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl h-[300px] border border-slate-200">
              <iframe
                src={CONTACT_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="HIND IT Location"
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm"
          >
            {formStatus === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="bg-emerald-100 p-6 rounded-full">
                  <CheckCircle2 className="w-16 h-16 text-emerald-600" />
                </div>
                <h3 className="text-3xl font-bold text-primary">Message Sent!</h3>
                <p className="text-slate-600 text-lg">
                  Thank you for reaching out. Our team will contact you shortly.
                </p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-primary mb-8">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="09318504216"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Service Required</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all">
                      <option>Laptop Repair</option>
                      <option>CCTV Installation</option>
                      <option>Networking</option>
                      <option>IT Support</option>
                      <option>Hardware Sales</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Message</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                  <button 
                    disabled={formStatus === 'sending'}
                    className="w-full btn-primary flex items-center justify-center gap-3 py-4"
                  >
                    {formStatus === 'sending' ? 'Sending...' : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
