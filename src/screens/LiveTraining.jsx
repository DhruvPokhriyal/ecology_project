import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LiveTraining() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined text-2xl">close</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">Live Training Session</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 bg-transparent text-slate-900 dark:text-slate-100 p-0" onClick={() => navigate('/ai-coach')}>
              <span className="material-symbols-outlined text-2xl">help</span>
            </button>
          </div>
        </div>

        <div className="flex gap-4 py-6 px-4">
          <div className="flex grow basis-0 flex-col items-stretch gap-2">
            <div className="flex h-16 grow items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 border border-primary/20">
              <p className="text-primary text-2xl font-bold leading-tight">08</p>
            </div>
            <div className="flex items-center justify-center">
              <p className="text-slate-600 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Minutes</p>
            </div>
          </div>
          <div className="flex grow basis-0 flex-col items-stretch gap-2">
            <div className="flex h-16 grow items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 border border-primary/20">
              <p className="text-primary text-2xl font-bold leading-tight">42</p>
            </div>
            <div className="flex items-center justify-center">
              <p className="text-slate-600 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Seconds</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center px-4 py-4 text-center">
          <div className="mb-2 px-4 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">warning</span>
            ACTION REQUIRED
          </div>
          <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight">Increase Pressure</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xs">Apply more force to the windlass to ensure complete arterial occlusion.</p>
        </div>

        <div className="flex flex-col gap-4 p-4">
          <div className="bg-white dark:bg-slate-800/50 p-5 rounded-xl border border-primary/10 shadow-sm cursor-pointer" onClick={() => navigate('/diagnostics')}>
            <div className="flex gap-6 justify-between mb-3">
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold">Pressure Level</p>
              <p className="text-primary text-sm font-bold">65% - Fitting</p>
            </div>
            <div className="relative h-4 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-500" style={{ width: '65%' }}></div>
              <div className="absolute top-0 left-[85%] h-full w-0.5 bg-red-500/50"></div>
            </div>
            <div className="flex justify-between mt-2">
              <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold">Loose</p>
              <p className="text-primary text-[10px] uppercase font-black">Optimal</p>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold">Overtight</p>
            </div>
            <p className="mt-3 text-primary text-sm font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">info</span>
              Target: Occlusion reached at 85%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-4">
          <div className="flex flex-col gap-3 rounded-xl border border-primary/10 bg-white dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between">
              <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <span className="material-symbols-outlined text-green-500">check_circle</span>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-slate-900 dark:text-slate-100 text-sm font-bold">Position</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-tight">Proximal to wound (2-3 inches above)</p>
            </div>
            <div className="mt-2 text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-widest">Good Position</div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-primary/10 bg-white dark:bg-slate-800/50 p-4">
            <div className="flex items-center justify-between">
              <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <span className="material-symbols-outlined text-amber-500">error</span>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-slate-900 dark:text-slate-100 text-sm font-bold">Correctness</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-tight">High and Tight placement verified</p>
            </div>
            <div className="mt-2 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">Adjust Tension</div>
          </div>
        </div>

        <div className="mt-auto p-4 mb-8">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-colors flex items-center justify-center gap-2" onClick={() => navigate('/session-report')}>
            <span className="material-symbols-outlined">stop_circle</span>
            End Session
          </button>
        </div>

        <div className="px-4 pb-8">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-primary/20">
            <img className="w-full h-full object-cover grayscale-[0.5] opacity-80" data-alt="First aid simulation on a medical training mannequin arm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_TwpbTz7vvvG8M3iz5dRNtB55mjtltbSiB2ah-pO_z7Zm0evmEyGynWFGuiqtrNlUzTLBMWOBT1qCAcLKXl_ObWzvgQsZUIYu03Znurmdzir1XHz93uHeW8S1gi_8kERxpF98WJrhL0zm4__tuaT6DxH_jX_5WhGZrceUWqtUGuZZNe9Zi-3HC7dCS-zPtTQ_xy3u-4JncGoluN5rQMjt7zvNNyIHF_0DT4qs1u9sORG6AFhXM8SnDhfDJYU5LT6WvUPwK2SgITo" />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <div className="size-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-white text-xs font-bold uppercase">Live AR Feed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}