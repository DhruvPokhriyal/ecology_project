import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profiles');
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="text-primary flex size-12 shrink-0 items-center cursor-pointer" data-icon="ArrowBack">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Create Account</h2>
      </div>

      <div className="flex flex-col flex-1 px-6 pb-12 max-w-md mx-auto w-full">
        {/* Hero Image / Illustration Placeholder */}
        <div className="@container mb-8">
          <div className="@[480px]:px-0">
            <div
              className="w-full bg-primary/10 flex flex-col justify-end overflow-hidden rounded-xl min-h-[180px] border border-primary/20 relative"
              data-alt="Modern medical training facility with equipment"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWPQR1t42wIivWZdtEHz_DCE4GU_saWdHjsG8iSeVwnnjwW9iMIxX_aVaED5R3vAlJYL97XkApuFb2BwTDBQL-oXtQnJWIqnzbzy3Wo7aXnimefJ6svJkETnwvZBI5F3L3UxOgVgSupSP876ds-Cs6BUZWpk5h8AlpQ3A-unbgWTwIUmIGwEXVNTnOwp_uEIMm8lleec1F4svnG2_hWkek7d4DVejj_ldNiatIrZBCOvXI-rtlWJUM5Kifa4oSZ3MTf8R_2MWHxUQ")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Welcome Text */}
        <div className="mb-8">
          <h1 className="text-slate-900 dark:text-slate-100 tracking-tight text-3xl font-bold leading-tight text-center">Join MedTrain</h1>
          <p className="text-slate-600 dark:text-slate-400 text-center mt-2">Start your clinical excellence journey today</p>
        </div>

        {/* Signup Form */}
        <form className="space-y-4" onSubmit={handleSignup}>
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-800 dark:text-slate-200 text-sm font-semibold px-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-primary">
                <span className="material-symbols-outlined text-xl">person</span>
              </div>
              <input className="form-input block w-full pl-10 pr-4 py-4 rounded-xl border border-primary/20 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Dr. Jane Smith" type="text" required />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-800 dark:text-slate-200 text-sm font-semibold px-1">Email or Employee ID</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-primary">
                <span className="material-symbols-outlined text-xl">badge</span>
              </div>
              <input className="form-input block w-full pl-10 pr-4 py-4 rounded-xl border border-primary/20 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="jane.smith@hospital.com" type="text" required />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-800 dark:text-slate-200 text-sm font-semibold px-1">4-Digit Security PIN</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-primary">
                <span className="material-symbols-outlined text-xl">lock</span>
              </div>
              <input className="form-input block w-full pl-10 pr-4 py-4 rounded-xl border border-primary/20 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none tracking-[0.5em] font-bold" inputMode="numeric" maxLength="4" placeholder="****" type="password" required />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xs px-1">Used for quick login to your medical dashboard</p>
          </div>

          <div className="pt-6">
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]" type="submit">
              Create Account
            </button>
          </div>
        </form>

        {/* Footer Links */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            Already have an account?
            <Link to="/" className="text-primary font-bold hover:underline ml-1">Login</Link>
          </p>
        </div>

        {/* Terms and Privacy */}
        <div className="mt-auto pt-12 text-center">
          <p className="text-[10px] text-slate-500 dark:text-slate-500 leading-relaxed uppercase tracking-wider">
            By signing up, you agree to the <br/>
            <a className="underline" href="#">Terms of Service</a> &amp; <a className="underline" href="#">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}