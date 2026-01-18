
import React, { useState, useEffect } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const [currentBg, setCurrentBg] = useState(0);
  const images = [
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    otherLocation: '',
    date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = formData.location === 'Other' ? formData.otherLocation : formData.location;
    const message = `Hello, I want to book wedding photography services.\nName: ${formData.name}\nEvent Date: ${formData.date}\nLocation: ${loc}`;
    window.open(`https://wa.me/923117013491?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Slider */}
      {images.map((img, idx) => (
        <div
          key={img}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ${
            currentBg === idx ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left space-y-6">
            <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm flex items-center gap-2">
              <span className="w-8 h-px bg-amber-500" />
              #1 Wedding Photographers in Lahore
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight serif">
              Luxury Wedding <br /> 
              <span className="italic text-amber-200">Photography</span> & <br /> 
              Cinematography
            </h1>
            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              We capture emotions, love stories, and timeless wedding moments with cinematic perfection and artistic storytelling. Your special day deserves to be remembered forever.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#packages"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all"
              >
                View Packages <ChevronRight size={18} />
              </a>
              <button 
                onClick={onContactClick}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-full font-bold backdrop-blur-md transition-all"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Form */}
          <div className="flex justify-center lg:justify-end">
            <div className="glass p-8 rounded-3xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-500">
              <h3 className="text-2xl font-bold mb-6 text-center serif text-amber-200">Get a Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="E.g. Ali Ahmed"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-all text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="03xx-xxxxxxx"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-all text-sm"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Event Date</label>
                    <input 
                      type="date" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-all text-sm text-gray-300"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">Event Location</label>
                  <select 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-all text-sm text-gray-300"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  >
                    <option value="" disabled className="bg-neutral-900">Select Location</option>
                    <option value="DHA" className="bg-neutral-900">DHA</option>
                    <option value="Gulberg" className="bg-neutral-900">Gulberg</option>
                    <option value="Bahria Town" className="bg-neutral-900">Bahria Town</option>
                    <option value="Model Town" className="bg-neutral-900">Model Town</option>
                    <option value="Johar Town" className="bg-neutral-900">Johar Town</option>
                    <option value="Lake City" className="bg-neutral-900">Lake City</option>
                    <option value="Other" className="bg-neutral-900">Other</option>
                  </select>
                </div>
                {formData.location === 'Other' && (
                  <div className="animate-in slide-in-from-top-2">
                    <input 
                      type="text" 
                      placeholder="Enter Location"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-amber-500 transition-all text-sm"
                      value={formData.otherLocation}
                      onChange={(e) => setFormData({...formData, otherLocation: e.target.value})}
                    />
                  </div>
                )}
                <button 
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold mt-4 shadow-xl shadow-amber-900/40 transition-all transform hover:-translate-y-1 active:translate-y-0"
                >
                  Get Started Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
