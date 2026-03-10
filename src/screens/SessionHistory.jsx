import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function SessionHistory() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col max-w-md mx-auto shadow-2xl bg-white dark:bg-background-dark overflow-x-hidden">
        <header className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
          <div className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">Session History</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 bg-transparent text-primary hover:bg-primary/10">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
        </header>

        <main className="flex-1 pb-24">
          <section className="px-4 py-6">
            <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-5 border border-primary/10">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Performance Trend</p>
                  <p className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight tracking-tight">85% Avg</p>
                </div>
                <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-sm">trending_up</span>
                  <p className="text-green-600 dark:text-green-400 text-xs font-bold leading-normal">+12%</p>
                </div>
              </div>
              <p className="text-primary/70 dark:text-primary/50 text-xs font-normal mb-4">Improvement over the last 30 days</p>
              <div className="flex min-h-[140px] flex-col gap-4">
                <svg fill="none" height="100" preserveAspectRatio="none" viewBox="0 0 472 100" width="100%" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 80C20 80 40 20 60 20C80 20 100 40 120 40C140 40 160 90 180 90C200 90 220 30 240 30C260 30 280 80 300 80C320 80 340 10 360 10C380 10 400 70 420 70C440 70 460 30 472 30V100H0V80Z" fill="url(#trend-gradient)"></path>
                  <path d="M0 80C20 80 40 20 60 20C80 20 100 40 120 40C140 40 160 90 180 90C200 90 220 30 240 30C260 30 280 80 300 80C320 80 340 10 360 10C380 10 400 70 420 70C440 70 460 30 472 30" stroke="#5f00b8" strokeLinecap="round" strokeWidth="3"></path>
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="trend-gradient" x1="236" x2="236" y1="0" y2="100">
                      <stop stopColor="#5f00b8" stopOpacity="0.2"></stop>
                      <stop offset="1" stopColor="#5f00b8" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-between px-1">
                  <span className="text-primary/60 text-[10px] font-bold">MON</span>
                  <span className="text-primary/60 text-[10px] font-bold">TUE</span>
                  <span className="text-primary/60 text-[10px] font-bold">WED</span>
                  <span className="text-primary/60 text-[10px] font-bold">THU</span>
                  <span className="text-primary/60 text-[10px] font-bold">FRI</span>
                  <span className="text-primary/60 text-[10px] font-bold">SAT</span>
                  <span className="text-primary/60 text-[10px] font-bold">SUN</span>
                </div>
              </div>
            </div>
          </section>

          <div className="px-4 py-2 sticky top-[64px] bg-white dark:bg-background-dark z-10 space-y-3">
            <div className="flex w-full items-stretch rounded-xl h-12 bg-primary/5 dark:bg-primary/10 border border-primary/5 focus-within:border-primary/30 transition-all">
              <div className="text-primary/60 flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="w-full border-none bg-transparent focus:ring-0 text-slate-900 dark:text-slate-100 placeholder:text-primary/40 text-sm" placeholder="Search training modules..." type="text" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-white px-4 text-xs font-semibold">
                All Sessions
              </button>
              <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary/5 dark:bg-primary/10 text-slate-700 dark:text-slate-300 px-4 text-xs font-semibold border border-primary/10">
                CPR <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
              <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary/5 dark:bg-primary/10 text-slate-700 dark:text-slate-300 px-4 text-xs font-semibold border border-primary/10">
                Tourniquet <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
              <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary/5 dark:bg-primary/10 text-slate-700 dark:text-slate-300 px-4 text-xs font-semibold border border-primary/10">
                First Aid <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
            </div>
          </div>

          <section className="px-4 pt-2 space-y-4">
            <div className="group bg-white dark:bg-slate-900/40 rounded-xl p-4 border border-slate-100 dark:border-primary/10 shadow-sm hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                  <div className="size-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                    <span className="material-symbols-outlined">favorite</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">CPR Basics</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Oct 24, 2023 • 02:30 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">94%</p>
                  <p className="text-[10px] text-primary/60 uppercase font-bold tracking-wider">Score</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-primary/5">
                <div className="flex -space-x-2">
                  <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center border-2 border-white dark:border-slate-900">
                    <span className="material-symbols-outlined text-[14px]">timer</span>
                  </div>
                  <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center border-2 border-white dark:border-slate-900">
                    <span className="material-symbols-outlined text-[14px]">bolt</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-colors" onClick={() => navigate('/session-report')}>
                  View Report
                </button>
              </div>
            </div>

            <div className="group bg-white dark:bg-slate-900/40 rounded-xl p-4 border border-slate-100 dark:border-primary/10 shadow-sm hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                  <div className="size-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <span className="material-symbols-outlined">healing</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">Tourniquet Application</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Oct 22, 2023 • 10:15 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">78%</p>
                  <p className="text-[10px] text-primary/60 uppercase font-bold tracking-wider">Score</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-primary/5">
                <span className="text-[11px] text-slate-400 dark:text-slate-500 italic">Retake suggested</span>
                <button className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/90 transition-colors" onClick={() => navigate('/session-report')}>
                  View Report
                </button>
              </div>
            </div>

            <div className="group bg-white dark:bg-slate-900/40 rounded-xl p-4 border border-slate-100 dark:border-primary/10 shadow-sm hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                  <div className="size-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <span className="material-symbols-outlined">medical_services</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">General First Aid</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Oct 20, 2023 • 04:45 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">88%</p>
                  <p className="text-[10px] text-primary/60 uppercase font-bold tracking-wider">Score</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-primary/5">
                <div className="flex items-center gap-1 text-emerald-500">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  <span className="text-[11px] font-medium">Passed</span>
                </div>
                <button className="px-4 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-colors" onClick={() => navigate('/session-report')}>
                  View Report
                </button>
              </div>
            </div>

            <div className="group bg-white dark:bg-slate-900/40 rounded-xl p-4 border border-slate-100 dark:border-primary/10 shadow-sm hover:border-primary/30 transition-all opacity-80">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                  <div className="size-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <span className="material-symbols-outlined">emergency</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">AED Simulation</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Oct 18, 2023 • 09:00 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">92%</p>
                  <p className="text-[10px] text-primary/60 uppercase font-bold tracking-wider">Score</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-primary/5">
                <span className="text-[11px] text-slate-400 italic">Great improvement!</span>
                <button className="px-4 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-colors" onClick={() => navigate('/session-report')}>
                  View Report
                </button>
              </div>
            </div>
          </section>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-primary/10 px-4 pb-4 pt-2 flex items-center justify-around z-20">
          <Link className="flex flex-col items-center gap-1 text-primary/60 hover:text-primary transition-colors" to="/dashboard">
            <span className="material-symbols-outlined">home</span>
            <p className="text-[10px] font-medium uppercase tracking-wider">Home</p>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-primary/60 hover:text-primary transition-colors" to="/topics">
            <span className="material-symbols-outlined">school</span>
            <p className="text-[10px] font-medium uppercase tracking-wider">Training</p>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-primary relative" to="/history">
            <div className="absolute -top-1 right-0 w-1.5 h-1.5 bg-primary rounded-full"></div>
            <span className="material-symbols-outlined font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
            <p className="text-[10px] font-bold uppercase tracking-wider">History</p>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-primary/60 hover:text-primary transition-colors" to="/certifications">
            <span className="material-symbols-outlined">account_circle</span>
            <p className="text-[10px] font-medium uppercase tracking-wider">Profile</p>
          </Link>
        </nav>
      </div>
    </div>
  );
}