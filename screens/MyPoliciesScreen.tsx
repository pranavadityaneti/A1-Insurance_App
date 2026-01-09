import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyPoliciesScreen = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-20 bg-background-light dark:bg-background-dark">
        <div className="flex-1"></div>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">My Policies</h2>
        <div className="flex-1 flex justify-end">
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </div>

      <div className="flex px-4 py-3 sticky top-[60px] z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-slate-200 dark:bg-surface-dark p-1">
          {['All', 'Motor', 'Health', 'Term'].map((f) => (
             <label key={f} className={`group flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 transition-all duration-200 ${filter === f ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`} onClick={() => setFilter(f)}>
                <span className={`truncate text-sm font-bold transition-colors ${filter === f ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>{f}</span>
                <input className="invisible w-0 h-0 absolute" type="radio" />
             </label>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 space-y-4">
        <div className="py-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">You have 3 active policies</p>
        </div>

        {/* Motor Card */}
        <div className="group relative flex flex-col gap-4 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-transparent dark:border-gray-800 transition-all hover:shadow-md active:scale-[0.99]">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-[18px]">directions_car</span>
                        </div>
                        <span className="bg-primary/20 text-green-800 dark:text-green-300 text-xs font-bold px-2 py-0.5 rounded-md">Active</span>
                    </div>
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">2022 Tesla Model 3</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Policy #883920</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">$50k Coverage</p>
                </div>
                <div className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCX6N_G6DZcRTqwvDeYxaga0JacWGkJOU6t0ZYeTis8-eX15GnQHfE7q2CPROGpzKrEE8WHKn4-J8ddQ2OJhLEA-sC3bfxQ02CQlIK_0KrQ3sT3ZNltpVC2cmRW2Pm_epjMNjwqeDMHsO9Y9uSdzMZv5Oajl1p0Bc8SPH-hP_tVV9mjfUqBDEbPiHT8EXyh83_zlp4-cKu-uA9ThJ7Na1c878ip-LaMR_iRBxqztR0Letc13U9T04cbyaVDkyJCTMd2n8n_UIpYRkhC")'}}></div>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-700 w-full"></div>
            <div className="flex items-center justify-between">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Renews Oct 24, 2024</p>
                <button className="flex items-center gap-1 text-slate-900 dark:text-white text-sm font-bold bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
            </div>
        </div>

        {/* Health Card */}
        <div className="group relative flex flex-col gap-4 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-transparent dark:border-gray-800 transition-all hover:shadow-md active:scale-[0.99]">
             <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-[18px]">cardiology</span>
                        </div>
                        <span className="bg-primary/20 text-green-800 dark:text-green-300 text-xs font-bold px-2 py-0.5 rounded-md">Active</span>
                    </div>
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">Family Floater Plan</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Policy #H-9921</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">$500k Coverage</p>
                </div>
                <div className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCT5GoRNYCW309cOo2JkTPM0C6xMpntDdcpkRk5xX2BMKO6cSfJvKDMmrHlYb5bfJND5UUm8XxJpAnWm_tMZyqHU6f1oztrvsrEYVeBiB4KgR432PROPWIjmbgW9Sp2BgbHZ0jEQTw4P8iekCH1ZYUw56cHRp4yvOFnraW6hj-sSqfCj63EPJZZng6AjDsb3SN5ff_0WdVPDj5RveJmiZI1hlAJbE464cocli_h6b1Ljb7vu1zqZVYWH9DhVr6m7rUJShFrI5Sr64qC")'}}></div>
            </div>
             <div className="h-px bg-slate-100 dark:bg-slate-700 w-full"></div>
            <div className="flex items-center justify-between">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Renews Jan 10, 2025</p>
                <button className="flex items-center gap-1 text-slate-900 dark:text-white text-sm font-bold bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">
                    <span>Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
            </div>
        </div>

        {/* Term Life Card */}
        <div className="group relative flex flex-col gap-4 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-orange-200 dark:border-orange-900/30 transition-all hover:shadow-md active:scale-[0.99]">
             <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-1.5 rounded-lg">
                            <span className="material-symbols-outlined text-[18px]">health_and_safety</span>
                        </div>
                        <span className="bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                            <span className="material-symbols-outlined text-[12px]">warning</span> Expiring
                        </span>
                    </div>
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">Term Life Secure</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Policy #TL-4420</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">$1M Coverage</p>
                </div>
                <div className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBB3GlEZz83W3nT1tDjgFLenC6_QaIrSbtbEbqxboS9cebGuPHtUjD2JRhWwJAyDeV4f4cVXhR2I__spcvDxPNGL8MnZNQFEjjUfMfIivuNti5HkiBeIrI9sMe5xXdv26YaoN-HsNFEVCmVlGCzLq8EDHxYbP3KSb5RMd7tR55aHmYFPKGUFaXQT_G3JCYhgz8rMfcdcQFZkzUZ6l0I9D1Wem3nhQgnrKsVp9idVLgvsYNWfT_0JLzGHf6CcG2S_v-k05P_-f0lzONu")'}}></div>
            </div>
             <div className="h-px bg-slate-100 dark:bg-slate-700 w-full"></div>
            <div className="flex items-center justify-between">
                <p className="text-orange-600 dark:text-orange-400 text-xs font-bold">Renews in 5 days</p>
                <button 
                  onClick={() => navigate('/renew-motor')}
                  className="flex items-center gap-1 text-slate-900 text-sm font-bold bg-primary hover:bg-green-400 px-3 py-1.5 rounded-lg transition-colors shadow-lg shadow-green-500/20"
                >
                    <span>Renew Now</span>
                    <span className="material-symbols-outlined text-[16px]">update</span>
                </button>
            </div>
        </div>

        <div className="p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-2 mt-4 mb-20">
             <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-2">
                <span className="material-symbols-outlined">add_moderator</span>
             </div>
             <p className="text-slate-900 dark:text-white font-bold">Protect what matters</p>
             <p className="text-slate-500 dark:text-slate-400 text-sm">Get a quote for home insurance today.</p>
             <button onClick={() => navigate('/new-policy-select')} className="mt-2 text-primary font-bold text-sm hover:underline">Explore Plans</button>
        </div>
      </div>

       <div className="absolute bottom-[80px] right-4 pointer-events-none">
            <button 
              onClick={() => navigate('/new-policy-select')}
              className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-2xl h-14 bg-primary hover:bg-green-400 text-slate-900 font-bold shadow-lg shadow-primary/40 active:scale-95 transition-all pl-4 pr-6 gap-2"
            >
                <span className="material-symbols-outlined">add</span>
                <span>Add Policy</span>
            </button>
       </div>
    </div>
  );
};

export default MyPoliciesScreen;