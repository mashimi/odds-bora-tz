
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_MATCHES } from '../constants';
import { MatchStatus } from '../types';

const MatchDetailsView: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const match = MOCK_MATCHES.find(m => m.id === id) || MOCK_MATCHES[0];
  const [market, setMarket] = useState('1X2');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-dark p-4 justify-between border-b border-slate-200 dark:border-white/10 backdrop-blur-md transition-colors">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors">
          <span className="material-symbols-outlined block">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">Maelezo ya Mechi</h2>
        <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors">
          <span className="material-symbols-outlined block">share</span>
        </button>
      </header>

      <main className="pb-32">
        {/* Match Context Card */}
        <div className="flex flex-col items-center py-8 px-4 text-center gap-4">
          <div className="relative">
            <div 
              className="size-32 rounded-2xl bg-cover bg-center shadow-2xl border-2 border-primary/20"
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_XCXD6VZqbxE387_Fix8o2850_0W3V-8nTVdew3_FTsi9nAgGjplBjihtVHiQSqjtNxj9gbHt-GRuKR1x3RXXmo-IM1_CwHZ-2Eba8bl_a3H0AT0zrbUWVoF9TiEKR3g7-P-J0r5Y-8x7dbnL0UMyZjwCDgR3_UCeDjkGWldGt33vWbQD3QaSQ9yORm3nwgW9OTO7Z7YvBG-azetjCt7nAX31Cmj-jkmBagoJ9XwC4eT_RDMOzg5hwRh_AyZnilBpGw2GbOsGpbU')` }}
            />
            {match.status === MatchStatus.LIVE && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Mubashara</div>
            )}
          </div>
          
          <div className="space-y-1">
            <h1 className="text-2xl font-black tracking-tight">{match.homeTeam.name} vs {match.awayTeam.name}</h1>
            <p className="text-primary font-bold text-sm">{match.league}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">{match.time} | Uwanja wa Benjamin Mkapa</p>
          </div>
        </div>

        {/* Market Switcher */}
        <div className="px-4 py-3 sticky top-[72px] bg-background-light dark:bg-background-dark/95 backdrop-blur-md z-40">
          <div className="flex p-1 bg-slate-200 dark:bg-white/10 rounded-xl">
            {['1X2', 'Magoli 2.5', 'GG/NG'].map(m => (
              <button
                key={m}
                onClick={() => setMarket(m)}
                className={`flex-1 h-9 rounded-lg text-sm font-bold transition-all ${
                  market === m ? 'bg-primary text-white shadow-md' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Odds Comparison Table */}
        <div className="mt-2">
          <div className="flex items-center justify-between px-6 py-2 bg-slate-100 dark:bg-white/5 border-y border-slate-200 dark:border-white/5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">KAMPUNI</span>
            <div className="flex gap-4">
              <span className="w-12 text-center text-[10px] font-bold text-slate-400 uppercase">1</span>
              <span className="w-12 text-center text-[10px] font-bold text-slate-400 uppercase">X</span>
              <span className="w-12 text-center text-[10px] font-bold text-slate-400 uppercase">2</span>
            </div>
          </div>

          <div className="p-4 space-y-2">
            {match.bookmakers.map((bm, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <div className={`size-6 rounded flex items-center justify-center text-[10px] font-bold ${
                      bm.shortName === 'PB' ? 'bg-red-600 text-white' : 
                      bm.shortName === 'SP' ? 'bg-blue-700 text-white' : 
                      'bg-yellow-500 text-black'
                    }`}>
                      {bm.shortName}
                    </div>
                    <span className="font-bold text-sm">{bm.name}</span>
                  </div>
                  {bm.features && (
                    <div className="flex items-center gap-1 text-primary text-[10px] font-bold uppercase mt-1">
                      <span className="material-symbols-outlined text-xs">bolt</span>
                      <span>{bm.features[0]}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <OddsBox label="H" value={bm.odds.home} isBest={bm.isBest && bm.odds.home >= 1.45} />
                  <OddsBox label="X" value={bm.odds.draw} isBest={bm.isBest && bm.shortName === 'SP'} />
                  <OddsBox label="A" value={bm.odds.away} isBest={bm.shortName === 'BK'} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendation Card */}
        <div className="px-4 pt-4">
          <div className="bg-primary/10 border border-primary/30 rounded-2xl p-5 flex gap-4">
            <div className="flex flex-col flex-1 gap-3">
              <div className="space-y-1">
                <p className="text-primary text-[10px] font-black uppercase tracking-widest">Pendekezo Bora</p>
                <h3 className="text-lg font-bold leading-tight">Thamani: Betika Ugenini (3.65)</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">Yanga SC imeshinda michezo 4 iliyopita ya ugenini kwenye uwanja huu.</p>
              </div>
              <button className="bg-primary text-black font-black py-2 px-4 rounded-lg text-sm w-fit active:scale-95 transition-all">Beti Sasa</button>
            </div>
            <div className="size-24 bg-surface-dark rounded-xl flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/stadium/200')` }} />
          </div>
        </div>

        <div className="p-8 text-center text-[10px] text-slate-400 space-y-2 uppercase tracking-tighter">
          <p>Odds zimehuishwa dakika 2 zilizopita</p>
          <p className="opacity-50">18+ | Cheza kwa Uwajibikaji | Inadhibitiwa na Bodi ya Michezo ya Kubahatisha Tanzania</p>
        </div>
      </main>
    </div>
  );
};

const OddsBox = ({ label, value, isBest }: { label: string; value: number; isBest?: boolean }) => (
  <div className={`w-14 h-12 flex flex-col items-center justify-center rounded-lg border transition-all ${
    isBest ? 'bg-gold/10 border-gold' : 'bg-slate-100 dark:bg-white/5 border-transparent'
  }`}>
    <span className={`text-sm font-black ${isBest ? 'text-gold' : ''}`}>{value.toFixed(2)}</span>
    <span className="text-[8px] text-slate-400 font-bold uppercase">{label}</span>
    {isBest && <div className="absolute top-0 right-0 p-0.5"><div className="size-1 bg-gold rounded-full" /></div>}
  </div>
);

export default MatchDetailsView;
