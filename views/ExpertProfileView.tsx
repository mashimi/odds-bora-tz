
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ExpertProfileView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full">
            <span className="material-symbols-outlined block">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold">Wasifu wa Mtaalamu</h1>
          <button className="p-2">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </header>

      <main className="pb-32">
        {/* Profile Header */}
        <section className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="relative">
            <div 
              className="size-32 rounded-full border-4 border-primary shadow-2xl bg-cover bg-center"
              style={{ backgroundImage: `url('https://picsum.photos/seed/expert/200')` }}
            />
            <div className="absolute bottom-1 right-1 bg-accent-gold text-black text-[10px] font-black px-2.5 py-0.5 rounded-full border-2 border-background-dark uppercase">PRO</div>
          </div>
          <div className="flex flex-col items-center mt-5">
            <div className="flex items-center gap-1.5">
              <h2 className="text-2xl font-black tracking-tight">Juma Bet-Master</h2>
              <span className="material-symbols-outlined text-primary text-xl fill-icon">verified</span>
            </div>
            <p className="text-slate-500 text-sm mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-base">location_on</span> Dar es Salaam, Tanzania
            </p>
            <p className="text-slate-400 text-[10px] mt-1 uppercase font-bold tracking-widest">Mwanachama tangu Juni 2022</p>
          </div>

          <div className="w-full mt-8 flex gap-3">
            <button className="flex-1 h-12 bg-primary text-black font-black rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all">Fuata</button>
            <button className="size-12 bg-slate-200 dark:bg-white/10 rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined">mail</span>
            </button>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="px-4 py-2">
          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Ushindi" value="68%" trend="+5.2%" color="text-primary" />
            <StatCard label="Faida" value="+450k" sub="Tsh" color="text-accent-gold" />
            <StatCard label="Mikeka" value="124" sub="Jumla" color="text-slate-900 dark:text-white" />
          </div>
        </section>

        {/* History Section */}
        <section className="mt-8">
          <div className="flex items-center justify-between px-4 mb-4">
            <h3 className="text-lg font-black">Mikeka ya Zamani</h3>
            <button className="text-primary text-sm font-bold">Ona Yote</button>
          </div>
          
          <div className="space-y-px bg-slate-200 dark:bg-white/5 border-y border-slate-200 dark:border-white/5">
            <HistoryItem 
              match="Yanga SC vs Simba SC" 
              odds={1.85} 
              date="12 Feb 2024" 
              pick="Ushindi wa Nyumbani (1)" 
              status="WON"
            />
            <HistoryItem 
              match="Azam FC vs Coastal Union" 
              odds={2.10} 
              date="10 Feb 2024" 
              pick="Utabiri: Sare (X)" 
              status="LOST"
            />
            <HistoryItem 
              match="Arsenal vs Liverpool" 
              odds={1.95} 
              date="08 Feb 2024" 
              pick="Utabiri: GG (Pande zote kufunga)" 
              status="WON"
            />
          </div>
        </section>
      </main>
    </div>
  );
};

const StatCard = ({ label, value, trend, sub, color }: any) => (
  <div className="flex flex-col gap-1 rounded-2xl p-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
    <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">{label}</p>
    <p className={`${color} text-xl font-black`}>{value}</p>
    {trend && (
      <div className="flex items-center text-primary text-[9px] font-black">
        <span className="material-symbols-outlined text-[10px] font-black">trending_up</span> {trend}
      </div>
    )}
    {sub && <p className="text-slate-400 text-[9px] font-black uppercase mt-auto">{sub}</p>}
  </div>
);

const HistoryItem = ({ match, odds, date, pick, status }: any) => (
  <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark p-4 active:bg-slate-50 dark:active:bg-white/5 transition-colors">
    <div className={`size-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${status === 'WON' ? 'bg-primary/10 text-primary' : 'bg-slate-200 dark:bg-white/5 text-slate-400'}`}>
      <span className="material-symbols-outlined">sports_soccer</span>
    </div>
    <div className="flex flex-1 flex-col">
      <p className="font-bold text-sm line-clamp-1">{match}</p>
      <div className="flex items-center gap-2 mt-0.5">
        <span className="text-slate-400 text-[10px] font-bold">Odds: <span className="text-slate-900 dark:text-white">{odds}</span></span>
        <span className="size-1 bg-slate-300 rounded-full" />
        <span className="text-slate-400 text-[10px] font-bold uppercase">{date}</span>
      </div>
      <p className={`text-[10px] font-black mt-1 ${status === 'WON' ? 'text-primary' : 'text-slate-400'}`}>{pick}</p>
    </div>
    <div className={`px-2 py-1 rounded-lg flex items-center gap-1 border ${
      status === 'WON' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
    }`}>
      <span className="material-symbols-outlined text-xs font-black">{status === 'WON' ? 'check_circle' : 'cancel'}</span>
      <span className="text-[9px] font-black uppercase">{status === 'WON' ? 'SHINDA' : 'POTEZA'}</span>
    </div>
  </div>
);

export default ExpertProfileView;
