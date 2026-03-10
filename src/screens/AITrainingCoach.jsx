import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AITrainingCoach() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <div className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">AI Training Coach</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-primary/10 transition-colors text-primary">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto p-4 space-y-6">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold">AI Performance Score</h3>
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">Latest Session</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-primary/5 border border-primary/10 cursor-pointer" onClick={() => navigate('/session-report')}>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Performance Score</p>
              <div className="flex items-baseline gap-2">
                <p className="text-primary tracking-tight text-4xl font-extrabold">85<span className="text-lg text-slate-400">/100</span></p>
                <p className="text-emerald-600 dark:text-emerald-400 text-sm font-bold flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +5%
                </p>
              </div>
            </div>
          </div>
          <div className="@container">
            <div className="flex flex-1 flex-col items-start justify-between gap-4 rounded-xl border border-primary/20 bg-white dark:bg-slate-900 p-5 @[480px]:flex-row @[480px]:items-center shadow-sm">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-xl">insights</span>
                  <p className="text-slate-900 dark:text-slate-100 text-base font-bold leading-tight">Why this score?</p>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Your compression depth was excellent (5.2cm average), but consistency in rhythm fluctuated between 95 and 125 bpm. Focus on maintaining the 100-120 bpm range consistently.
                </p>
              </div>
              <Link className="text-sm font-bold leading-normal tracking-wide flex items-center gap-2 text-primary hover:underline whitespace-nowrap" to="/session-report">
                Full Metrics
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 py-2">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">MedTrain AI Chat</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
        </div>

        <section className="flex flex-col gap-4 pb-24">
          <div className="flex gap-3 max-w-[85%]">
            <div className="size-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-white text-sm">smart_toy</span>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                I noticed your compression rate was a bit inconsistent in the last minute. Try to maintain a steady rhythm like a heartbeat. Would you like to practice with a metronome overlay?
              </p>
              <span className="text-[10px] text-slate-400 mt-2 block">10:42 AM</span>
            </div>
          </div>

          <div className="flex gap-3 max-w-[85%] self-end flex-row-reverse">
            <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-sm">person</span>
            </div>
            <div className="bg-primary p-4 rounded-xl rounded-tr-none shadow-md">
              <p className="text-sm text-white leading-relaxed">
                Yes, that would help. Also, how can I improve my hand placement? I felt like I was slipping.
              </p>
              <span className="text-[10px] text-primary-foreground/60 text-white/70 mt-2 block text-right">10:43 AM</span>
            </div>
          </div>

          <div className="flex gap-3 max-w-[85%]">
            <div className="size-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-white text-sm">smart_toy</span>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                To prevent slipping, ensure your hands are centered on the lower half of the breastbone. Keep your elbows locked and use your body weight.
              </p>
              <div className="mt-3 overflow-hidden rounded-lg border border-slate-100 dark:border-slate-700">
                <img className="w-full h-32 object-cover" data-alt="Close up of medical training hand placement on mannequin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpO3L0U-GILGq23Q5_vGZ7_8FdaQ3CDsNjPU_l8NIMlcf2QZcFDUZpt9lGn7BpbfAOTm3qJ6NwU1HQp1uP3YECP1gmgotZUyiir0rsuA8GKM1MseqBQucPv88Nuc59JzkqQjmtI3_ynFSpLZXnGa1Z18ItyWG4LSLe1WIDoZBrjqBYKTByczWGpyfL69iehsEVADf8KFl13cANpz2QymYWYRyls18jFBh4JUWtw4lx6nQRA4AWijSI6sZE9u85wOIFuqsYCVrNGGM" />
              </div>
              <span className="text-[10px] text-slate-400 mt-2 block">10:43 AM</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-primary/10 p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">add_circle</span>
          </button>
          <div className="relative flex-1">
            <input className="w-full bg-white dark:bg-slate-800 border-none rounded-full py-3 px-5 pr-12 focus:ring-2 focus:ring-primary text-sm shadow-inner dark:text-slate-100 placeholder-slate-400" placeholder="Ask MedTrain AI..." type="text" />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 size-8 bg-primary rounded-full flex items-center justify-center text-white shadow-lg hover:bg-primary/90 transition-transform active:scale-95">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">mic</span>
          </button>
        </div>
      </footer>
    </div>
  );
}