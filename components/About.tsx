
import React, { useState, useEffect } from 'react';
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const About: React.FC = () => {
  const [currentImg, setCurrentImg] = useState(0);
  const images = [
    'https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const next = () => setCurrentImg((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          {/* Slider Column - Set to h-full to match the text column */}
          <div className="relative group h-full min-h-[500px]">
            <div className="relative h-full overflow-hidden rounded-2xl">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    currentImg === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                  }`}
                  style={{
                    backgroundImage: `url(${img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Navigation */}
            <button 
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-amber-600 p-2 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-amber-600 p-2 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImg(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImg === idx ? 'bg-amber-500 w-6' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Text Column */}
          <div className="space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">Our Legacy</h2>
              <h3 className="text-4xl md:text-5xl font-bold serif leading-tight">
                Best Wedding Photographers <br /> 
                <span className="text-amber-200">in Lahore</span>
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Imran Mughal Weddings has been capturing unforgettable wedding moments since 2012. With over a decade of experience, our team specializes in luxury wedding photography, cinematic films, and creative storytelling that preserves your memories forever.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-6">
              {[
                'Artistic & cinematic storytelling',
                'Experienced male & female photographers',
                'Premium editing & color grading',
                'Timely delivery & client satisfaction'
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="text-amber-500 flex-shrink-0" size={20} />
                  <span className="text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6">
              <a href="#portfolio" className="inline-block border-b-2 border-amber-600 pb-1 text-amber-500 font-bold hover:text-amber-400 transition-colors uppercase tracking-widest text-sm">
                Explore Our Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
