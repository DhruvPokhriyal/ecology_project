import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ProfileSelection() {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/dashboard');
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full max-w-md mx-auto flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Top Navigation Bar */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <div className="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center justify-start cursor-pointer" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined text-2xl">close</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Who is training today?</h2>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-2 gap-6 p-6">
        {/* Profile 1 */}
        <div className="flex flex-col items-center gap-3 text-center group cursor-pointer" onClick={handleProfileClick}>
          <div className="relative w-full aspect-square p-2 bg-primary/10 rounded-full border-2 border-transparent group-hover:border-primary transition-colors">
            <div
              className="w-full h-full bg-center bg-no-repeat bg-cover rounded-full shadow-sm"
              data-alt="Portrait of a young male student Alex"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuARQZUkSl5wY3dMXsP0igwnRvR-WtI51KP-s2COJAowkP6r9Z1z03QSygDw7-LZBFIT8jY0LQoBDi5PIbyKuLL71-na2JxeySvkJdBjYY0AiYdVt0aiwxOWnau8cjeCW8nAeUae4chpI0adZFAza3JceZ-_gRd4avavo2T27ZuK0JNAiGpqIgLeP8EMfmmqtJmXFa7tn4HTu0jL6VZi_WrlQvFQB6k9qAco8FMIk6RrO061qUG1xmzD6ttjhCdny3JHjwseEwX_PjI")' }}>
            </div>
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-normal">Alex</p>
            <p className="text-primary dark:text-primary/80 text-sm font-medium leading-normal">Student</p>
          </div>
        </div>

        {/* Profile 2 */}
        <div className="flex flex-col items-center gap-3 text-center group cursor-pointer" onClick={handleProfileClick}>
          <div className="relative w-full aspect-square p-2 bg-primary/10 rounded-full border-2 border-transparent group-hover:border-primary transition-colors">
            <div
              className="w-full h-full bg-center bg-no-repeat bg-cover rounded-full shadow-sm"
              data-alt="Portrait of a female student Jordan"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCDMM-dd2YqzDAFi0HlE4yJcAL1n905iq2Xmq9ZPB7IDJNB9iVBqzEPgZdgwO5c09mVXQ4jF7Nte6xoSPWXUT3Q5WF7knA5PXa2mwq_IRJIaeBM1f9oDym7JdAesTUoLNfISowYiqsOvxLQyFZW_AbcqiinVHkV7y3EOpyco8mihBcrV16wntYh3thA0km3yPzBoRi80Yoz6bVKTbaik2a1ZZfvOJveSruA0O9-Fo20ju4rFlvoO3k6lDfVomXcMuVReoo_6KWw-Fg")' }}>
            </div>
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-normal">Jordan</p>
            <p className="text-primary dark:text-primary/80 text-sm font-medium leading-normal">Student</p>
          </div>
        </div>

        {/* Profile 3 */}
        <div className="flex flex-col items-center gap-3 text-center group cursor-pointer" onClick={handleProfileClick}>
          <div className="relative w-full aspect-square p-2 bg-primary/10 rounded-full border-2 border-transparent group-hover:border-primary transition-colors">
            <div
              className="w-full h-full bg-center bg-no-repeat bg-cover rounded-full shadow-sm"
              data-alt="Portrait of a young male student Taylor"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCWYuFtjrDKh77_F5ZHI0SQG14LtQkYwrUgP9tu6dRFwieFhaREX_jNm55d91ngBayJtbduhUQU3Sd9i5hjmMUsynJaFo4iesejlQXbUpx1SwdUuFz3meYV8aNQe9JgPl0SypnxMvLXa2yxkh_tO2bxKffJroyUrt1PfUjnDnRcrybjrk5Ra8SV4J9no2tQTa7p-ktR_6g2-_w0fDrniOfg6cEJhgkr0s4uTVCEjxfUKg4wBnhI_kTHy0ZmCJiV0IIuxZVFIEg8iIk")' }}>
            </div>
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-normal">Taylor</p>
            <p className="text-primary dark:text-primary/80 text-sm font-medium leading-normal">Student</p>
          </div>
        </div>

        {/* Profile 4 */}
        <div className="flex flex-col items-center gap-3 text-center group cursor-pointer" onClick={handleProfileClick}>
          <div className="relative w-full aspect-square p-2 bg-primary/10 rounded-full border-2 border-transparent group-hover:border-primary transition-colors">
            <div
              className="w-full h-full bg-center bg-no-repeat bg-cover rounded-full shadow-sm"
              data-alt="Portrait of a female student Casey"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAsh6Wjpz6AHeJ20KdbgMwMRVtBgJ8d2cGn7olprKgsZ5V-8mFjESrWrRckCT0AV6Ysn0zR98WuuogFdQTiFuo_Rk5Fu2HXFKXxyYG3VzL5zfh-hRyvXkfmd96BCeZfWZujXIo-cDnugaE_lasxrF3cuo-9uwyPRGlthwsyQS4kU_LNSgqcDeGSa4t1EwGFx0tZpaPVec67zM5IkTx_-V8sYQnn3xAoFI2PXWcQ9uUaVn2ep8SATea_n_zZdARFypCZPUoxW3bmkYg")' }}>
            </div>
          </div>
          <div>
            <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-normal">Casey</p>
            <p className="text-primary dark:text-primary/80 text-sm font-medium leading-normal">Student</p>
          </div>
        </div>
      </div>

      {/* Actions Section */}
      <div className="mt-auto p-6 space-y-4">
        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 gap-3 text-lg font-bold">
          <span className="material-symbols-outlined">add</span>
          <span className="truncate">Add New Profile</span>
        </button>
        <div className="flex flex-col items-center py-4">
          <Link className="text-primary dark:text-primary/80 text-sm font-semibold hover:underline decoration-2 underline-offset-4 flex items-center gap-2" to="/dashboard">
            <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
            Admin Login
          </Link>
        </div>
      </div>

      {/* Safe Area Spacer */}
      <div className="h-6"></div>
    </div>
  );
}