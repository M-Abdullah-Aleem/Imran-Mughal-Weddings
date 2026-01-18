
import React, { useRef } from 'react';
import { Camera, Video, Heart, User, Sparkles, Plane, BookOpen, Film, ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
  {
    icon: <Camera className="text-amber-500" size={32} />,
    title: 'Wedding Photography',
    desc: 'Capture every raw emotion and intimate detail of your big day with our award-winning style.'
  },
  {
    icon: <Video className="text-amber-500" size={32} />,
    title: 'Wedding Cinematography',
    desc: 'Experience your wedding like a motion picture. Our films tell your unique love story.'
  },
  {
    icon: <Heart className="text-amber-500" size={32} />,
    title: 'Engagement Shoots',
    desc: 'Bespoke pre-wedding sessions at scenic locations that reflect your personalities.'
  },
  {
    icon: <User className="text-amber-500" size={32} />,
    title: 'Bridal Portraits',
    desc: 'Focusing on the elegance and grace of the bride in timeless, magazine-style shots.'
  },
  {
    icon: <Sparkles className="text-amber-500" size={32} />,
    title: 'Mehndi & Barat Coverage',
    desc: 'Comprehensive coverage of vibrant traditions and heartfelt departures.'
  },
  {
    icon: <Plane className="text-amber-500" size={32} />,
    title: 'Drone Coverage',
    desc: 'Stunning aerial views of your venue and processions for that grand scale perspective.'
  },
  {
    icon: <BookOpen className="text-amber-500" size={32} />,
    title: 'Album Designing',
    desc: 'Premium hand-crafted luxury albums that become family heirlooms for generations.'
  },
  {
    icon: <Film className="text-amber-500" size={32} />,
    title: 'Event Highlight Films',
    desc: 'Short, impactful highlight reels perfect for sharing your joy on social media.'
  }
];

const Services: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-4">
            <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">What We Offer</h2>
            <h3 className="text-4xl md:text-5xl font-bold serif">Our Professional Services</h3>
          </div>
          <div className="flex gap-4 mb-2">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x no-scrollbar"
        >
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="min-w-[280px] md:min-w-[320px] lg:min-w-[350px] snap-start glass p-8 rounded-3xl hover:border-amber-500/50 transition-all duration-300 group"
            >
              <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/10 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 serif tracking-wide">{service.title}</h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
