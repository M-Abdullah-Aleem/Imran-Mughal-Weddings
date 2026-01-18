
import React, { useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Ayesha Khan',
    role: 'Doctor',
    review: 'Elite Wedding Studio made our big day look like a fairytale. Their attention to detail and patience with our large family was incredible. Highly recommend!',
    rating: 5.0
  },
  {
    name: 'Zaid Malik',
    role: 'Software Engineer',
    review: 'The cinematography is on another level. Every time we watch our wedding video, we feel all the emotions again. Professional and creative team.',
    rating: 4.9
  },
  {
    name: 'Saira Shah',
    role: 'Fashion Designer',
    review: 'Being a designer, I am very picky about aesthetics. Imran and his team exceeded my expectations. The lighting and color grading were perfect.',
    rating: 5.0
  },
  {
    name: 'Bilal Ahmed',
    role: 'Business Owner',
    review: 'Total value for money. They arrived early, covered every aspect, and delivered the photos ahead of time. Truly elite service as the name says.',
    rating: 4.8
  },
  {
    name: 'Hina Pervez',
    role: 'Teacher',
    review: 'The album quality is stunning. It is heavy, premium, and beautifully designed. My husband and I are so glad we chose them for our Barat.',
    rating: 5.0
  },
  {
    name: 'Usman Ghani',
    role: 'Architect',
    review: 'Loved the drone shots of the venue. The scale of the wedding was captured so well. Professional behavior throughout the three days of events.',
    rating: 4.7
  },
  {
    name: 'Fatima Zahra',
    role: 'Content Creator',
    review: 'Captured all my "Instagrammable" moments perfectly. Their team knows exactly how to make you look your best in every frame.',
    rating: 5.0
  },
  {
    name: 'Omer Qureshi',
    role: 'Pilot',
    review: 'Reliable and hassle-free. In the chaos of the wedding, Elite Studio was the one thing I didn\'t have to worry about. They just did their job amazingly.',
    rating: 4.9
  }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div className="space-y-4">
            <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold serif leading-tight">What Our Couples Say</h3>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-amber-600 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-amber-600 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-10 snap-x no-scrollbar"
        >
          {testimonials.map((item, idx) => (
            <div 
              key={idx}
              className="min-w-[300px] md:min-w-[400px] lg:min-w-[450px] snap-start glass p-10 rounded-[2.5rem] flex flex-col justify-between group hover:border-amber-500/30 transition-all duration-300"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < Math.floor(item.rating) ? "fill-amber-500 text-amber-500" : "text-gray-600"} 
                      />
                    ))}
                    <span className="ml-2 text-xs font-bold text-amber-200">{item.rating}</span>
                  </div>
                  <Quote size={32} className="text-white/5 group-hover:text-amber-500/20 transition-colors" />
                </div>
                <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">"{item.review}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-600/20 flex items-center justify-center text-amber-500 font-bold serif text-xl">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-amber-500/60 uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
