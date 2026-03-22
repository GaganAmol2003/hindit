import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Mail, Phone, MapPin, Facebook, Twitter, Instagram, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-accent p-2 rounded-lg">
              <Monitor className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">HIND IT</span>
          </Link>
          <p className="text-slate-400 leading-relaxed">
            Your trusted technology partner in Una, Himachal Pradesh. Providing expert IT solutions, CCTV security, and hardware support since years.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-accent transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-accent transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-accent transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Home</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> About Us</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Services</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
          <ul className="space-y-4">
            <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Laptop Repair</li>
            <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4" /> CCTV Installation</li>
            <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Networking</li>
            <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4" /> IT Support</li>
            <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Hardware Sales</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-accent shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} HIND IT. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
