import React from 'react';
import { motion } from 'motion/react';
import { Search, Plane, Hotel, Compass, Heart, MapPin, Menu } from 'lucide-react';
import { Destination, Promo } from '../types';

const PROMOS: Promo[] = [
  {
    id: '1',
    title: 'Khách sạn cao cấp',
    description: 'Áp dụng cho các booking đặt trước tháng 12.',
    discount: 'GIẢM 30%',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    color: 'from-primary/80'
  },
  {
    id: '2',
    title: 'Vé bay quốc tế',
    description: 'Khám phá châu Âu với giá cực ưu đãi.',
    discount: 'FLASH SALE',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=800&q=80',
    color: 'from-tertiary/80'
  }
];

const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Hội An',
    country: 'Việt Nam',
    image: 'https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=600&q=80',
    isFavorite: true
  },
  {
    id: '2',
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
    isFavorite: true
  },
  {
    id: '3',
    name: 'Paris',
    country: 'Pháp',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    isFavorite: false
  }
];

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            <button className="text-primary hover:opacity-80 transition-opacity">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-black text-primary tracking-tighter font-headline">Voyager</h1>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
              alt="Profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-7xl mx-auto space-y-10">
        {/* Hero */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface leading-[1.1] tracking-tight mb-2">
              Bạn muốn đi đâu?
            </h2>
            <p className="text-on-surface-variant font-medium opacity-70">
              Khám phá những trải nghiệm tuyệt vời nhất cho chuyến đi của bạn.
            </p>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-primary" />
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm điểm đến, khách sạn..."
              className="w-full bg-surface-container border-none rounded-2xl py-5 pl-14 pr-6 text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all duration-300 shadow-sm"
            />
          </div>
        </section>

        {/* Services */}
        <section className="grid grid-cols-3 gap-4">
          {[
            { icon: Plane, label: 'Vé máy bay' },
            { icon: Hotel, label: 'Khách sạn' },
            { icon: Compass, label: 'Tour du lịch' }
          ].map((service, i) => (
            <button key={i} className="flex flex-col items-center gap-3 p-5 bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95 group">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon className="w-7 h-7" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">{service.label}</span>
            </button>
          ))}
        </section>

        {/* Special Offers */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-headline font-bold text-on-surface">Ưu đãi đặc biệt</h3>
            <button className="text-sm font-bold text-primary hover:underline">Xem tất cả</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 snap-x">
            {PROMOS.map((promo) => (
              <div key={promo.id} className="min-w-[85%] md:min-w-[400px] snap-center relative h-52 rounded-xl overflow-hidden group cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-r ${promo.color} to-transparent z-10`} />
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-center text-white">
                  <span className="bg-tertiary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit mb-3">
                    {promo.discount}
                  </span>
                  <h4 className="text-2xl font-headline font-extrabold leading-tight mb-2">{promo.title}</h4>
                  <p className="text-sm opacity-90 max-w-[200px]">{promo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Destinations */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-headline font-bold text-on-surface">Điểm đến phổ biến</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {DESTINATIONS.map((dest) => (
              <motion.div 
                key={dest.id}
                whileHover={{ y: -5 }}
                className="space-y-3 group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors">
                    <Heart className={`w-5 h-5 ${dest.isFavorite ? 'fill-white' : ''}`} />
                  </button>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-lg">{dest.name}</h4>
                  <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {dest.country}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-xl z-50 rounded-t-[2.5rem] shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
        <button className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-2xl px-5 py-2">
          <Compass className="w-6 h-6 fill-primary" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Explore</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <Plane className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Bookings</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <Heart className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Saved</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/60 px-5 py-2 hover:text-primary transition-colors">
          <div className="w-6 h-6 rounded-full bg-on-surface-variant/20 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};
