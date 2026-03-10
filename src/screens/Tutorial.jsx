import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Tutorial() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="bg-background-light dark:bg-background-dark border-b border-primary/10">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button aria-label="Go back" className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight flex-1 text-center pr-10">CPR Training: Adult</h1>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        {/* Progress Section */}
        <div className="flex flex-col gap-3 p-6">
          <div className="flex gap-6 justify-between items-end">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-wider">Module 1</span>
              <p className="text-slate-900 dark:text-slate-100 text-base font-semibold">Procedure Progress</p>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Step 2 of 5</p>
          </div>
          <div className="h-3 w-full bg-primary/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>

        {/* Instructional Image Section */}
        <div className="px-6 py-2">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl shadow-primary/5 bg-slate-200 dark:bg-slate-800 border border-primary/10">
            <div className="absolute inset-0 bg-cover bg-center" data-alt="Person demonstrating hand placement for CPR chest compressions" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQ5oED00kvMworSiNfoOC--eAQFLAHfui2xtGVEYBRZteKpFaQwFn8mJt2n4Z2yAwUflaMsARhcPDsxTAz6erGE2QL6JUlJq5vQ7upc_X3c6g6txQ13hVsHsKEUyEXooW9fjdAGMYEsA_5zKEvmvupu-3mJxLDb2pmxw-cYijRDGbM0TVYqhMxZs5SEYxrB0SlrH2E_gntugMJujDfw0sUFuTl3RHtjxgP7Si4WByg-QLkcugcT_GokMrn9PKFxI78aZXJNgDD3gU")' }}>
            </div>
            {/* Play/Overlay Indicator */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer">
              <div className="w-16 h-16 bg-white/90 dark:bg-primary/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary dark:text-white text-4xl">play_arrow</span>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
              0:15 / 0:45
            </div>
          </div>
        </div>

        {/* Instruction Text */}
        <div className="px-6 py-6 space-y-4">
          <h2 className="text-slate-900 dark:text-slate-100 text-2xl font-bold leading-tight">Hand Placement</h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
            Place the heel of one hand in the center of the person's chest. Place the heel of your other hand on top of the first hand and interlace your fingers.
          </p>
          {/* Key Tips */}
          <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">lightbulb</span>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Keep your arms straight and your shoulders directly over your hands.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Action Section */}
        <div className="mt-auto p-6 space-y-3 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 dark:via-background-dark/95 to-transparent">
          <button className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2" onClick={() => navigate('/live-training')}>
            <span>Start Practice Session</span>
            <span className="material-symbols-outlined">exercise</span>
          </button>
          <button className="w-full bg-white dark:bg-primary/10 border-2 border-primary/20 text-primary dark:text-primary/90 font-bold py-4 px-6 rounded-xl hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
            <span>Next Step</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Navigation Tab Bar (Mobile style) */}
      <nav className="bg-white dark:bg-background-dark border-t border-primary/10 px-6 py-3">
        <div className="max-w-2xl mx-auto flex justify-around items-center">
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" onClick={() => navigate('/topics')}>
            <span className="material-symbols-outlined">menu_book</span>
            <span className="text-[10px] font-bold uppercase">Learn</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            <span className="text-[10px] font-bold uppercase">Training</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors" onClick={() => navigate('/history')}>
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-bold uppercase">Stats</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-bold uppercase">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}