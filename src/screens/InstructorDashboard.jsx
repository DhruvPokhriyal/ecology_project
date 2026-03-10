import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function InstructorDashboard() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen">
      {/* Top Navigation / Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-white p-2 rounded-lg cursor-pointer" onClick={() => navigate(-1)}>
              <span className="material-symbols-outlined block">arrow_back</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Instructor Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors relative">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background-light"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="text-primary font-bold">JS</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Students</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">1,248</span>
              <span className="text-emerald-500 text-sm font-bold flex items-center">
                <span className="material-symbols-outlined text-sm">trending_up</span> 12%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Average Class Score</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">88.4%</span>
              <span className="text-primary text-sm font-bold flex items-center">
                <span className="material-symbols-outlined text-sm">remove</span> 0%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Completed Modules</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">4,210</span>
              <span className="text-emerald-500 text-sm font-bold flex items-center">
                <span className="material-symbols-outlined text-sm">trending_up</span> 8%
              </span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col gap-1">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Courses</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">12</span>
              <span className="text-slate-400 text-sm font-bold flex items-center">Stable</span>
            </div>
          </div>
        </div>

        {/* Search and Filters Section */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:max-w-md">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
              </div>
              <input className="block w-full pl-10 pr-3 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all sm:text-sm" placeholder="Search students by name, ID or email..." type="text" />
            </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none inline-flex items-center justify-center px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined text-lg mr-2">filter_list</span> Filter
            </button>
            <button className="flex-1 md:flex-none inline-flex items-center justify-center px-4 py-2.5 bg-primary rounded-lg text-sm font-medium text-white hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
              <span className="material-symbols-outlined text-lg mr-2">add</span> Add Student
            </button>
          </div>
        </div>

        {/* Student List Table */}
        <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-primary/10 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Module Progress</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Avg. Score</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {/* Student Row 1 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer" onClick={() => navigate('/topics')}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                        <img alt="Alex Rivera" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmqkgVIoWHzRjbXrbkoK4ZVplxA7N4HNbcp6ngcWVEHU5PkmdpWHuaFo85FBvGgzUVcfwS9hKSIgDBxMns9WNfrSp3ZH1J_7tAIn5gvx7yYxT6wlWRHUhcOvxrsMzxgoRm4t7ftcNjSfXaCGKYP6QBSucTwOpTADpkTOvYlWDrAEtN1opJLYnSnpQ3Pgu0KQ5P616lH4ThVxQPjkou1xVFzf44EzJM0Ri2kwOXR8abHPbrqbSSFQBldGkRXZeeLNv4UkH-3WgAndg" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Alex Rivera</div>
                        <div className="text-xs text-slate-500">ID: #STU-9021</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-xs">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 dark:text-slate-400">8/10 Modules</span>
                        <span className="font-bold text-primary">80%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">92%</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
                {/* Student Row 2 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                        <img alt="Sarah Connor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRET5PARJ3dj_T2li2bjavDb_GcEUnbvPZWtMGHSbnRVzmOaB4Vfn6rqD9a2MdUP7FhpRYCMjatzomoaUExexFs9IbM-ozAuH8OI6JvEBhrW3rPPWo65NvzlIyBu3g1IRaDu7sNdrASreCd0XStDK7VRli8R68nL1KqIPh2bD6vlqLUCrGUXnSCAfPX4PgXBY_5h4L73i1mTA1-0dC76rLf1_U3ybs1Y_7Q3V9tVOVjkbhkDplJm5_t9OUK2unwQudty18aORgB9k" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Sarah Connor</div>
                        <div className="text-xs text-slate-500">ID: #STU-8842</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-xs">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 dark:text-slate-400">4/10 Modules</span>
                        <span className="font-bold text-primary">40%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">76%</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      Lagging
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
                {/* Student Row 3 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                        <img alt="Marcus Wright" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwZ8CHP6635yJ5-Ify-QA-nOIIDZCth_h-Ht7WXdJaDaLhG47BRaJE-wAFva-d4xih8oAhHC_H-ID6j4mXNDVdltuz8aT62WxUjUsRD0BWQX0RQcFCbTwnVpun-qw2OvtvlhvqpdjM9bxMyTgI-NtR3OrkxAwIj-k6NoTh5Nms_5avckkZKvs5pczlO6wDw-X8cWf5RfkgItLE2ptnNzHiO3bprocw3mb5Nd8AY01J50-y4w7g6veq52ByVKRMVCNFUvuk4KBls7A" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Marcus Wright</div>
                        <div className="text-xs text-slate-500">ID: #STU-7731</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-xs">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 dark:text-slate-400">10/10 Modules</span>
                        <span className="font-bold text-primary">100%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">98%</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <p className="text-sm text-slate-500">Showing 1 to 3 of 1,248 students</p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-700 rounded hover:bg-white transition-colors disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-700 rounded hover:bg-white transition-colors">Next</button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-t border-primary/10 px-4 pb-4 pt-2">
        <div className="max-w-md mx-auto flex justify-around items-center">
          <Link className="flex flex-col items-center gap-1 text-primary" to="/dashboard">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[10px] font-bold">Dashboard</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="/topics">
            <span className="material-symbols-outlined">menu_book</span>
            <span className="text-[10px] font-medium">Courses</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="#">
            <span className="material-symbols-outlined">group</span>
            <span className="text-[10px] font-medium">Students</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="/history">
            <span className="material-symbols-outlined">bar_chart</span>
            <span className="text-[10px] font-medium">Reports</span>
          </Link>
          <Link className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors" to="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
      </nav>
      {/* Spacer for bottom nav */}
      <div className="h-20"></div>
    </div>
  );
}