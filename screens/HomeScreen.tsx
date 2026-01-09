import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen pb-24">
      {/* Top Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-white dark:border-gray-700 shadow-sm"
               style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBb3B5Xk8NqnRORQBYMCV3m5lZ3OPsuZxTZthB474w6esYopvJydp3-WOY_SSeIGcf6613RlJn0ZR55qhnTouRUVQwPO2QEY3HmFgvvPvuaLL7-gy9d7QzpSh138MzJ_8Md-8yx87nIuIRrzgGw8Qg_ZDezrd0qBxsEjeFmgKl2ABAzq8YPOynbPXNWo9fX552ndTUyW6mSB9T0Ew2C2s7qAHJZAoJZAy33LYk0DHe9LORkvDAQIfHrsOGOP_2hiZJH0femqFQhOHuO")' }}>
          </div>
          <div className="flex flex-col">
            <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Hello, Alex</h2>
            <p className="text-text-secondary dark:text-gray-400 text-xs font-medium">Welcome back</p>
          </div>
        </div>
        <button className="flex items-center justify-center rounded-full size-10 bg-white dark:bg-gray-800 text-text-main dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Actions Grid */}
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold mb-5 text-text-main dark:text-white">What would you like to do?</h1>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/renew-select')}
              className="flex flex-col justify-between p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 h-52 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all active:scale-[0.98] text-left"
            >
              <div className="z-10 relative h-full flex flex-col">
                <div className="size-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-auto text-text-main dark:text-white">
                  <span className="material-symbols-outlined">autorenew</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main dark:text-white leading-tight mb-1">Looking to<br/>renew?</h3>
                  <p className="text-text-secondary dark:text-gray-400 text-xs leading-normal">Check existing plans</p>
                </div>
              </div>
              <div className="absolute -right-6 -top-6 opacity-[0.03] dark:opacity-[0.05] pointer-events-none text-black dark:text-white">
                <span className="material-symbols-outlined text-[140px] material-symbols-filled">history</span>
              </div>
            </button>

            <button 
              onClick={() => navigate('/new-policy-select')}
              className="flex flex-col justify-between p-4 rounded-xl bg-primary shadow-lg shadow-primary/20 h-52 relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all active:scale-[0.98] text-left"
            >
              <div className="z-10 relative h-full flex flex-col">
                <div className="size-10 rounded-lg bg-white/20 flex items-center justify-center mb-auto text-white backdrop-blur-sm">
                  <span className="material-symbols-outlined">add</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">Buy a new<br/>policy</h3>
                  <p className="text-blue-100 text-xs leading-normal">Get coverage today</p>
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-20 text-white pointer-events-none">
                <span className="material-symbols-outlined text-[140px] material-symbols-filled">verified_user</span>
              </div>
            </button>
          </div>
        </div>

        {/* Popular Plans */}
        <div className="flex flex-col">
          <div className="px-4 pb-3 pt-2 flex justify-between items-end">
            <h2 className="text-text-main dark:text-white tracking-tight text-[20px] font-bold leading-tight">Popular Plans</h2>
            <button className="text-primary text-sm font-medium mb-1 hover:underline">View all</button>
          </div>
          <div className="flex overflow-x-auto no-scrollbar pb-6 pt-1 px-4 gap-4 snap-x">
            {/* Plan 1 */}
            <div className="snap-center shrink-0 w-64 flex flex-col gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="w-full bg-center bg-no-repeat h-36 bg-cover rounded-lg relative overflow-hidden" 
                   style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCIJxc__PsD-rzw_ClVgKwuBE9CHPyQ2vZ-LeVrbjOKwuvI7jCQku6OBycilLoIP3sBm7qG_5r6ZZeGND-FND4W19nz1etXV-wmdTRTozJB9RsXKM3SeexOxjjqo66llWyUPJf2-dNnn81Gt5h6RxWXKQwx3LOxBXrw18bXpp_nzU2QTdMJYyxIRaYx83NUfK5KrsshD3-uicmLb-NzSQ0URGpHbvdunde9m4VO4CnjI05fvrBLWBuhgXFT6yzLLznu4nKAh__cohh")' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-[10px] font-bold px-2 py-1 rounded text-text-main uppercase tracking-wide">Popular</div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-[20px]">directions_car</span>
                  <p className="text-text-main dark:text-white text-base font-bold leading-normal">Motor Insurance</p>
                </div>
                <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">Protect your vehicle against accidents and theft.</p>
              </div>
              <button className="w-full mt-1 py-2.5 rounded-lg bg-background-light dark:bg-gray-700 text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors">Check Premium</button>
            </div>
            {/* Plan 2 */}
            <div className="snap-center shrink-0 w-64 flex flex-col gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="w-full bg-center bg-no-repeat h-36 bg-cover rounded-lg relative overflow-hidden" 
                   style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAPVVe3yzwvoXczd4Fy1oghiUoCtaJL2v5_5OuAYcm70qVXk0jvD3jLGbBgMAE_tZsd3iVv_hkldAEVf1Ss3NtbojKtTqrOAr8evPfMZ0R2c3sZ8EQ1arA0x_RoX1ivqM02dfJ3VFFNl1FWBWYA7AVUmumYcMBgkaUPZ1SBgvX5OZfxv4x14LFyLZEESz7Rp7S_Hmn-9CGjtNK-tAFHZeob-rABhfvfLcsbbidV4tD3-vzv_9m-WjfPrSY7yLGRFp44nLAMG4X-4y0m")' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-[20px]">monitor_heart</span>
                  <p className="text-text-main dark:text-white text-base font-bold leading-normal">Health Insurance</p>
                </div>
                <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">Complete health cover for you and your family.</p>
              </div>
              <button className="w-full mt-1 py-2.5 rounded-lg bg-background-light dark:bg-gray-700 text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors">Check Premium</button>
            </div>
            {/* Plan 3 */}
             <div className="snap-center shrink-0 w-64 flex flex-col gap-3 rounded-xl bg-white dark:bg-gray-800 p-3 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="w-full bg-center bg-no-repeat h-36 bg-cover rounded-lg relative overflow-hidden" 
                   style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZl0hNoM7mn1m4OtMVpK_g9VVjOo41fy0Nq6cz4fxCiVdYqJdKUFQ0iHEkXyXQltI_61BMKNDkkGd-9gpHZJpxfDqyno-Eo-w-Tvs23yuqrECeR0OtVyql-g-vIonlfWelt1axyw4guKCNMEjaoUrcSl1Z3WccgDFk4SXwns2acvBpvsrSNODCLgsSKvFxYkOWm8zmAMRqddw5OjxF2MioS0IyXN4PRylb8jnN4uwqgdC3ii1tSjyoqmnyX1ry6xWRB_b90xIyokUp")' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-[20px]">family_restroom</span>
                  <p className="text-text-main dark:text-white text-base font-bold leading-normal">Term Life</p>
                </div>
                <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">Secure your family's financial future today.</p>
              </div>
              <button className="w-full mt-1 py-2.5 rounded-lg bg-background-light dark:bg-gray-700 text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors">Check Premium</button>
            </div>
          </div>
        </div>

        {/* Renewal Reminder */}
        <div className="px-4 mt-2 mb-4">
          <div className="bg-primary/5 border border-primary/10 dark:bg-gray-800 dark:border-gray-700 rounded-xl p-4 flex items-center gap-3">
            <div className="bg-primary text-white rounded-full p-2 shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">notifications_active</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-text-main dark:text-white truncate">Renewal Reminder</p>
              <p className="text-xs text-text-secondary dark:text-gray-400 truncate">Your Honda City policy expires in 5 days.</p>
            </div>
            <button 
                onClick={() => navigate('/renew-motor')}
                className="text-primary bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm"
            >
                View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;