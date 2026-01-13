
import React from 'react';
import { MOCK_NEWS } from '../constants';

const NewsView: React.FC = () => {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark p-4 border-b border-slate-200 dark:border-white/10 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="p-2 bg-primary/20 rounded-lg text-primary">
            <span className="material-symbols-outlined text-3xl font-black">sports_soccer</span>
          </div>
          <h2 className="text-lg font-bold">Habari za Michezo</h2>
          <button className="p-2">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
      </header>

      <main className="pb-24">
        {/* Horizontal Chips */}
        <div className="flex gap-3 p-4 overflow-x-auto hide-scrollbar">
          {['Zote', 'NBC Premier League', 'Tetesi za Usajili', 'Uchambuzi'].map((tab, i) => (
            <button
              key={tab}
              className={`h-9 shrink-0 px-5 rounded-full text-sm font-semibold transition-all ${
                i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-200 dark:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Featured News Carousel */}
        <div className="px-4 py-2">
          <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x">
            {MOCK_NEWS.filter(n => n.isFeatured).map(item => (
              <div key={item.id} className="relative w-[85vw] flex-shrink-0 snap-center rounded-2xl overflow-hidden aspect-[16/10] shadow-2xl">
                <img src={item.image} className="absolute inset-0 size-full object-cover" alt={item.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 space-y-2">
                  <span className="bg-primary text-black text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-white text-lg font-black leading-tight line-clamp-2">{item.title}</h3>
                  <p className="text-white/70 text-[10px] font-bold uppercase">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* News List */}
        <section className="px-4 py-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="size-2 bg-primary rounded-full" />
            <h3 className="text-lg font-black">Habari za Hivi Punde</h3>
          </div>
          
          <div className="space-y-3">
            {MOCK_NEWS.filter(n => !n.isFeatured).map(item => (
              <div key={item.id} className="flex gap-4 p-3 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm active:scale-[0.98] transition-all cursor-pointer">
                <div className="size-20 rounded-xl overflow-hidden flex-shrink-0 shadow">
                  <img src={item.image} className="size-full object-cover" alt={item.title} />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div className="space-y-1">
                    <span className={`text-[10px] font-black uppercase ${item.category === 'MAJERUHI' ? 'text-red-500' : 'text-primary'}`}>
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold leading-snug line-clamp-2">{item.title}</h4>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <button className="fixed bottom-24 right-6 size-14 bg-primary text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all z-40">
        <span className="material-symbols-outlined text-3xl font-black">currency_exchange</span>
      </button>
    </div>
  );
};

export default NewsView;
