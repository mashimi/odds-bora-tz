
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_TIPS } from '../constants';

const TipsFeedView: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('Trending');

  return (
    <div className="flex flex-col pb-24">
      <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark p-4 border-b border-slate-200 dark:border-white/10 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="size-10 rounded-full border-2 border-primary bg-cover bg-center" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCWi3Yo8bffoU1tcMnGvtYL5vOGjorXQ8qgR7gecz_3z5BShnxMwNDjjtcabBKeLAEpHlQrQdHwYyTbEybnuYGe8a_dSyeUWI1oC2Ugx-UufIgQ8UPTRvMvNGAf0ZX7CfWcZXtCsFJcb7otKMOh2X5Bpukur17Ti9rgtGDH8QYHhaHLZoJ8jJAm7F_Tsk2VM77dxdKPXJJjIKskpJ8XJZrcL3vUO_Dg4m78cKySp4mwxPZPrByapOJPtdm8EvzyueZfWZMlJ5Tz_9U')` }} />
          <h2 className="text-lg font-bold">User Tips</h2>
          <button className="p-2">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-3">
        <div className="flex p-1 bg-slate-200 dark:bg-white/5 rounded-xl">
          {['Trending', 'Recent'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 h-10 rounded-lg text-sm font-bold transition-all ${
                filter === f ? 'bg-primary text-white shadow-md' : 'text-slate-500'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="px-4 py-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Top Tipsters</h3>
          <button className="text-primary text-xs font-bold uppercase tracking-wider">View All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
          {MOCK_TIPS.map(tip => (
            <div 
              key={tip.id} 
              onClick={() => navigate(`/profile/${tip.id}`)}
              className="flex flex-col items-center gap-2 text-center w-20 flex-shrink-0 cursor-pointer"
            >
              <div className="relative">
                <div className="size-16 rounded-full border-2 border-primary bg-cover bg-center shadow-lg" style={{ backgroundImage: `url(${tip.tipster.avatar})` }} />
                {tip.tipster.isPro && <div className="absolute -bottom-1 -right-1 bg-accent-gold text-black text-[10px] font-black px-1.5 py-0.5 rounded-sm shadow">PRO</div>}
              </div>
              <p className="text-[11px] font-bold truncate w-full">{tip.tipster.name}</p>
              <p className="text-primary text-[10px] font-black">{tip.tipster.winRate} Win</p>
            </div>
          ))}
        </div>
      </section>

      <main className="p-4 flex flex-col gap-4">
        <h3 className="text-lg font-bold">Community Predictions</h3>
        {MOCK_TIPS.map(tip => (
          <div key={tip.id} className="bg-white dark:bg-white/5 rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm transition-all active:scale-[0.99]">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-cover bg-center shadow" style={{ backgroundImage: `url(${tip.tipster.avatar})` }} />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm">{tip.tipster.name}</span>
                    {tip.tipster.isVerified && <span className="material-symbols-outlined text-primary text-base fill-icon">verified</span>}
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{tip.match.league}</span>
                </div>
              </div>
              <div className="bg-primary/20 text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase">{tip.tipster.winRate} SUCCESS</div>
            </div>

            <div className="flex items-center justify-between bg-slate-50 dark:bg-black/30 rounded-xl p-4 mb-5 border border-slate-100 dark:border-white/5">
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className="size-8 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center font-black text-[10px]">{tip.match.home.slice(0,3).toUpperCase()}</div>
                <span className="text-[10px] font-bold">{tip.match.home}</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 px-4 border-x border-slate-200 dark:border-white/10">
                <span className="text-[9px] text-slate-400 font-bold">VS</span>
                <span className="text-[10px] text-primary font-black uppercase tracking-tighter">{tip.match.status}</span>
              </div>
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className="size-8 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center font-black text-[10px]">{tip.match.away.slice(0,3).toUpperCase()}</div>
                <span className="text-[10px] font-bold">{tip.match.away}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Recommended Bet</p>
                <p className="text-base font-black">{tip.recommendation}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Odds</p>
                <p className="text-xl font-black text-primary">{tip.odds.toFixed(2)}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-2 italic">"{tip.justification}"</p>

            <div className="flex items-center gap-3">
              <button className="flex-1 bg-primary text-background-dark h-12 rounded-xl font-black flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-xl">content_copy</span>
                Copy Bet
              </button>
              <div className="flex items-center gap-5 px-2">
                <button className="flex items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">thumb_up</span>
                  <span className="text-xs font-bold">{tip.likes}</span>
                </button>
                <button className="flex items-center gap-1 text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">chat_bubble</span>
                  <span className="text-xs font-bold">{tip.comments}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      <button className="fixed bottom-24 right-6 size-14 bg-primary text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all z-40">
        <span className="material-symbols-outlined text-3xl font-black">add</span>
      </button>
    </div>
  );
};

export default TipsFeedView;
