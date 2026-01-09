import React from 'react';
import { useNavigate } from 'react-router-dom';

const ClaimsScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <div className="flex items-center px-4 py-4 justify-between sticky top-0 z-10 bg-background-light dark:bg-background-dark">
        <button onClick={() => navigate('/home')} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-text-main dark:text-white text-2xl">arrow_back</span>
        </button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">My Claims</h2>
      </div>

      <div className="px-4 pb-4 bg-background-light dark:bg-background-dark z-10">
        <div className="flex h-12 w-full items-center justify-center rounded-xl bg-[#e5e8eb] dark:bg-card-dark p-1">
          <label className="group flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-[#2a3e50] has-[:checked]:shadow-sm transition-all duration-200">
            <span className="truncate text-sm font-bold text-[#617589] group-has-[:checked]:text-primary dark:text-gray-400 dark:group-has-[:checked]:text-primary transition-colors">Active (3)</span>
            <input checked className="invisible w-0 h-0 absolute" name="claim_status" type="radio" />
          </label>
          <label className="group flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-[#2a3e50] has-[:checked]:shadow-sm transition-all duration-200">
            <span className="truncate text-sm font-bold text-[#617589] group-has-[:checked]:text-primary dark:text-gray-400 dark:group-has-[:checked]:text-primary transition-colors">Past</span>
            <input className="invisible w-0 h-0 absolute" name="claim_status" type="radio" />
          </label>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-4 no-scrollbar">
        {/* Processing */}
        <div className="group relative flex flex-col gap-3 bg-white dark:bg-card-dark rounded-lg p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-white/5 active:scale-[0.99] transition-transform">
          <div className="flex items-start justify-between">
            <div className="flex gap-4">
              <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12 text-primary">
                <span className="material-symbols-outlined text-2xl">medical_services</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-text-main dark:text-white text-base font-semibold leading-tight line-clamp-1">Hospitalization</p>
                <p className="text-[#617589] dark:text-slate-400 text-sm font-medium leading-normal">Apollo Clinic • #HLT-883920</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-600">chevron_right</span>
          </div>
          <div className="w-full h-px bg-gray-100 dark:bg-gray-700"></div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#617589] dark:text-slate-500 font-medium">Filed Oct 12, 2023</p>
            <div className="flex items-center px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold">
              <span className="material-symbols-outlined text-[14px] mr-1">pending</span> Processing
            </div>
          </div>
        </div>

        {/* Action Required */}
        <div className="group relative flex flex-col gap-3 bg-white dark:bg-card-dark rounded-lg p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-white/5 active:scale-[0.99] transition-transform">
          <div className="flex items-start justify-between">
            <div className="flex gap-4">
              <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12 text-primary">
                <span className="material-symbols-outlined text-2xl">directions_car</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-text-main dark:text-white text-base font-semibold leading-tight line-clamp-1">Windshield Replacement</p>
                <p className="text-[#617589] dark:text-slate-400 text-sm font-medium leading-normal">Ford Mustang • #MTR-102938</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-600">chevron_right</span>
          </div>
          <div className="w-full h-px bg-gray-100 dark:bg-gray-700"></div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#617589] dark:text-slate-500 font-medium">Filed Sep 28, 2023</p>
            <div className="flex items-center px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold">
              <span className="material-symbols-outlined text-[14px] mr-1">error</span> Action Required
            </div>
          </div>
        </div>

        {/* Approved */}
        <div className="group relative flex flex-col gap-3 bg-white dark:bg-card-dark rounded-lg p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-white/5 active:scale-[0.99] transition-transform">
          <div className="flex items-start justify-between">
            <div className="flex gap-4">
              <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12 text-primary">
                <span className="material-symbols-outlined text-2xl">home_work</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-text-main dark:text-white text-base font-semibold leading-tight line-clamp-1">Water Damage Repair</p>
                <p className="text-[#617589] dark:text-slate-400 text-sm font-medium leading-normal">Home Insurance • #HME-492011</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-600">chevron_right</span>
          </div>
          <div className="w-full h-px bg-gray-100 dark:bg-gray-700"></div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#617589] dark:text-slate-500 font-medium">Filed Sep 15, 2023</p>
            <div className="flex items-center px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
              <span className="material-symbols-outlined text-[14px] mr-1">check_circle</span> Approved
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 left-0 right-0 p-4 pointer-events-none flex justify-center">
        <button className="pointer-events-auto flex w-full max-w-sm cursor-pointer items-center justify-center rounded-xl h-14 px-5 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined mr-2">add</span>
          <span className="truncate">File a New Claim</span>
        </button>
      </div>
    </div>
  );
};

export default ClaimsScreen;