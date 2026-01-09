import React from 'react';
import { useNavigate } from 'react-router-dom';

const RenewMotorScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <div className="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-gray-200 dark:border-gray-800 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
        <button onClick={() => navigate('/renew-select')} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-text-main dark:text-white" style={{fontSize: '24px'}}>arrow_back</span>
        </button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Renew Policy</h2>
        <div className="size-10"></div>
      </div>

      <div className="flex w-full flex-col items-center justify-center pt-4 pb-2 bg-background-light dark:bg-background-dark">
        <div className="flex flex-row gap-3">
          <div className="h-1.5 w-8 rounded-full bg-primary"></div>
          <div className="h-1.5 w-8 rounded-full bg-primary/30 dark:bg-gray-700"></div>
          <div className="h-1.5 w-8 rounded-full bg-[#dbe0e6] dark:bg-gray-700"></div>
          <div className="h-1.5 w-8 rounded-full bg-[#dbe0e6] dark:bg-gray-700"></div>
        </div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-2">Step 1 of 4: Policy Details</p>
      </div>

      <div className="px-4 pt-4 pb-2">
        <h2 className="text-text-main dark:text-white tracking-tight text-[28px] font-bold leading-tight text-left">
          Tell us about your previous policy
        </h2>
        <p className="text-[#617589] dark:text-gray-400 text-sm mt-2">
          We need a few details to fetch the best quotes for your vehicle.
        </p>
      </div>

      <div className="flex flex-col gap-6 px-4 py-4">
        <div className="flex flex-col gap-2">
          <label className="text-text-main dark:text-white text-base font-semibold leading-normal">Previous Policy Expiry Date</label>
          <div className="flex w-full items-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all shadow-sm">
            <input className="flex w-full min-w-0 flex-1 resize-none bg-transparent h-14 p-[15px] text-text-main dark:text-white placeholder:text-[#617589] border-none focus:ring-0 text-base font-normal leading-normal appearance-none" type="date" placeholder="Select Date" />
            <div className="flex items-center justify-center pr-[15px] pointer-events-none">
              <span className="material-symbols-outlined text-[#617589] dark:text-gray-400">calendar_month</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <label className="text-text-main dark:text-white text-base font-semibold leading-normal">Did you make a claim last year?</label>
            <button className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined" style={{fontSize: '18px'}}>info</span>
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <label className="group relative flex items-center gap-4 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-4 cursor-pointer transition-all hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 dark:has-[:checked]:bg-primary/10 shadow-sm">
              <input className="peer h-5 w-5 border-2 border-[#dbe0e6] dark:border-gray-600 text-primary focus:ring-primary/20 bg-transparent" type="radio" name="claim_status" />
              <div className="flex grow flex-col">
                <p className="text-text-main dark:text-white text-base font-medium leading-normal">Yes</p>
                <p className="text-[#617589] dark:text-gray-400 text-xs font-normal leading-normal">I made one or more claims</p>
              </div>
              <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100 transition-opacity absolute right-4">check_circle</span>
            </label>
            <label className="group relative flex items-center gap-4 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark p-4 cursor-pointer transition-all hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 dark:has-[:checked]:bg-primary/10 shadow-sm">
              <input defaultChecked className="peer h-5 w-5 border-2 border-[#dbe0e6] dark:border-gray-600 text-primary focus:ring-primary/20 bg-transparent" type="radio" name="claim_status" />
              <div className="flex grow flex-col">
                <p className="text-text-main dark:text-white text-base font-medium leading-normal">No</p>
                <p className="text-[#617589] dark:text-gray-400 text-xs font-normal leading-normal">Bonus will be applied</p>
              </div>
              <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100 transition-opacity absolute right-4">check_circle</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <label className="text-text-main dark:text-white text-base font-semibold leading-normal">Previous No Claim Bonus (NCB)</label>
            <button className="text-[#617589] dark:text-gray-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined" style={{fontSize: '18px'}}>info</span>
            </button>
          </div>
          <div className="relative">
            <select className="w-full appearance-none rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark h-14 px-[15px] text-text-main dark:text-white text-base focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm">
              <option disabled selected value="">Select NCB %</option>
              <option value="0">0%</option>
              <option value="20">20%</option>
              <option value="25">25%</option>
              <option value="35">35%</option>
              <option value="45">45%</option>
              <option value="50">50%</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#617589] dark:text-gray-400">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </div>
          <p className="text-xs text-[#617589] dark:text-gray-500 pl-1">Usually found on your renewal notice.</p>
        </div>

        <div className="flex flex-col gap-2 mb-10">
          <label className="text-text-main dark:text-white text-base font-semibold leading-normal">Previous Insurer</label>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="material-symbols-outlined text-[#617589] dark:text-gray-400">search</span>
            </div>
            <input className="block w-full rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-surface-dark h-14 pl-10 pr-4 text-text-main dark:text-white placeholder:text-[#617589] focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm" type="text" placeholder="Search insurer name" />
          </div>
          <div className="flex flex-wrap gap-2 mt-1">
            <button className="px-3 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-[#dbe0e6] dark:border-gray-700 text-sm text-[#617589] dark:text-gray-300 hover:border-primary hover:text-primary transition-colors">AIG</button>
            <button className="px-3 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-[#dbe0e6] dark:border-gray-700 text-sm text-[#617589] dark:text-gray-300 hover:border-primary hover:text-primary transition-colors">Allianz</button>
            <button className="px-3 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-[#dbe0e6] dark:border-gray-700 text-sm text-[#617589] dark:text-gray-300 hover:border-primary hover:text-primary transition-colors">AXA</button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-t border-[#dbe0e6] dark:border-gray-800 z-50">
        <button onClick={() => navigate('/confirmation')} className="flex w-full items-center justify-center rounded-xl bg-primary h-14 px-4 text-base font-bold tracking-wide text-white shadow-lg hover:bg-green-600 active:scale-[0.98] transition-all">
          View Quotes
          <span className="material-symbols-outlined ml-2 text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default RenewMotorScreen;