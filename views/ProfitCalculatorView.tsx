
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfitCalculatorView: React.FC = () => {
  const navigate = useNavigate();
  const [stake, setStake] = useState<number>(10000);
  const totalOdds = 7.57;
  const maxProfit = stake * totalOdds;

  const matches = [
    { team: 'Simba SC vs Yanga SC', pick: 'Ushindi wa Nyumbani (1)', odds: 2.10 },
    { team: 'Azam FC vs Coastal Union', pick: 'Ushindi wa Nyumbani (1)', odds: 1.85 },
    { team: 'Singida Big Stars vs Mtibwa', pick: 'Magoli Zaidi ya 2.5', odds: 1.95 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-dark p-4 border-b border-slate-200 dark:border-white/10 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full">
          <span className="material-symbols-outlined block">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-8">Mahesabu ya Faida</h2>
        <button className="text-primary font-black text-sm absolute right-4">Safi</button>
      </header>

      <main className="flex-1 p-4 pb-32">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black">Mechi Zilizochaguliwa</h3>
          <span className="bg-primary/20 text-primary text-[10px] font-black px-2.5 py-1 rounded-full">{matches.length} Mechi</span>
        </div>

        <div className="space-y-1 mb-6">
          {matches.map((m, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-white/5 border-b border-slate-100 dark:border-white/5 first:rounded-t-2xl last:rounded-b-2xl">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">sports_soccer</span>
                </div>
                <div>
                  <p className="font-bold text-sm">{m.team}</p>
                  <p className="text-xs text-slate-400">{m.pick}</p>
                </div>
              </div>
              <span className="text-primary font-black text-lg">{m.odds.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-2xl border border-primary/20 p-6 mb-6">
          <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3">Kiasi cha Kuweka (TZS)</label>
          <div className="flex items-center bg-white dark:bg-white/10 rounded-xl overflow-hidden border border-primary/30">
            <input 
              type="number" 
              value={stake}
              onChange={(e) => setStake(Number(e.target.value))}
              className="flex-1 bg-transparent border-none focus:ring-0 text-3xl font-black p-4"
            />
            <div className="p-4 bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-3xl">payments</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="p-4 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
            <p className="text-[10px] font-black uppercase text-slate-400">Jumla ya Odds</p>
            <p className="text-2xl font-black mt-1">{totalOdds}</p>
          </div>
          <div className="p-4 bg-primary/10 rounded-2xl border border-primary/30">
            <p className="text-[10px] font-black uppercase text-primary">Faida ya Juu</p>
            <p className="text-2xl font-black text-primary mt-1">TZS {maxProfit.toLocaleString()}</p>
          </div>
        </div>

        <h3 className="text-lg font-black mb-4">Linganisha Makampuni</h3>
        <div className="space-y-3">
          {[
            { name: 'SportPesa', odds: 7.57, profit: maxProfit, isBest: true, logo: 'https://picsum.photos/seed/sp/100' },
            { name: 'Betika', odds: 7.42, profit: stake * 7.42, logo: 'https://picsum.photos/seed/bk/100' },
            { name: 'Premier Bet', odds: 7.15, profit: stake * 7.15, logo: 'https://picsum.photos/seed/pb/100' }
          ].map(bm => (
            <div key={bm.name} className={`p-4 rounded-2xl border transition-all ${
              bm.isBest ? 'bg-primary/10 border-primary relative overflow-hidden' : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/5'
            }`}>
              {bm.isBest && <div className="absolute -top-1 -right-8 bg-gold text-black text-[10px] font-black px-10 py-1 rotate-45 shadow-lg uppercase">Bora</div>}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-white flex items-center justify-center p-2 shadow-sm">
                    <img src={bm.logo} alt={bm.name} className="w-full opacity-50" />
                  </div>
                  <div>
                    <p className="font-bold">{bm.name}</p>
                    <p className={`text-[10px] font-black uppercase ${bm.isBest ? 'text-gold' : 'text-slate-400'}`}>{bm.odds} Odds</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xl font-black ${bm.isBest ? 'text-primary' : ''}`}>TZS {bm.profit.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{bm.isBest ? 'Malipo ya Juu' : `- TZS ${(maxProfit - bm.profit).toLocaleString()}`}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 z-50">
        <button className="w-full h-14 bg-primary text-black font-black rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-primary/30 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-2xl font-black">bolt</span>
          WEKA BET NA SPORTPESA
        </button>
      </div>
    </div>
  );
};

export default ProfitCalculatorView;
