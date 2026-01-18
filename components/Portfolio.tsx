
import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';

const categories = ['All', 'Weddings', 'Bridal', 'Couples', 'Events'];

const portfolioItems = [
  { id: 1, category: 'Weddings', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070', size: 'h-[400px]' },
  { id: 2, category: 'Bridal', img: 'https://images.unsplash.com/photo-1594462250122-b99de83e3518?q=80&w=1974', size: 'h-[550px]' },
  { id: 3, category: 'Couples', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974', size: 'h-[350px]' },
  { id: 4, category: 'Events', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070', size: 'h-[450px]' },
  { id: 5, category: 'Weddings', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069', size: 'h-[500px]' },
  { id: 6, category: 'Bridal', img: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=1974', size: 'h-[400px]' },
  { id: 7, category: 'Couples', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070', size: 'h-[600px]' },
  { id: 8, category: 'Events', img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070', size: 'h-[350px]' },
  { id: 9, category: 'Weddings', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070', size: 'h-[450px]' },
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredItems = activeTab === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeTab);

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">Gallery</h2>
          <h3 className="text-4xl md:text-5xl font-bold serif">Capturing Timelessness</h3>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-8 py-2 rounded-full border transition-all duration-300 ${
                  activeTab === cat 
                    ? 'bg-amber-600 border-amber-600 text-white' 
                    : 'border-white/10 hover:border-white/30 text-gray-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="masonry-grid">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className={`masonry-item relative rounded-2xl overflow-hidden group cursor-pointer ${item.size}`}
              onClick={() => setSelectedImg(item.img)}
            >
              <img 
                src={item.img} 
                alt={item.category} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <Maximize2 size={24} />
                </div>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="text-xs font-bold bg-amber-600 px-3 py-1 rounded-full uppercase tracking-tighter">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in"
          onClick={() => setSelectedImg(null)}
        >
          <img 
            src={selectedImg} 
            alt="Large view" 
            className="max-w-full max-h-full rounded-xl shadow-2xl animate-in zoom-in-95" 
          />
        </div>
      )}
    </section>
  );
};

export default Portfolio;
