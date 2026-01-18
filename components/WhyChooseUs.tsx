
import React, { useState } from 'react';
import { Users, Award, Clock, Play } from 'lucide-react';

const stats = [
  { label: 'Weddings Covered', value: '1500+', icon: <Users size={24} /> },
  { label: 'Client Satisfaction', value: '100%', icon: <Award size={24} /> },
  { label: 'Years Experience', value: '12+', icon: <Clock size={24} /> }
];

const WhyChooseUs: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "1BwqkxTBNWI";
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          {/* Video Side - Height matched to right side content */}
          <div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl h-full min-h-[400px]">
            {!isPlaying ? (
              <div 
                className="absolute inset-0 w-full h-full cursor-pointer transition-transform duration-700 group-hover:scale-105"
                onClick={() => setIsPlaying(true)}
                style={{
                  backgroundImage: `url(${thumbnailUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Cinematic Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-amber-600 flex items-center justify-center text-white shadow-2xl transform transition-all group-hover:scale-110 group-active:scale-95">
                    <Play size={32} fill="currentColor" />
                  </div>
                </div>

                <div className="absolute bottom-10 left-10 right-10 pointer-events-none">
                  <p className="serif text-2xl text-white italic">"Capturing memories is like capturing a piece of time itself."</p>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 w-full h-full bg-neutral-900">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                  title="Imran Mughal Weddings Story"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}
          </div>

          {/* Stats Side */}
          <div className="space-y-12 flex flex-col justify-center py-4">
            <div className="space-y-4">
              <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">The Elite Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-bold serif leading-tight">Why Choose Imran Mughal Weddings</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                We capture moments that last forever. Beyond just pressing a button, we focus on the subtle glances, the teardrops of joy, and the high-energy celebrations that make your wedding unique.
              </p>
            </div>

            <div className="grid gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-3xl font-bold gold-gradient tracking-tight">{stat.value}</div>
                    <div className="text-gray-500 uppercase tracking-widest text-xs font-bold mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-amber-500 hover:text-white transition-all transform hover:scale-105">
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
