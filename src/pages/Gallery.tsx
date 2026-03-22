import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800', title: 'Laptop Repair' },
  { url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800', title: 'CCTV Setup' },
  { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800', title: 'Server Room' },
  { url: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&q=80&w=800', title: 'Hardware Diagnostics' },
  { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800', title: 'Security Systems' },
  { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800', title: 'Software Support' },
  { url: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=800', title: 'Networking' },
  { url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800', title: 'Tech Sales' },
];

export default function Gallery() {
  return (
    <main className="pt-24">
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="section-padding relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Gallery</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A glimpse into our work, our facility, and the technology we handle every day.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {GALLERY_IMAGES.map((image, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group rounded-3xl overflow-hidden shadow-lg break-inside-avoid"
              >
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <h3 className="text-white font-bold text-xl">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Style CTA */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">Follow Our Work</h2>
          <p className="text-slate-600 mb-10 max-w-xl mx-auto">
            Stay updated with our latest projects, tech tips, and special offers on our social media channels.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#" className="btn-primary">Facebook</a>
            <a href="#" className="btn-secondary">Instagram</a>
          </div>
        </div>
      </section>
    </main>
  );
}
