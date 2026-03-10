import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Certifications() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        {/* Header Section */}
        <header className="flex items-center bg-white dark:bg-slate-900/50 p-4 sticky top-0 z-10 border-b border-primary/10 backdrop-blur-md">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">arrow_back</span>
          </div>
          <h1 className="text-xl font-bold leading-tight tracking-tight flex-1 ml-2">My Certifications</h1>
          <div className="flex gap-2">
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">search</span>
            </button>
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">more_vert</span>
            </button>
          </div>
        </header>

        {/* Tabs */}
        <nav className="bg-white dark:bg-slate-900/50 border-b border-primary/10">
          <div className="flex px-4">
            <button className="flex flex-1 flex-col items-center justify-center border-b-2 border-primary text-primary pb-3 pt-4 font-bold text-sm">
              Earned
            </button>
            <button className="flex flex-1 flex-col items-center justify-center border-b-2 border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 font-bold text-sm hover:text-primary transition-colors">
              In Progress
            </button>
            <button className="flex flex-1 flex-col items-center justify-center border-b-2 border-transparent text-slate-500 dark:text-slate-400 pb-3 pt-4 font-bold text-sm hover:text-primary transition-colors">
              Pending
            </button>
          </div>
        </nav>

        <main className="flex-1 pb-24">
          {/* Earned Section */}
          <div className="px-4 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Active Certifications (3)</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full uppercase tracking-wider">Verified</span>
            </div>
            <div className="space-y-4">
              {/* Certificate Card 1 */}
              <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm cursor-pointer">
                <div className="h-32 bg-primary/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary/30 text-6xl">verified_user</span>
                  </div>
                  <img className="w-full h-full object-cover mix-blend-overlay opacity-60" data-alt="Close up of medical training equipment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCXDkqIjpNVgFMNVXWPfhd4yaUlE3xSLBxxA_VpdwML0u7IccV-06kr8Xe2DWc2bLaCO-yoYCZdHcM7vxi41kaMSdIg8XQzkFkPIh1gpTZNotY1jcvLj13mG0457y1IOdgyTTcNkYh2h-V9K8mygG3UOGFmNS8RRRHDLuUlDN0KMS1Auicq8Eb7tcvGAbm-hkXufy_UuSeI6WBfIs6oY4QokSZOTrr3DNUN4qphJCFxZ-T5aqfGdYDaKOvDQd7O4bGX1H0OE6Yq_8" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Basic Life Support (BLS)</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Issued by American Heart Association</p>
                  <div className="mt-4 grid grid-cols-2 gap-4 border-t border-primary/5 pt-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Earned</p>
                      <p className="text-sm font-semibold">Oct 12, 2023</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Expires</p>
                      <p className="text-sm font-semibold text-primary">Oct 12, 2025</p>
                    </div>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-white text-sm font-bold shadow-lg shadow-primary/20">
                      <span className="material-symbols-outlined text-sm">download</span>
                      Download
                    </button>
                    <button className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <span className="material-symbols-outlined text-[20px]">share</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Certificate Card 2 */}
              <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm cursor-pointer">
                <div className="h-32 bg-primary/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary/30 text-6xl">emergency</span>
                  </div>
                  <img className="w-full h-full object-cover mix-blend-overlay opacity-60" data-alt="Advanced cardiac life support training session" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKw_GLX5UL_UxzOsWlCdj4K8w0Giesz8LJaJSrcnbeBS1T9KPii5pKatc1LQVivctgE-XiLnOA9-EU17p4_SqlEPjq44VcK-2MaLdfnCF2WYJKXMJQtW_uQGIAwk9VfgLro1sE4kWj6vzOdyAO9QvFeVIfQKqYHg8r9h1h5oRGcCyQ46TgFJiXjD5U8fQuncLBrk3lQOyx23iV43lePcnngRNpPVWn0VoCqKaj8WGU9hK1jQacufxKBEIODXkLOhB4WJ1NQq3Ax4U" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Advanced Cardiac Life Support</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Issued by General Medical Council</p>
                  <div className="mt-4 grid grid-cols-2 gap-4 border-t border-primary/5 pt-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Earned</p>
                      <p className="text-sm font-semibold">Jan 05, 2024</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Expires</p>
                      <p className="text-sm font-semibold text-primary">Jan 05, 2026</p>
                    </div>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-white text-sm font-bold shadow-lg shadow-primary/20">
                      <span className="material-symbols-outlined text-sm">download</span>
                      Download
                    </button>
                    <button className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <span className="material-symbols-outlined text-[20px]">share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          <div className="px-4 pt-8">
            <h2 className="text-lg font-bold mb-4">In Progress</h2>
            <div className="space-y-3">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-primary/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold">Pediatric Advanced Life Support (PALS)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Estimated Completion: Mar 20, 2024</p>
                  </div>
                  <div className="text-primary font-bold text-sm">75%</div>
                </div>
                <div className="w-full h-2 bg-primary/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    <div className="size-6 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[12px]">person</span>
                    </div>
                    <div className="size-6 rounded-full border-2 border-white dark:border-slate-900 bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                      +3
                    </div>
                  </div>
                  <button className="text-primary text-xs font-bold flex items-center gap-1" onClick={() => navigate('/topics')}>
                    Continue Lesson <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-primary/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold">Infection Control &amp; Prevention</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Estimated Completion: Apr 15, 2024</p>
                  </div>
                  <div className="text-primary font-bold text-sm">30%</div>
                </div>
                <div className="w-full h-2 bg-primary/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '30%' }}></div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-[10px] text-slate-400">Next module: Sterile Environment Protocols</p>
                  <button className="text-primary text-xs font-bold flex items-center gap-1" onClick={() => navigate('/topics')}>
                    Resume <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Navigation Bar */}
        <footer className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-primary/10 px-6 py-2 pb-6 flex justify-between items-center z-20">
          <Link className="flex flex-col items-center gap-1 text-slate-400" to="/dashboard">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400" to="/topics">
            <span className="material-symbols-outlined">school</span>
            <span className="text-[10px] font-medium">Learn</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-primary" to="/certifications">
            <span className="material-symbols-outlined font-variation-fill" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
            <span className="text-[10px] font-bold">Certs</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400" to="/history">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-medium">Stats</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400" to="/certifications">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
        </footer>
      </div>
    </div>
  );
}