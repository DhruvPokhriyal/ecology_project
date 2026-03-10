import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ManikinDiagnostics() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Header Navigation */}
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 sticky top-0 z-10 border-b border-primary/10">
        <div className="text-primary flex size-10 shrink-0 items-center justify-center cursor-pointer" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
        </div>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 ml-2">Manikin Status</h1>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-green-500">bluetooth_connected</span>
          <button className="flex items-center justify-center rounded-lg bg-primary/10 p-2 text-primary">
            <span className="material-symbols-outlined">refresh</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {/* Connectivity & Power Section */}
        <section className="px-4 py-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/70 mb-4">Connectivity &amp; Power</h2>
          <div className="bg-white dark:bg-primary/5 rounded-xl p-4 shadow-sm border border-primary/5 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center rounded-lg bg-primary/10 text-primary size-12">
                  <span className="material-symbols-outlined text-2xl">settings_bluetooth</span>
                </div>
                <div>
                  <p className="font-semibold text-base">BLE Connection</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">ID: Resus-Pro-90210</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase">Connected</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">battery_charging_80</span>
                  <span className="text-sm font-medium">Battery Level</span>
                </div>
                <span className="text-sm font-bold">85%</span>
              </div>
              <div className="h-2 w-full bg-primary/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Estimated runtime: 4h 12m remaining</p>
            </div>
          </div>
        </section>

        {/* Sensor Health Section */}
        <section className="px-4 py-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/70">Sensor Health Status</h2>
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-bold">LIVE FEED</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {/* Sensor Row 1 */}
            <div className="bg-white dark:bg-primary/5 rounded-lg p-4 flex items-center justify-between border border-primary/5 cursor-pointer" onClick={() => navigate('/digital-twin')}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">pulmonology</span>
                <span className="text-sm font-medium">Chest Compression Sensor</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500"></span>
                <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase">Operational</span>
              </div>
            </div>

            {/* Sensor Row 2 */}
            <div className="bg-white dark:bg-primary/5 rounded-lg p-4 flex items-center justify-between border border-primary/5 cursor-pointer" onClick={() => navigate('/digital-twin')}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">air</span>
                <span className="text-sm font-medium">Airway Resistance Sensor</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500"></span>
                <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase">Operational</span>
              </div>
            </div>

            {/* Sensor Row 3 */}
            <div className="bg-white dark:bg-primary/5 rounded-lg p-4 flex items-center justify-between border border-primary/5 cursor-pointer" onClick={() => navigate('/digital-twin')}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">ecg</span>
                <span className="text-sm font-medium">ECG Lead Integration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase">Needs Check</span>
              </div>
            </div>

            {/* Sensor Row 4 */}
            <div className="bg-white dark:bg-primary/5 rounded-lg p-4 flex items-center justify-between border border-primary/5 cursor-pointer" onClick={() => navigate('/digital-twin')}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">touch_app</span>
                <span className="text-sm font-medium">Pulse Points (Carotid)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500"></span>
                <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase">Operational</span>
              </div>
            </div>
          </div>
        </section>

        {/* System Maintenance Section */}
        <section className="px-4 py-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/70 mb-4">System Information</h2>
          <div className="bg-primary/5 rounded-xl border border-dashed border-primary/30 p-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Last Calibration</p>
                <p className="font-bold text-base">Oct 24, 2023</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Firmware Version</p>
                <p className="font-bold text-base">v4.2.1-stable</p>
              </div>
            </div>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2" onClick={() => navigate('/digital-twin')}>
              <span className="material-symbols-outlined">analytics</span>
              Run Diagnostics
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light dark:bg-background-dark border-t border-primary/10 px-4 pb-6 pt-2 flex justify-around items-center z-20">
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/dashboard">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-medium uppercase">Home</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-primary" to="/diagnostics">
          <span className="material-symbols-outlined">monitoring</span>
          <span className="text-[10px] font-bold uppercase">Diagnostics</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/session-report">
          <span className="material-symbols-outlined">description</span>
          <span className="text-[10px] font-medium uppercase">Reports</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="#">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-medium uppercase">Settings</span>
        </Link>
      </nav>
    </div>
  );
}