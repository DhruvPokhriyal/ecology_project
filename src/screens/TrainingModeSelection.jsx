import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function TrainingModeSelection() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-4 py-4 flex items-center justify-between">
        <button className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined text-primary">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Training Hub</h1>
        <div className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">info</span>
        </div>
      </nav>

      {/* Header Section */}
      <header className="px-6 pt-8 pb-4 text-center">
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-2xl bg-primary/10 text-primary">
          <span className="material-symbols-outlined text-4xl">medical_services</span>
        </div>
        <h2 className="text-2xl font-bold leading-tight mb-2">Select Training Mode</h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xs mx-auto">
          Choose the environment that best fits your current clinical learning objectives.
        </p>
      </header>

      {/* Main Content: Mode Selection Cards */}
      <main className="flex-1 px-4 py-6 space-y-4">
        {/* Guided Tutorial Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-primary/5 shadow-sm hover:border-primary/30 transition-all flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-3xl">school</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">Guided Tutorial</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Step-by-step instructions with real-time visual cues and narrated clinical guidance.
              </p>
            </div>
          </div>
          <div className="w-full aspect-video rounded-lg overflow-hidden bg-primary/5 relative">
            <div className="absolute inset-0 bg-cover bg-center" data-alt="Medical professional pointing at a digital anatomical display" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxrQBqxOtJwJuJjLhuLbTAJuC9pm7JVhQyHjWlgoMXU_OZLy8akLdwdrym-c_HohJtdwy7P2rpf1Vpclep0jcUKr0wWqnid6BHP6InbjrfEp_doKlvFaoBQ8wRHAJqNZb0oT8_w7wRhwzoN6Wh4j6DlEAwzoYjGjeKqmx79j-4AzCD7LxellJMiJfINh0ApxybVC8N7g-eT4W--zitoZzgiDsgFZuXuXQqYMis-38_9F2RiFLwPhfNPTiE0NmWYXgIG3zZ0dMYUas')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white text-xs font-medium px-2 py-1 bg-primary/80 rounded backdrop-blur-sm">Beginners</span>
            </div>
          </div>
          <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors" onClick={() => navigate('/tutorial')}>
            <span className="material-symbols-outlined text-lg">play_circle</span>
            Start Tutorial
          </button>
        </div>

        {/* Practice Mode Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-primary/5 shadow-sm hover:border-primary/30 transition-all flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-3xl">biotech</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">Practice Mode</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Free-roam practice environment with non-intrusive live feedback on your technique.
              </p>
            </div>
          </div>
          <div className="w-full aspect-[21/9] rounded-lg overflow-hidden bg-primary/5 relative">
            <div className="absolute inset-0 bg-cover bg-center" data-alt="Close up of medical instruments in a sterile lab setting" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuASA_ABAHm-tGKG-VUpzjScLTIKR0azMd-Wk7YvZ-vLlyWnWBOfwz_mhzBx7axfV3hR55I_yrs3o81hZsY6X0tY9ibt8oXAlR__RNVzpwZftChalqM8MW1DedjCVvP6HkHz-F1X1idy6eV7vA9eFwejGwNPTl9cepj5UGz6NB2NRUl3rIlhY-CgfJUo34PdMtv84BeK6SewXWZR_BTS_ZPZ5e9neCbNKmCHgDlJFGMCiWrxBnZ74pFIqKm7vImGntE4Z5cRqCRb76M')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white text-xs font-medium px-2 py-1 bg-slate-700/80 rounded backdrop-blur-sm">Intermediate</span>
            </div>
          </div>
          <button className="w-full bg-primary/20 text-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/30 transition-colors" onClick={() => navigate('/live-training')}>
            <span className="material-symbols-outlined text-lg">rebase_edit</span>
            Enter Practice
          </button>
        </div>

        {/* Assessment Mode Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-primary/5 shadow-sm hover:border-primary/30 transition-all flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-3xl">verified</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">Assessment Mode</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Formal evaluation under timed conditions. Required for certification credit.
              </p>
            </div>
          </div>
          <div className="w-full aspect-[21/9] rounded-lg overflow-hidden bg-primary/5 relative">
            <div className="absolute inset-0 bg-cover bg-center" data-alt="A stethoscope resting on medical documentation" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-_IoQvZBk4hCPu9IhqG82s-x2aSsbCDCWxzad0mZ-4sIv7llDKK2BjlutzeHn4XCutRN2U0vK0Ta3NgwhXpIfwH1ZuXxRc0n8yvav43Qs7G1yOieUha0G_HhF2WM5ZEDa09v9GbtCCP3bOeNVU26ogEG3bOvHV2_xwr4Znncxn72GShHT8-hpT9fZye-bfZlp4UdGL11nhV7ptd1J2zr-yfr_g8qWEBl9G7Z_HeWJKfl6KrYZGC5poX_4ohAAFqerDRtnFXTKRSA')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white text-xs font-medium px-2 py-1 bg-red-600/80 rounded backdrop-blur-sm">Advanced</span>
            </div>
          </div>
          <button className="w-full bg-primary/10 text-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors border border-primary/20" onClick={() => navigate('/live-training')}>
            <span className="material-symbols-outlined text-lg">assignment_turned_in</span>
            Begin Certification
          </button>
        </div>
        <div className="h-8"></div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="sticky bottom-0 bg-background-light dark:bg-background-dark border-t border-primary/10 flex justify-around items-center px-4 pb-6 pt-3">
        <Link className="flex flex-col items-center gap-1 text-primary" to="/topics">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>book_2</span>
          <span className="text-[10px] font-bold">Learn</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/history">
          <span className="material-symbols-outlined">history</span>
          <span className="text-[10px] font-medium">History</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/history">
          <span className="material-symbols-outlined">bar_chart</span>
          <span className="text-[10px] font-medium">Stats</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/certifications">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  );
}