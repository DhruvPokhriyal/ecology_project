import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function TopicSelection() {
  const navigate = useNavigate();

  const handleTopicClick = () => {
    navigate('/training-mode');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-slate-900 shadow-xl">
      {/* Header */}
      <div className="flex items-center p-4 pb-2 justify-between bg-white dark:bg-slate-900 sticky top-0 z-10">
        <div className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 cursor-pointer" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">First Aid Training</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-full size-10 hover:bg-primary/10 text-primary">
            <span className="material-symbols-outlined">info</span>
          </button>
        </div>
      </div>

      {/* Progress Section */}
      <div className="px-4 py-2">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Module Progress</span>
            <span className="text-xs font-bold text-primary">65%</span>
          </div>
          <div className="w-full bg-primary/20 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <label className="flex flex-col w-full">
          <div className="flex w-full items-stretch rounded-xl h-12 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
            <div className="text-slate-500 dark:text-slate-400 flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input className="form-input w-full border-none bg-transparent focus:ring-0 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 px-3 text-base font-normal leading-normal" placeholder="Search medical topics..." defaultValue="" />
          </div>
        </label>
      </div>

      {/* Category Filters */}
      <div className="flex gap-3 px-4 py-2 overflow-x-auto no-scrollbar">
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 shadow-sm">
          <span className="text-sm font-medium">All Topics</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-5 border border-slate-200 dark:border-slate-700">
          <span className="text-sm font-medium">Life Support</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-5 border border-slate-200 dark:border-slate-700">
          <span className="text-sm font-medium">Trauma</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-5 border border-slate-200 dark:border-slate-700">
          <span className="text-sm font-medium">Bites</span>
        </button>
      </div>

      {/* Topics List */}
      <div className="flex-1 px-4 pt-4 pb-24">
        <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold mb-4">Recommended for You</h3>
        <div className="space-y-4">
          {/* Topic Card 1 */}
          <div className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-3xl">emergency</span>
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Adult CPR</h4>
                  <span className="rounded-full bg-green-100 dark:bg-green-900/30 px-2 py-0.5 text-[10px] font-bold text-green-700 dark:text-green-400 uppercase tracking-wider">Completed</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">Basic life support and chest compressions for adults.</p>
                <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">timer</span> 15 min</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">bar_chart</span> Beginner</span>
                </div>
              </div>
            </div>
          </div>

          {/* Topic Card 2 */}
          <div className="group relative flex flex-col gap-3 rounded-xl border-2 border-primary bg-primary/5 dark:bg-primary/10 p-4 shadow-sm cursor-pointer" onClick={handleTopicClick}>
            <div className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">Next Up</div>
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                <span className="material-symbols-outlined text-3xl">child_care</span>
              </div>
              <div className="flex flex-1 flex-col">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Infant CPR</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">Specialized techniques for babies and toddlers.</p>
                <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">timer</span> 20 min</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">bar_chart</span> Intermediate</span>
                </div>
              </div>
              <div className="flex items-center justify-center self-center">
                <span className="material-symbols-outlined text-primary">play_circle</span>
              </div>
            </div>
          </div>

          {/* Module Section Header */}
          <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold pt-4 mb-4">Tourniquet Module</h3>

          {/* Topic Card 3 */}
          <div className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm hover:border-primary/50 transition-colors opacity-50 cursor-not-allowed">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                <span className="material-symbols-outlined text-3xl">pest_control_rodent</span>
              </div>
              <div className="flex flex-1 flex-col">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Snake Bite</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">Emergency pressure immobilization for venomous bites.</p>
                <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">timer</span> 10 min</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">lock</span> Requires Level 3</span>
                </div>
              </div>
              <div className="flex items-center justify-center self-center">
                <span className="material-symbols-outlined text-slate-300">lock</span>
              </div>
            </div>
          </div>

          {/* Topic Card 4 */}
          <div className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm hover:border-primary/50 transition-colors cursor-pointer" onClick={handleTopicClick}>
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined text-3xl">healing</span>
              </div>
              <div className="flex flex-1 flex-col">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Deep Cut / Laceration</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">Applying tourniquets to stop life-threatening bleeding.</p>
                <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">timer</span> 12 min</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">bar_chart</span> Advanced</span>
                </div>
              </div>
              <div className="flex items-center justify-center self-center">
                <span className="material-symbols-outlined text-primary">chevron_right</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-20 flex max-w-md mx-auto justify-between border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-6 pb-6 pt-3">
        <Link className="flex flex-col items-center gap-1 text-primary" to="/topics">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>school</span>
          <p className="text-xs font-bold leading-normal">Learn</p>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="/digital-twin">
          <span className="material-symbols-outlined">play_circle</span>
          <p className="text-xs font-medium leading-normal">Practice</p>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="/history">
          <span className="material-symbols-outlined">analytics</span>
          <p className="text-xs font-medium leading-normal">Stats</p>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="/certifications">
          <span className="material-symbols-outlined">account_circle</span>
          <p className="text-xs font-medium leading-normal">Profile</p>
        </Link>
      </div>
    </div>
  );
}