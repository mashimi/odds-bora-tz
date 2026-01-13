
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MATCHES } from '../constants';
import { MatchStatus } from '../types';

const HomeView: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Mechi Zote');

  const tabs = ['Mechi Zote', 'NBC Premier League', 'EPL', 'La Liga', 'Serie A'];

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg text-white">
              <span className="material-symbols-outlined block">sports_soccer</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">Odds Bora TZ</h1>
          </div>
          <div className="flex gap-3">
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </div>
        
        <div className="flex gap-3 px-4 pb-4 overflow-x-auto hide-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        {/* Featured Section */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Ofa Maalum</h3>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar">
            {[
              { title: 'Simba vs Yanga Maalum', color: 'bg-primary/20', border: 'border-primary/30', label: 'MOTO' },
              { title: 'EPL Weekend Multi', color: 'bg-blue-600/20', border: 'border-blue-500/30' },
              { title: 'Bonus Mpya', color: 'bg-purple-600/20', border: 'border-purple-500/30' }
            ].map((ofa, i) => (
              <div key={i} className="flex shrink-0 flex-col gap-2 w-32">
                <div className={`w-full ${ofa.color} aspect-[3/4] rounded-xl relative overflow-hidden flex flex-col justify-end p-3 border ${ofa.border}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  {ofa.label && <span className="absolute top-2 right-2 bg-accent-gold text-black text-[10px] font-black px-1.5 py-0.5 rounded-sm">{ofa.label}</span>}
                  <p className="relative text-white text-xs font-bold leading-tight">{ofa.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Matches Section */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Ligi ya NBC</h2>
            <span className="text-primary text-xs font-bold uppercase">Odds Mubashara</span>
          </div>
          
          {MOCK_MATCHES.filter(m => m.league.includes('NBC')).map(match => (
            <div 
              key={match.id}
              onClick={() => navigate(`/match/${match.id}`)}
              className="bg-white dark:bg-[#1c2720] rounded-xl border border-slate-200 dark:border-white/5 p-4 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  {match.status === MatchStatus.LIVE ? (
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary live-pulse"></span>
                      <p className="text-primary text-[10px] font-bold uppercase tracking-widest">LIVE • {match.minute}'</p>
                    </div>
                  ) : (
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{match.time}</p>
                  )}
                </div>
                {match.status === MatchStatus.LIVE && <div className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 text-[10px] font-black uppercase">Live</div>}
              </div>

              <div className="space-y-3 mb-5">
                {[match.homeTeam, match.awayTeam].map((team, idx) => (
                  <div key={team.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={team.logo} className="size-7 rounded-full bg-white p-0.5" alt={team.name} />
                      <p className="font-bold text-base">{team.name}</p>
                    </div>
                    {match.status === MatchStatus.LIVE && (
                      <span className="text-xl font-black">{idx === 0 ? match.score?.home : match.score?.away}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {match.bookmakers[0] && (
                  <>
                    <div className="flex flex-col items-center bg-slate-50 dark:bg-white/5 rounded-lg p-2 border border-primary/30">
                      <span className="text-[9px] text-slate-400 font-bold mb-0.5">1</span>
                      <span className="text-primary font-black text-base">{match.bookmakers[0].odds.home}</span>
                      <span className="text-[8px] uppercase font-bold text-slate-500">{match.bookmakers[0].name}</span>
                    </div>
                    <div className="flex flex-col items-center bg-slate-50 dark:bg-white/5 rounded-lg p-2 border border-slate-200 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold mb-0.5">X</span>
                      <span className="text-slate-900 dark:text-white font-black text-base">{match.bookmakers[0].odds.draw}</span>
                      <span className="text-[8px] uppercase font-bold text-slate-500">{match.bookmakers[0].name}</span>
                    </div>
                    <div className="flex flex-col items-center bg-slate-50 dark:bg-white/5 rounded-lg p-2 border border-slate-200 dark:border-white/5">
                      <span className="text-[9px] text-slate-400 font-bold mb-0.5">2</span>
                      <span className="text-slate-900 dark:text-white font-black text-base">{match.bookmakers[0].odds.away}</span>
                      <span className="text-[8px] uppercase font-bold text-slate-500">{match.bookmakers[0].name}</span>
                    </div>
                  </>
                )}
              </div>

              <button className="w-full h-11 bg-primary text-white rounded-lg flex items-center justify-center gap-2 font-bold shadow-md shadow-primary/20">
                <span>Linganisha Zote</span>
                <span className="material-symbols-outlined text-sm">trending_up</span>
              </button>
            </div>
          ))}
        </section>

        {/* VIP Section teaser */}
        <div className="rounded-xl bg-gradient-to-br from-slate-800 to-black p-4 border border-accent-gold/30">
          <div className="flex justify-between items-center mb-2">
            <span className="bg-accent-gold text-black text-[10px] font-black px-2 py-0.5 rounded">VIP USHAURI</span>
            <span className="material-symbols-outlined text-accent-gold">workspace_premium</span>
          </div>
          <h4 className="text-white font-bold mb-1">Mkeka wa Leo (Odds 5.40)</h4>
          <p className="text-slate-400 text-xs mb-4">Timu 4 zilizochambuliwa na wataalamu wetu kwa ajili ya ushindi wa uhakika.</p>
          <button className="w-full bg-accent-gold text-black font-black py-2.5 rounded-lg text-sm uppercase">Fungua Mkeka</button>
        </div>
      </main>
    </div>
  );
};

export default HomeView;
