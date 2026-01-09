import React from 'react';
import { useNavigate } from 'react-router-dom';

const RenewHealthScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-20 flex items-center justify-between bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md px-4 py-3 border-b border-border-light dark:border-border-dark">
        <button onClick={() => navigate('/renew-select')} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white">
          <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-text-main dark:text-white">Policy Renewal</h2>
      </header>

      <div className="flex flex-col gap-2 px-6 pt-6 pb-2">
        <div className="flex justify-between items-end">
          <p className="text-text-main dark:text-white text-sm font-bold">Step 2 of 3</p>
          <p className="text-primary text-xs font-semibold">66% Completed</p>
        </div>
        <div className="h-2 w-full rounded-full bg-[#dbe0e6] dark:bg-gray-700 overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{width: '66%'}}></div>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex flex-col gap-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{fontSize: '20px'}}>health_and_safety</span>
                <p className="text-text-main dark:text-white text-base font-bold leading-tight">Health Gold Plan</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-medium">Policy: 8823-112</p>
            </div>
            <div className="rounded-lg bg-green-100 dark:bg-green-900/30 px-2 py-1">
              <p className="text-xs font-bold text-green-700 dark:text-green-400">Active</p>
            </div>
          </div>
          <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full"></div>
          <div className="flex items-center justify-between">
            <p className="text-[#617589] dark:text-gray-400 text-xs font-medium">Expires: 12 Dec 2024</p>
            <button className="text-sm font-bold leading-normal tracking-wide flex items-center gap-1 text-primary hover:text-blue-600 transition-colors">
              Details
              <span className="material-symbols-outlined" style={{fontSize: '18px'}}>chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 pt-2">
        <h2 className="text-2xl font-bold leading-tight text-text-main dark:text-white mb-2">Health Declaration</h2>
        <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-relaxed">
          Please answer the following questions regarding your health status changes since the last policy period.
        </p>
      </div>

      <div className="flex flex-col gap-8 px-4 py-6 mb-12">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start gap-2">
            <label className="text-base font-bold text-text-main dark:text-white leading-snug">
              Have you been diagnosed with any new medical conditions since your last renewal?
            </label>
            <button className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined" style={{fontSize: '20px'}}>info</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="relative flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary/10 py-3 px-4 text-center font-bold text-primary shadow-sm" type="button">
              <span className="material-symbols-outlined" style={{fontSize: '20px'}}>check</span> Yes
            </button>
            <button className="relative flex items-center justify-center gap-2 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark py-3 px-4 text-center font-medium text-[#617589] dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-800" type="button">
              No
            </button>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-[#dbe0e6] dark:border-gray-700">
            <label className="block text-sm font-bold text-text-main dark:text-white mb-2">Please describe the condition(s)</label>
            <textarea className="w-full rounded-lg border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary placeholder:text-slate-400 text-sm p-3" placeholder="e.g. Type 2 Diabetes diagnosed in Jan 2024..." rows={3}></textarea>
          </div>
        </div>
        <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full opacity-50"></div>

        <div className="flex flex-col gap-4">
          <label className="text-base font-bold text-text-main dark:text-white leading-snug">
            Have you been hospitalized or undergone any surgery in the last 12 months?
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button className="relative flex items-center justify-center gap-2 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark py-3 px-4 text-center font-medium text-[#617589] dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-800" type="button">
              Yes
            </button>
            <button className="relative flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-surface-dark py-3 px-4 text-center font-bold text-text-main dark:text-white shadow-sm" type="button">
              No
            </button>
          </div>
        </div>
        <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full opacity-50"></div>

        <div className="flex flex-col gap-4">
          <label className="text-base font-bold text-text-main dark:text-white leading-snug">
             Are you currently taking any prescription medication?
          </label>
          <div className="grid grid-cols-2 gap-3">
             <button className="relative flex items-center justify-center gap-2 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark py-3 px-4 text-center font-medium text-[#617589] dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-800" type="button">
              Yes
            </button>
            <button className="relative flex items-center justify-center gap-2 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark py-3 px-4 text-center font-medium text-[#617589] dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-slate-800" type="button">
              No
            </button>
          </div>
        </div>
        <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full opacity-50"></div>
        
        <div className="flex flex-col gap-4">
            <label className="text-base font-bold text-text-main dark:text-white leading-snug">Current Weight (kg)</label>
            <div className="relative">
                <input className="block w-full rounded-xl border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark py-4 pl-4 pr-12 text-lg font-medium text-text-main dark:text-white focus:border-primary focus:ring-primary" placeholder="e.g. 75" type="number" inputMode="decimal" />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                    <span className="text-[#617589] dark:text-gray-400 font-bold">kg</span>
                </div>
            </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-20 w-full bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-[#dbe0e6] dark:border-gray-700 p-4 pb-8 shadow-lg">
        <button onClick={() => navigate('/confirmation')} className="w-full rounded-xl bg-primary py-4 px-6 text-center text-lg font-bold text-white shadow-lg shadow-primary/30 transition-transform active:scale-[0.98] hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-primary">
          Submit & Calculate Premium
        </button>
      </div>
    </div>
  );
};

export default RenewHealthScreen;