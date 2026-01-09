import React from 'react';
import { useNavigate } from 'react-router-dom';

const NewPolicySelectScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden">
      <div className="sticky top-0 z-10 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 pb-2 border-b border-transparent">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/home')} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white">
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
          </button>
          <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">New Policy</h2>
        </div>
      </div>

      <div className="px-4 pt-6 pb-4">
        <h2 className="text-text-main dark:text-white text-2xl font-extrabold leading-tight tracking-tight">Choose a category to get started.</h2>
        <p className="text-[#617589] dark:text-gray-400 text-sm font-medium mt-2">Select the type of protection plan you need today.</p>
      </div>

      <div className="flex flex-col gap-4 px-4 pb-8">
        <button onClick={() => navigate('/upload-invoice')} className="group relative flex w-full flex-col items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98] border border-transparent hover:border-primary/20 text-left">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex flex-col gap-1 flex-[2_2_0px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-[18px]">directions_car</span>
                </div>
              </div>
              <p className="text-text-main dark:text-white text-lg font-bold leading-tight">Motor Insurance</p>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">Car and bike coverage</p>
            </div>
            <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBZ2ANVMdma3tvnMxJa7Xg-7aKlXPAZndkBZpJIhQ_6y0pVOJxkLDpQ4apjVSgVOqAF9FsTcVLwxSzxJfspcGqYMcIEbtLkGFN00XPII3acMvDyUEHTbcbyiuCfD2LPxiks3SO48EKP537GkfzFr8OysnDnDkBGazHU4q5JPnMJuARW1TPwhGvihSaYgatUByLmPwkpJrFTrHlLl-9MhDvtyownBy5TM_xyC0WGB1ZTOMO1gMjXxLEsu3zUDsYTCFtWbgcX81FyGyxa")'}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </div>
          <div className="w-full flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 mt-1">
            <span className="text-xs font-semibold text-primary">Get Quote</span>
            <span className="material-symbols-outlined text-primary text-[18px]">arrow_forward</span>
          </div>
        </button>

        <button className="group relative flex w-full flex-col items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98] border border-transparent hover:border-primary/20 text-left">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex flex-col gap-1 flex-[2_2_0px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                  <span className="material-symbols-outlined text-[18px]">cardiology</span>
                </div>
              </div>
              <p className="text-text-main dark:text-white text-lg font-bold leading-tight">Health Insurance</p>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">Medical & hospitalization</p>
            </div>
            <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBAp0xdzt0AYf9_cE2ABcUr70qFEeqCeGa86mq1141q16TeiPMpVBrZgP4y-W6SyiG463O6OmWSiwC6l9LgnK3R_Liw2dB2TTCiFmJQ5HIOPQt7Rf3oh9FaD-_AJOHJhen0rUzzd_PdUIoULeLoPJ0RKQrE4Rb7LFDdC9MsX2l53BmfZbaiL6uzQhWIvHjOzQedUgztADIRJLfLDjl-ocsIMYs2awPeZUbfsCtkoDI1_7V20H73HM3o0EZZ8Uc3oNH6ATiWiHRSQ59y")'}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </div>
           <div className="w-full flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 mt-1">
            <span className="text-xs font-semibold text-primary">View Plans</span>
            <span className="material-symbols-outlined text-primary text-[18px]">arrow_forward</span>
          </div>
        </button>

        <button onClick={() => navigate('/term-app')} className="group relative flex w-full flex-col items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98] border border-transparent hover:border-primary/20 text-left">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex flex-col gap-1 flex-[2_2_0px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                </div>
              </div>
              <p className="text-text-main dark:text-white text-lg font-bold leading-tight">Term Life Insurance</p>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">Secure your family's future</p>
            </div>
            <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDAFtYtg5wi51pu4F3MDGzzgFZriYRFQNphWCGZNGH8LxbLQN_fDfaQ_aNgefLgAsO5KN3tBcnK_ajyJfHorLQ88X952_XzcNqM0eQWh-EDy-yVm3nBaEUUG0tcC9bP8ZE8n8w1vqwDAsY4joC4uuimZ7cB7EbRX1UlauaI4oy-ofgTA-Z6UIX3PMTLB_Fib7cmhr_gHKkb-ORH4kp-ozi_Q0tM4XsqbFELRITwbEMRd4gm0KqsnMxKwWjiyMNfpiu_yWFAd1N0rVLc")'}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </div>
           <div className="w-full flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 mt-1">
            <span className="text-xs font-semibold text-primary">Check Premium</span>
            <span className="material-symbols-outlined text-primary text-[18px]">arrow_forward</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default NewPolicySelectScreen;