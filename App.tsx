
import React from 'react';
import Hero from './components/Hero.tsx';
import Features from './components/Features.tsx';
import UsageChart from './components/UsageChart.tsx';
import NetworkShowcase from './components/NetworkShowcase.tsx';
import TimelineShowcase from './components/TimelineShowcase.tsx';
import { Download, Activity, ArrowUpRight, Share2, Star } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-cyan-500 selection:text-slate-950">
      {/* HUD Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
        <div className="glass px-8 py-4 rounded-full border-white/10 flex items-center justify-between shadow-2xl">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
              <Activity className="text-slate-950" size={16} />
            </div>
            <span className="font-black text-xl tracking-tighter text-white">SPEED_METER</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['Dashboard', 'Health', 'Timeline', 'History'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="mono text-[10px] font-bold text-slate-400 hover:text-cyan-400 uppercase tracking-widest transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <a 
            href="https://play.google.com/store/apps/details?id=com.iqraa.internetspeedmeter"
            target="_blank"
            className="flex items-center space-x-2 bg-white text-slate-950 px-5 py-2.5 rounded-full text-xs font-black hover:bg-cyan-400 transition-all shadow-lg shadow-white/5"
          >
            <span>INSTALL</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>

      <main>
        <div id="dashboard">
          <Hero />
        </div>
        
        <div id="health">
          <NetworkShowcase />
        </div>

        <div id="timeline">
          <TimelineShowcase />
        </div>

        <section id="history" className="py-24 relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-5 gap-1">
              <div className="lg:col-span-3">
                <UsageChart />
              </div>
              <div className="lg:col-span-2 glass p-10 border-white/5 flex flex-col justify-center">
                <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter leading-tight">
                  Smart Data <br/> Insights
                </h2>
                <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                  Average daily use, peak days & full 14-day history. Stay in control with budget progress and variance alerts.
                </p>
                <div className="space-y-4">
                  <div className="glass p-6 rounded-2xl border-white/5">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Monthly Cap</span>
                      <span className="text-green-400 font-bold">17.6%</span>
                    </div>
                    <div className="text-2xl font-black text-white mb-4">50.0 GB</div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[17.6%] bg-green-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div id="specs">
          <Features />
        </div>
      </main>

      {/* Footer / Final CTA */}
      <footer className="pt-32 pb-16 relative overflow-hidden bg-slate-950/50">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto px-6 text-center">
          <div className="mb-20">
            <h2 className="text-8xl font-black text-white/5 select-none pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 leading-none tracking-tighter">
              SPEED_LITE
            </h2>
            <div className="relative z-10">
              <p className="mono text-xs text-slate-500 uppercase tracking-[0.4em] mb-6">Lightweight & Ad-Free Experience</p>
              <a 
                href="https://play.google.com/store/apps/details?id=com.iqraa.internetspeedmeter"
                target="_blank"
                className="inline-flex items-center px-16 py-8 bg-cyan-500 text-slate-950 font-black text-2xl rounded-2xl hover:scale-105 transition-all shadow-2xl shadow-cyan-500/20 group"
              >
                DOWNLOAD NOW
                <ArrowUpRight className="ml-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={28} />
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-slate-500 mono text-[10px] pt-12 border-t border-white/5 relative z-10">
            <div>
              [PRO_VERSION: 4.2.0] &copy; 2024 IQRAA_APPS_LABS
            </div>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-cyan-400 transition-colors">PRIVACY_POLICY</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">SUPPORT_HQ</a>
              <Share2 size={14} className="hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
