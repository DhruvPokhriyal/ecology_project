import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function DigitalTwin() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
        {/* Header Section */}
        <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-primary/10">
          <div className="text-primary flex size-12 shrink-0 items-center justify-start">
            <span className="material-symbols-outlined cursor-pointer" onClick={() => navigate(-1)}>arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">3D Digital Twin</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex items-center justify-center rounded-lg h-12 bg-transparent text-primary">
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </div>

        {/* 3D Model Viewer Container */}
        <div className="@container flex-1">
          <div className="px-4 py-4">
            <div className="relative w-full bg-slate-200 dark:bg-slate-800 rounded-xl min-h-[400px] flex items-center justify-center overflow-hidden border border-primary/5 shadow-inner" data-alt="Stylized 3D medical manikin torso showing anatomical zones" style={{ backgroundImage: "linear-gradient(135deg, rgba(95,0,184,0.05) 0%, rgba(25,15,35,0.05) 100%)" }}>
              {/* Simulated 3D Model Content */}
              <div className="relative flex flex-col items-center">
                {/* Simplified Torso Silhouette */}
                <div className="w-48 h-72 bg-slate-300 dark:bg-slate-700 rounded-t-[100px] rounded-b-xl relative opacity-80 border-2 border-primary/20">
                  {/* Hotspot: Chest Compression */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer" onClick={() => navigate('/live-training')}>
                    <div className="relative flex items-center justify-center">
                      <div className="absolute size-12 bg-primary/30 animate-ping rounded-full"></div>
                      <div className="size-8 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
                        <span className="material-symbols-outlined text-white text-sm">favorite</span>
                      </div>
                    </div>
                  </div>
                  {/* Hotspot: Pulse Point Neck */}
                  <div className="absolute top-10 left-1/4">
                    <div className="size-4 bg-emerald-500 rounded-full shadow-lg border-2 border-white/20"></div>
                  </div>
                  {/* Hotspot: Abdomen Zone */}
                  <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-24 h-16 border-2 border-dashed border-primary/40 rounded-lg"></div>
                </div>
              </div>

              {/* Floating Rotate Controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                <button className="size-10 bg-white/90 dark:bg-slate-900/90 rounded-full shadow-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">rotate_right</span>
                </button>
                <button className="size-10 bg-white/90 dark:bg-slate-900/90 rounded-full shadow-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">zoom_in</span>
                </button>
              </div>

              {/* Active Overlays */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-2">
                  <div className="size-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">System Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sensor Status Panel */}
        <div className="px-4 pb-6">
          <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight pb-4 pt-2">Real-time Sensor Status</h3>
          <div className="grid grid-cols-1 gap-3">
            {/* Sensor Item 1 */}
            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">compress</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Compression Depth</p>
                  <p className="text-xs text-slate-500">Center Chest Zone</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Active
                </span>
                <p className="text-xs font-bold mt-1 text-primary">5.2 cm</p>
              </div>
            </div>

            {/* Sensor Item 2 */}
            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">pulmonology</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Respiration Rate</p>
                  <p className="text-xs text-slate-500">Upper Torso Sensor</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  Idle
                </span>
                <p className="text-xs font-bold mt-1 text-slate-400">--</p>
              </div>
            </div>

            {/* Sensor Item 3 */}
            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">ecg</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Carotid Pulse</p>
                  <p className="text-xs text-slate-500">Neck Pressure Point</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Active
                </span>
                <p className="text-xs font-bold mt-1 text-primary">72 BPM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-center gap-6 p-4 mb-4">
          <button className="flex shrink-0 items-center justify-center rounded-full size-12 bg-primary text-white shadow-lg hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined">zoom_in</span>
          </button>
          <button className="flex shrink-0 items-center justify-center rounded-full size-16 bg-primary text-white shadow-xl hover:scale-105 transition-transform" onClick={() => navigate('/live-training')}>
            <span className="material-symbols-outlined text-4xl">visibility</span>
          </button>
          <button className="flex shrink-0 items-center justify-center rounded-full size-12 bg-primary text-white shadow-lg hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined">sync</span>
          </button>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="mt-auto flex gap-2 border-t border-primary/10 bg-background-light dark:bg-background-dark px-4 pb-6 pt-2">
          <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 hover:text-primary transition-colors" to="/dashboard">
            <span className="material-symbols-outlined">home</span>
            <p className="text-[10px] font-medium leading-normal">Home</p>
          </Link>
          <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-primary" to="/digital-twin">
            <span className="material-symbols-outlined">view_in_ar</span>
            <p className="text-[10px] font-medium leading-normal">3D Twin</p>
          </Link>
          <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 hover:text-primary transition-colors" to="/topics">
            <span className="material-symbols-outlined">menu_book</span>
            <p className="text-[10px] font-medium leading-normal">Library</p>
          </Link>
          <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 hover:text-primary transition-colors" to="/certifications">
            <span className="material-symbols-outlined">person</span>
            <p className="text-[10px] font-medium leading-normal">Profile</p>
          </Link>
        </div>
      </div>
    </div>
  );
}