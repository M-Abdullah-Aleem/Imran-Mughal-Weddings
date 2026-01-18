
import React from 'react';
import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onContactClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  return (
    <footer className="bg-black pt-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold serif tracking-wider gold-gradient">Imran Mughal Weddings</h3>
              <p className="text-xs tracking-[0.2em] text-amber-200/60 uppercase">Capturing Love & Emotions</p>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Imran Mughal Weddings specializes in luxury wedding photography and cinematic storytelling in Lahore, Pakistan. We preserve your most cherished memories with artistic perfection.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all text-gray-400 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['Home', 'About Us', 'Services', 'Packages', 'Portfolio', 'Testimonials'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-amber-500 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Our Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {[
                'Wedding Photography',
                'Cinematic Video',
                'Bridal Portraits',
                'Engagement Shoots',
                'Drone Coverage',
                'Custom Albums'
              ].map((service) => (
                <li key={service} className="hover:text-amber-500 cursor-pointer transition-colors">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Info</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-500 flex-shrink-0" />
                <span>Gulberg III, Main Boulevard, <br /> Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-500 flex-shrink-0" />
                <span>+92 311 7013491</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-500 flex-shrink-0" />
                <span>info@eliteweddings.pk</span>
              </li>
              <li>
                <button 
                  onClick={onContactClick}
                  className="bg-amber-600 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Book Now
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 tracking-widest">
          <p>© 2026 Imran Mughal Weddings. All Rights Reserved.</p>
          <div className="flex gap-6 uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
