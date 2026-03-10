import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function SessionReport() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex items-center bg-background-light dark:bg-background-dark p-4 sticky top-0 z-10 border-b border-primary/10">
          <div className="text-primary flex size-12 shrink-0 items-center justify-center cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 ml-2">Session Analysis</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-transparent text-primary hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </div>

        <main className="max-w-5xl mx-auto w-full p-4 space-y-6">
          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl overflow-hidden border border-primary/20">
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                  <span className="material-symbols-outlined text-3xl">medical_services</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Adult CPR Certification</h1>
                  <p className="text-slate-500 dark:text-slate-400">Completed Oct 24, 2023 • 14:30 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  PASSED
                </div>
                <div className="bg-primary text-white px-6 py-2 rounded-full font-bold text-xl flex items-center">
                  88/100
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-primary/10 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Avg Compression Depth</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">54mm</p>
                <span className="text-green-600 dark:text-green-400 text-xs font-bold">+4% vs last</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Target: 50-60mm</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-primary/10 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Compression Rate</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">108 bpm</p>
                <span className="text-primary text-xs font-bold">Optimal</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Target: 100-120 bpm</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-primary/10 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Flow Fraction</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">82%</p>
                <span className="text-red-500 text-xs font-bold">-2% vs last</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Target: &gt;80%</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-primary/10 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Recoil Accuracy</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">96%</p>
                <span className="text-primary text-xs font-bold">Excellent</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Target: &gt;90%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-primary/10 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">show_chart</span>
                Compression Depth (mm)
              </h3>
              <div className="h-48 w-full flex flex-col justify-end">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 120">
                  <path d="M0 80 Q 50 20, 100 40 T 200 60 T 300 30 T 400 50" fill="none" stroke="#5f00b8" strokeLinecap="round" strokeWidth="3"></path>
                  <rect fill="#5f00b8" fillOpacity="0.05" height="40" width="400" x="0" y="40"></rect>
                </svg>
                <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                  <span>0s</span><span>30s</span><span>60s</span><span>90s</span><span>120s</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 italic">Shaded area represents target range (50mm-60mm).</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-primary/10 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">bar_chart</span>
                Rate Stability (bpm)
              </h3>
              <div className="grid grid-cols-5 items-end gap-3 h-48 px-2">
                <div className="bg-primary/20 rounded-t-lg h-[60%] w-full relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">102</div>
                </div>
                <div className="bg-primary/20 rounded-t-lg h-[80%] w-full relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">115</div>
                </div>
                <div className="bg-primary rounded-t-lg h-[75%] w-full relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">110</div>
                </div>
                <div className="bg-primary/20 rounded-t-lg h-[65%] w-full relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">105</div>
                </div>
                <div className="bg-primary/20 rounded-t-lg h-[70%] w-full relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">108</div>
                </div>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 tracking-widest uppercase px-2">
                <span>Set 1</span><span>Set 2</span><span>Set 3</span><span>Set 4</span><span>Set 5</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-xl border border-primary/10 shadow-sm">
              <h3 className="text-lg font-bold mb-4">Protocol Checklist</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Check Scene Safety</p>
                    <p className="text-xs text-slate-500">Completed in 2s</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Call for Help / AED</p>
                    <p className="text-xs text-slate-500">Completed in 4s</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Check Breathing</p>
                    <p className="text-xs text-slate-500">Completed in 5s</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-amber-500">warning</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Minimize Interruptions</p>
                    <p className="text-xs text-slate-500">Pause detected: 12s</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Hand Placement</p>
                    <p className="text-xs text-slate-500">100% correct position</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-2 bg-primary/5 dark:bg-primary/20 p-6 rounded-xl border border-primary/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-8xl text-primary">psychology</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">auto_awesome</span>
                  AI Performance Insights
                </h3>
                <div className="space-y-4">
                  <div className="bg-white/80 dark:bg-slate-900/50 p-4 rounded-lg border border-primary/10">
                    <h4 className="font-bold text-primary mb-1">Key Strength</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">Your compression rate is remarkably stable at 108-110 bpm. This consistency provides optimal blood flow during resuscitation efforts. Great job maintaining rhythm under pressure.</p>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-900/50 p-4 rounded-lg border border-primary/10">
                    <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">Area for Improvement</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">You tended to slightly shallow your compressions during the second minute (averaging 48mm). Focus on core engagement and weight distribution to maintain the 50mm+ depth as fatigue sets in.</p>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-900/50 p-4 rounded-lg border border-primary/10">
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Next Learning Goal</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300">Practice 'Advanced Airway Integration'. Try the next module to learn how to coordinate compressions with a second rescuer providing ventilations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 pb-12">
            <button className="flex-1 bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2" onClick={() => navigate('/live-training')}>
              <span className="material-symbols-outlined">restart_alt</span>
              Retake Session
            </button>
            <button className="flex-1 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-primary/20 font-bold py-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2" onClick={() => navigate('/history')}>
              <span className="material-symbols-outlined">school</span>
              Next Lesson
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}