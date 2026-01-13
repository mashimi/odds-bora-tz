
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SettingsView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark p-4 border-b border-slate-200 dark:border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full">
            <span className="material-symbols-outlined block">arrow_back_ios</span>
          </button>
          <h2 className="text-lg font-bold">Mipangilio ya Akaunti</h2>
        </div>
      </header>

      <main className="p-4 space-y-8 pb-32">
        <section>
          <h3 className="text-sm font-black uppercase text-slate-400 tracking-widest mb-4">Wasifu Wangu</h3>
          <div className="flex items-center gap-4 p-4 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
            <div className="size-16 rounded-full border-2 border-primary bg-cover bg-center shadow-lg" style={{ backgroundImage: `url('https://picsum.photos/seed/user1/200')` }} />
            <div className="flex-1">
              <h4 className="font-bold text-lg">Baraka Juma</h4>
              <p className="text-sm text-slate-400">baraka.juma@tanzania.com</p>
            </div>
            <span className="material-symbols-outlined text-slate-300">chevron_right</span>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-black uppercase text-slate-400 tracking-widest">Arifa</h3>
          <div className="space-y-2">
            <ToggleItem icon="sports_soccer" label="Mechi Kuanza" defaultChecked />
            <ToggleItem icon="lightbulb" label="Tabiri Mpya" defaultChecked />
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-black uppercase text-slate-400 tracking-widest">Mpangilio</h3>
          <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 divide-y divide-slate-100 dark:divide-white/5">
            <div className="flex items-center justify-between p-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">language</span>
                <span className="font-medium">Lugha</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm text-primary font-bold">Kiswahili</span>
                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">dark_mode</span>
                <span className="font-medium">Mandhari ya Giza</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-white/10 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-black uppercase text-slate-400 tracking-widest">Taarifa & Msaada</h3>
          <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 divide-y divide-slate-100 dark:divide-white/5">
            <NavItem label="Vigezo na Masharti" icon="description" />
            <NavItem label="Msaada na Mawasiliano" icon="help_center" />
          </div>
        </section>

        <button className="w-full h-14 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 rounded-2xl flex items-center justify-center gap-2 font-black transition-all">
          <span className="material-symbols-outlined">logout</span>
          Ondoka kwenye Akaunti
        </button>
        
        <p className="text-center text-slate-500 text-[10px] uppercase font-bold tracking-widest">Toleo 2.4.1 (Tanzania)</p>
      </main>
    </div>
  );
};

const ToggleItem = ({ icon, label, defaultChecked }: { icon: string; label: string; defaultChecked?: boolean }) => (
  <div className="flex items-center justify-between p-4 bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
    <div className="flex items-center gap-3">
      <div className="size-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-primary">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <span className="font-medium">{label}</span>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-white/10 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
  </div>
);

const NavItem = ({ label, icon }: { label: string; icon: string }) => (
  <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-slate-400">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
    <span className="material-symbols-outlined text-slate-300">chevron_right</span>
  </div>
);

export default SettingsView;
