
import React from 'react';
import { Check, Star, Award, Crown } from 'lucide-react';

const packages = [
  {
    name: 'Silver Wedding Package',
    icon: <Star className="text-gray-400" size={24} />,
    price: 'PKR 60,000',
    features: [
      '1 Professional Photographer',
      'Event Coverage (6 Hours)',
      'Unlimited High-Res Edited Photos',
      'Digital Delivery via Cloud',
      'Standard Photo Album'
    ],
    highlight: false,
    color: 'border-white/10'
  },
  {
    name: 'Gold Wedding Package',
    icon: <Award className="text-amber-500" size={24} />,
    price: 'PKR 100,000',
    features: [
      '2 Professional Photographers',
      'Full Event Coverage (10 Hours)',
      'Cinematic Highlight Video (3-5 min)',
      'Premium Silk-Finish Album',
      'Engaged Photo Shoot Included',
      'All Raw Data Included'
    ],
    highlight: true,
    color: 'border-amber-500 shadow-2xl shadow-amber-900/20'
  },
  {
    name: 'Platinum Wedding Package',
    icon: <Crown className="text-amber-200" size={24} />,
    price: 'PKR 160,000',
    features: [
      'Photography + Cinematography Team (4 Person)',
      'Aerial Drone Coverage',
      '2 Premium Luxury Albums',
      'Full Wedding Documentary (60 min)',
      'Bridal Session & Mehndi Coverage',
      'USB Gift Box with All Media'
    ],
    highlight: false,
    color: 'border-white/10'
  }
];

const Packages: React.FC = () => {
  const handleBookNow = (pkg: any) => {
    const message = `Hello, I want to book a wedding package.\nPackage Name: ${pkg.name}\nPrice: ${pkg.price}`;
    window.open(`https://wa.me/923117013491?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-600/10 blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-600/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">Investment</h2>
          <h3 className="text-4xl md:text-5xl font-bold serif">Choose Your Wedding Package</h3>
          <p className="text-gray-400">Tailored packages designed to match the scale and grandeur of your unique celebration.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div 
              key={idx}
              className={`relative glass p-8 rounded-[2rem] border-2 transition-transform duration-500 hover:-translate-y-2 flex flex-col ${pkg.color}`}
            >
              {pkg.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold serif text-white mb-1">{pkg.name}</h4>
                  <div className="text-3xl font-bold text-amber-500">{pkg.price}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl">
                  {pkg.icon}
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {pkg.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-gray-400">
                    <Check size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handleBookNow(pkg)}
                className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg ${
                  pkg.highlight 
                    ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-900/40' 
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                Book This Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
